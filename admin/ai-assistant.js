/*
 * 後台 AI 助手（Sveltia CMS 擴充）
 *
 * - ai_description 欄位：摘要文字框＋「AI 產生摘要」按鈕，結果直接填入。
 * - ai_assistant 欄位：校稿、潤飾、建議標籤。
 *   內文建議按「套用」會直接改進編輯器（透過內文編輯器的 Lexical 實例）；
 *   直接改不了的（例如原文跨越粗體等格式）以及標籤，會先記在這個欄位，
 *   按下儲存時由 preSave 掛勾寫入，並把這個欄位本身移除，不會寫進文章。
 *
 * Gemini API key 只存在這台瀏覽器的 localStorage，不會上傳到倉庫。
 */
(function () {
  'use strict';

  const CMS = window.CMS;
  if (!CMS) return;
  const React = CMS.React;
  const h = React.createElement;
  const { useState, useEffect } = React;

  const MODELS = ['gemini-4-hydrogen', 'gemini-4-neon'];
  const KEY_STORAGE = 'ethanblog.ai.geminiKey';
  const MODEL_STORAGE = 'ethanblog.ai.model';
  const FIELD = 'ai_assistant';

  // ---------- Gemini ----------

  async function callGemini(system, user, schema) {
    const key = localStorage.getItem(KEY_STORAGE);
    if (!key) throw new Error('請先在「AI 助手」區塊設定 Gemini API key');
    const model = localStorage.getItem(MODEL_STORAGE) || MODELS[0];
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: system }] },
          contents: [{ role: 'user', parts: [{ text: user }] }],
          generationConfig: { responseMimeType: 'application/json', responseSchema: schema },
        }),
      },
    );
    const json = await res.json().catch(() => ({}));
    if (!res.ok) {
      throw new Error(`Gemini API 錯誤 ${res.status}：${json.error?.message || res.statusText}`);
    }
    const cand = json.candidates?.[0];
    const text = (cand?.content?.parts || []).map((p) => p.text || '').join('');
    if (!text) {
      const reason = json.promptFeedback?.blockReason || cand?.finishReason || '未知原因';
      throw new Error(`AI 沒有回傳內容（${reason}）`);
    }
    try {
      return JSON.parse(text);
    } catch {
      throw new Error(cand?.finishReason === 'MAX_TOKENS' ? 'AI 回覆過長被截斷，請再試一次' : 'AI 回覆格式錯誤，請再試一次');
    }
  }

  const COMMON_RULES = `
- 文章為繁體中文（台灣用語）的 Markdown 部落格文章。
- 不要處理程式碼區塊、行內程式碼、網址、圖片語法，以及 {% raw %}、{{ }} 之類的 Liquid 語法。
- original 必須「逐字」複製文章中的原文（包含標點與空白），長度以能唯一定位為準，通常是一個短句或片語，不要跨段落。
- suggestion 是用來直接取代 original 的文字。
- 依文章出現順序排列。`;

  const EDIT_SCHEMA = {
    type: 'OBJECT',
    properties: {
      items: {
        type: 'ARRAY',
        items: {
          type: 'OBJECT',
          properties: {
            original: { type: 'STRING' },
            suggestion: { type: 'STRING' },
            reason: { type: 'STRING' },
          },
          required: ['original', 'suggestion', 'reason'],
        },
      },
    },
    required: ['items'],
  };

  const TASKS = {
    proofread: {
      label: '校稿',
      system: `你是校稿編輯，只找出需要修正的錯誤：錯字、別字、漏字、多字、語病、全形標點與中英文空格不一致、前後用詞不一致、明顯的技術或事實錯誤（不確定時在 reason 註明「請確認」）。不要為了潤飾而改寫。最多 30 項；沒有問題就回傳空陣列。${COMMON_RULES}`,
    },
    polish: {
      label: '潤飾',
      system: `你是文字編輯，找出讀起來不順、冗長或語意不清的句子，給出更流暢的改寫。保留作者原意、語氣與用詞習慣，不要加入新的內容，也不要修改已經通順的句子。最多 15 項，挑最值得改的。${COMMON_RULES}`,
    },
  };

  function articleText(entry) {
    const data = entry?.get('data');
    return {
      title: data?.get('title') || '',
      body: data?.get('body') || '',
    };
  }

  // ---------- 直接修改內文編輯器 ----------

  function bodyEditor() {
    const el =
      document.querySelector('section[role="group"][data-key-path="body"] [contenteditable="true"]') ||
      document.querySelector('section[data-key-path="body"] [contenteditable="true"]');
    return el && el.__lexicalEditor;
  }

  // 在編輯器的文字節點中把第一個 from 換成 to；成功回傳 true。原文跨越格式（粗體、連結等）時找不到，回傳 false。
  function replaceInEditor(from, to) {
    const editor = bodyEditor();
    if (!editor || !from) return false;
    const json = editor.getEditorState().toJSON();
    let done = false;
    (function walk(node) {
      if (done || !node || node.type === 'code') return;
      if (node.type === 'text' && typeof node.text === 'string') {
        const i = node.text.indexOf(from);
        if (i >= 0) {
          node.text = node.text.slice(0, i) + to + node.text.slice(i + from.length);
          done = true;
          return;
        }
      }
      (node.children || []).forEach(walk);
    })(json.root);
    if (done) editor.setEditorState(editor.parseEditorState(json));
    return done;
  }

  // ---------- 待套用的修改（存在 ai_assistant 欄位，儲存時套用）----------

  function parsePending(value) {
    try {
      const p = value ? JSON.parse(value) : {};
      return { edits: p.edits || [], tags: p.tags || [] };
    } catch {
      return { edits: [], tags: [] };
    }
  }

  function serializePending(p) {
    return p.edits.length || p.tags.length ? JSON.stringify(p) : '';
  }

  // ---------- 共用樣式 ----------

  const S = {
    box: { border: '1px solid #8884', borderRadius: 8, padding: 12, display: 'grid', gap: 10 },
    row: { display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' },
    btn: { padding: '6px 12px', borderRadius: 6, border: '1px solid #8886', background: 'transparent', color: 'inherit', cursor: 'pointer', font: 'inherit' },
    primary: { padding: '6px 12px', borderRadius: 6, border: '1px solid #3b6fd8', background: '#3b6fd8', color: '#fff', cursor: 'pointer', font: 'inherit' },
    input: { padding: '6px 8px', borderRadius: 6, border: '1px solid #8886', background: 'transparent', color: 'inherit', font: 'inherit' },
    note: { fontSize: '0.85em', opacity: 0.75 },
    error: { color: '#d33', fontSize: '0.9em' },
    item: { border: '1px solid #8883', borderRadius: 6, padding: 8, display: 'grid', gap: 4 },
    del: { background: '#d332', textDecoration: 'line-through', padding: '0 2px' },
    ins: { background: '#3a32', padding: '0 2px' },
    pending: { background: '#3b6fd81a', borderRadius: 6, padding: 8, fontSize: '0.9em' },
  };

  // ---------- 摘要欄位 ----------

  function DescriptionControl(props) {
    const { value, onChange, forID, entry } = props;
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState('');

    async function generate() {
      const { title, body } = articleText(entry);
      if (!body.trim()) return setError('內文是空的，先寫一些內容再產生摘要');
      setBusy(true);
      setError('');
      try {
        const r = await callGemini(
          '你是部落格編輯。請為文章寫一句繁體中文（台灣用語）摘要，用於首頁文章卡片：60 字以內、純文字（不要 Markdown、不要引號）、說明文章重點，語氣自然。',
          `標題：${title}\n\n<article>\n${body}\n</article>`,
          { type: 'OBJECT', properties: { summary: { type: 'STRING' } }, required: ['summary'] },
        );
        onChange((r.summary || '').trim());
      } catch (e) {
        setError(e.message);
      } finally {
        setBusy(false);
      }
    }

    return h('div', { style: { display: 'grid', gap: 6 } },
      h('div', { style: S.row },
        h('input', {
          id: forID,
          type: 'text',
          value: value || '',
          onChange: (e) => onChange(e.target.value),
          style: { ...S.input, flex: '1 1 300px' },
        }),
        h('button', { type: 'button', style: S.btn, disabled: busy, onClick: generate }, busy ? '產生中…' : '✨ AI 產生摘要'),
      ),
      error && h('div', { style: S.error }, error),
    );
  }

  // ---------- AI 助手面板 ----------

  function KeySettings({ onSaved }) {
    const [key, setKey] = useState('');
    return h('div', { style: S.row },
      h('input', {
        type: 'password',
        placeholder: '貼上 Gemini API key',
        value: key,
        onChange: (e) => setKey(e.target.value),
        style: { ...S.input, flex: '1 1 260px' },
      }),
      h('button', {
        type: 'button',
        style: S.primary,
        onClick: () => {
          if (!key.trim()) return;
          localStorage.setItem(KEY_STORAGE, key.trim());
          onSaved();
        },
      }, '儲存 key'),
      h('div', { style: { ...S.note, flexBasis: '100%' } }, 'key 只會存在這台瀏覽器，不會上傳到倉庫或網站。可到 Google AI Studio 建立。'),
    );
  }

  // state：'' 未套用、'done' 已直接改進內文、'pending' 儲存時才套用
  function EditItem({ item, body, state, onApply, onUndo }) {
    const found = body.includes(item.original);
    let action;
    if (state === 'done') action = h('button', { type: 'button', style: S.primary, onClick: onUndo }, '✓ 已套用，點此復原');
    else if (state === 'pending') action = h('button', { type: 'button', style: S.primary, onClick: onUndo }, '✓ 儲存時套用，點此取消');
    else if (found) action = h('button', { type: 'button', style: S.btn, onClick: onApply }, '套用');
    else action = h('span', { style: S.note }, '內文中找不到這段原文（可能已修改過），無法自動套用');
    return h('div', { style: S.item },
      h('div', null, h('span', { style: S.del }, item.original), ' → ', h('span', { style: S.ins }, item.suggestion)),
      h('div', { style: S.note }, item.reason),
      h('div', null, action),
    );
  }

  function AssistantControl(props) {
    const { value, onChange, entry } = props;
    const [hasKey, setHasKey] = useState(!!localStorage.getItem(KEY_STORAGE));
    const [model, setModel] = useState(localStorage.getItem(MODEL_STORAGE) || MODELS[0]);
    const [busy, setBusy] = useState('');
    const [error, setError] = useState('');
    const [result, setResult] = useState(null); // { task, items }
    const [tagResult, setTagResult] = useState(null); // { tags, reason }
    const [tagChoice, setTagChoice] = useState([]);
    const [done, setDone] = useState([]); // 已直接改進內文的建議（original 字串）
    const pending = parsePending(value);
    const { body } = articleText(entry);

    useEffect(() => localStorage.setItem(MODEL_STORAGE, model), [model]);

    function setPending(p) {
      onChange(serializePending(p));
    }

    async function runEdit(task) {
      const { title, body } = articleText(entry);
      if (!body.trim()) return setError('內文是空的');
      setBusy(task);
      setError('');
      try {
        const r = await callGemini(TASKS[task].system, `標題：${title}\n\n<article>\n${body}\n</article>`, EDIT_SCHEMA);
        setDone([]);
        setResult({ task, items: (r.items || []).filter((i) => i.original && i.original !== i.suggestion) });
      } catch (e) {
        setError(e.message);
      } finally {
        setBusy('');
      }
    }

    async function runTags() {
      const { title, body } = articleText(entry);
      if (!body.trim()) return setError('內文是空的');
      setBusy('tags');
      setError('');
      try {
        const res = await fetch('tags.json', { cache: 'no-store' });
        const all = res.ok ? await res.json() : [];
        if (!all.length) throw new Error('讀不到標籤清單');
        const r = await callGemini(
          `你是部落格編輯。請從給定的標籤清單中，挑出最適合這篇文章的 1～3 個標籤，只能使用清單中的標籤，字要完全相同。標籤清單：${JSON.stringify(all)}`,
          `標題：${title}\n\n<article>\n${body}\n</article>`,
          {
            type: 'OBJECT',
            properties: { tags: { type: 'ARRAY', items: { type: 'STRING' } }, reason: { type: 'STRING' } },
            required: ['tags', 'reason'],
          },
        );
        const tags = (r.tags || []).filter((t) => all.includes(t));
        setTagResult({ tags, reason: r.reason || '' });
        setTagChoice(tags);
      } catch (e) {
        setError(e.message);
      } finally {
        setBusy('');
      }
    }

    function itemState(item) {
      if (done.includes(item.original)) return 'done';
      if (pending.edits.some((e) => e.from === item.original)) return 'pending';
      return '';
    }

    // 先試著直接改編輯器；改不了就排到儲存時套用
    function applyItems(items) {
      const newDone = [];
      const newPending = [];
      items.forEach((item) => {
        if (itemState(item)) return;
        if (replaceInEditor(item.original, item.suggestion)) newDone.push(item.original);
        else newPending.push({ from: item.original, to: item.suggestion });
      });
      if (newDone.length) setDone((d) => [...d, ...newDone]);
      if (newPending.length) setPending({ ...pending, edits: [...pending.edits, ...newPending] });
    }

    function undoItem(item) {
      if (done.includes(item.original)) {
        if (replaceInEditor(item.suggestion, item.original)) setDone((d) => d.filter((x) => x !== item.original));
        else setError('找不到已套用的文字（可能又修改過了），請直接在內文中手動復原');
      } else {
        setPending({ ...pending, edits: pending.edits.filter((e) => e.from !== item.original) });
      }
    }

    if (!hasKey) {
      return h('div', { style: S.box }, h(KeySettings, { onSaved: () => setHasKey(true) }));
    }

    return h('div', { style: S.box },
      h('div', { style: S.row },
        h('button', { type: 'button', style: S.btn, disabled: !!busy, onClick: () => runEdit('proofread') }, busy === 'proofread' ? '校稿中…' : '🔍 校稿'),
        h('button', { type: 'button', style: S.btn, disabled: !!busy, onClick: () => runEdit('polish') }, busy === 'polish' ? '潤飾中…' : '✍️ 潤飾'),
        h('button', { type: 'button', style: S.btn, disabled: !!busy, onClick: runTags }, busy === 'tags' ? '分析中…' : '🏷️ 建議標籤'),
        h('span', { style: { flex: 1 } }),
        h('select', { value: model, onChange: (e) => setModel(e.target.value), style: S.input },
          MODELS.map((m) => h('option', { key: m, value: m }, m))),
        h('button', {
          type: 'button',
          style: S.btn,
          title: '清除這台瀏覽器儲存的 Gemini API key',
          onClick: () => {
            localStorage.removeItem(KEY_STORAGE);
            setHasKey(false);
          },
        }, '更換 key'),
      ),

      error && h('div', { style: S.error }, error),

      (pending.edits.length > 0 || pending.tags.length > 0) && h('div', { style: S.pending },
        '儲存時才會套用：',
        [pending.edits.length && `內文 ${pending.edits.length} 處（原文跨越粗體、連結等格式，無法直接修改）`, pending.tags.length && `標籤 ${pending.tags.join('、')}`].filter(Boolean).join('、'),
        '。按下「儲存」後寫入，存完重新開啟文章即可看到。 ',
        h('button', { type: 'button', style: S.btn, onClick: () => setPending({ edits: [], tags: [] }) }, '全部取消'),
      ),

      result && h('div', { style: { display: 'grid', gap: 6 } },
        h('div', { style: S.row },
          h('strong', null, `${TASKS[result.task].label}結果：${result.items.length ? `${result.items.length} 項` : '沒有發現需要修改的地方'}`),
          result.items.length > 1 && h('button', {
            type: 'button',
            style: S.btn,
            onClick: () => applyItems(result.items.filter((i) => body.includes(i.original))),
          }, '全部套用'),
          h('button', { type: 'button', style: S.btn, onClick: () => setResult(null) }, '關閉'),
        ),
        result.items.map((item, i) => h(EditItem, {
          key: i,
          item,
          body,
          state: itemState(item),
          onApply: () => applyItems([item]),
          onUndo: () => undoItem(item),
        })),
      ),

      tagResult && h('div', { style: { display: 'grid', gap: 6 } },
        h('strong', null, '建議標籤'),
        tagResult.reason && h('div', { style: S.note }, tagResult.reason),
        h('div', { style: S.row },
          tagResult.tags.length
            ? tagResult.tags.map((t) => h('label', { key: t, style: { display: 'flex', gap: 4, alignItems: 'center' } },
              h('input', {
                type: 'checkbox',
                checked: tagChoice.includes(t),
                onChange: (e) => setTagChoice(e.target.checked ? [...tagChoice, t] : tagChoice.filter((x) => x !== t)),
              }), t))
            : h('span', { style: S.note }, '沒有適合的現有標籤'),
        ),
        h('div', { style: S.row },
          h('button', {
            type: 'button',
            style: S.primary,
            disabled: !tagChoice.length,
            onClick: () => {
              setPending({ ...pending, tags: tagChoice });
              setTagResult(null);
            },
          }, '套用勾選的標籤'),
          h('button', { type: 'button', style: S.btn, onClick: () => setTagResult(null) }, '關閉'),
        ),
      ),

      h('div', { style: S.note }, `模型：${model}。AI 建議僅供參考；內文的「套用」會直接修改編輯器內容，記得按「儲存」。標籤在儲存時加入，只會新增、不會移除原本的。`),
    );
  }

  // ---------- 儲存時套用 ----------

  function showToast(message) {
    const el = document.createElement('div');
    el.textContent = message;
    Object.assign(el.style, {
      position: 'fixed', right: '16px', bottom: '16px', zIndex: 99999, maxWidth: '420px',
      padding: '12px 16px', borderRadius: '8px', background: '#333', color: '#fff',
      boxShadow: '0 4px 16px #0004', whiteSpace: 'pre-line', fontSize: '14px',
    });
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 8000);
  }

  function applyPending(data) {
    const raw = data.get(FIELD);
    data = data.delete(FIELD);
    const pending = parsePending(raw);
    if (!pending.edits.length && !pending.tags.length) return data;

    let body = data.get('body') || '';
    const skipped = [];
    pending.edits.forEach(({ from, to }) => {
      const i = body.indexOf(from);
      if (i < 0) skipped.push(from);
      else body = body.slice(0, i) + to + body.slice(i + from.length);
    });
    data = data.set('body', body);

    if (pending.tags.length) {
      const current = data.get('tags');
      const list = current ? (typeof current.toJS === 'function' ? current.toJS() : [...current]) : [];
      const merged = [...list, ...pending.tags.filter((t) => !list.includes(t))];
      data = data.set('tags', current && typeof current.clear === 'function' ? current.clear().concat(merged) : merged);
    }

    const applied = pending.edits.length - skipped.length;
    const parts = [];
    if (applied) parts.push(`已套用 ${applied} 處內文修改`);
    if (pending.tags.length) parts.push(`標籤加入 ${pending.tags.join('、')}`);
    let msg = `AI 助手：${parts.join('，') || '沒有套用任何修改'}。`;
    if (skipped.length) {
      msg += `\n有 ${skipped.length} 處因內文已變動、找不到原文而略過：\n${skipped.map((s) => `・${s.slice(0, 30)}`).join('\n')}`;
    }
    setTimeout(() => showToast(msg), 0);
    return data;
  }

  CMS.registerFieldType('ai_description', DescriptionControl, ({ value }) => h('p', null, value || ''));
  CMS.registerFieldType('ai_assistant', AssistantControl, () => null);
  CMS.registerEventListener({
    name: 'preSave',
    handler: ({ entry }) => applyPending(entry.get('data')),
  });
})();
