"""AI 校稿：讀取 PR 中有變動的文章，請 Claude 找出錯字、語病與標點問題，輸出 Markdown 報告。

用法：python proofread.py 檔案1.md 檔案2.md ... > report.md
需要環境變數 ANTHROPIC_API_KEY。
"""
import sys

import anthropic

MODEL = "claude-opus-5-5"

SYSTEM_PROMPT = """你是繁體中文（台灣用語）的部落格校稿編輯。作者會給你一篇 Markdown 文章，請找出需要修正的地方：

- 錯字、別字、漏字、多字（例如「的／得／地」誤用、同音錯字）
- 語句不通順或語意不清的句子
- 標點符號：中文內文應使用全形標點；中英文、中文與數字之間的空格是否一致
- 前後用詞不一致（同一個名詞有不同寫法）
- 明顯的技術或事實錯誤（不確定時標示「請確認」，不要硬改）

規則：
- 只指出問題並給修改建議，不要改寫作者的語氣或風格，也不要為了潤飾而潤飾。
- 不要校對程式碼區塊、行內程式碼、網址，以及 {% raw %}、{{ }} 之類的 Liquid 語法。
- 每個問題引用原文中足以定位的片段（保持原樣，不要改字）。
- 依照文章出現順序列出，最多 30 項，優先列最重要的。

輸出格式（Markdown，不要有其他開場白）：

若沒有需要修正的地方，只輸出一行：✅ 沒有發現需要修正的地方。

否則輸出一個表格：

| # | 原文 | 建議 | 說明 |
|---|------|------|------|

表格內不可換行，原文或建議中的 | 請改寫為全形 ｜。表格後可以用一兩句話給整體建議（選填）。"""


def proofread(client: anthropic.Anthropic, path: str) -> str:
    with open(path, encoding="utf-8") as f:
        article = f.read()

    with client.beta.messages.stream(
        model=MODEL,
        max_tokens=64000,
        output_config={"effort": "medium"},
        betas=["server-side-fallback-2026-07-01"],
        fallbacks="default",
        system=SYSTEM_PROMPT,
        messages=[{"role": "user", "content": f"檔名：{path}\n\n<article>\n{article}\n</article>"}],
    ) as stream:
        message = stream.get_final_message()

    if message.stop_reason == "refusal":
        return "⚠️ AI 無法校對這篇文章（模型拒絕處理）。"

    text = "".join(block.text for block in message.content if block.type == "text").strip()
    if message.stop_reason == "max_tokens":
        text += "\n\n⚠️ 回覆過長被截斷，以上為部分結果。"
    return text or "⚠️ AI 沒有回傳內容。"


def main() -> None:
    paths = sys.argv[1:]
    client = anthropic.Anthropic()

    sections = ["<!-- ai-proofread -->", "## 🤖 AI 校稿結果", ""]
    for path in paths:
        sections.append(f"### `{path}`\n")
        try:
            sections.append(proofread(client, path))
        except anthropic.APIStatusError as e:
            sections.append(f"⚠️ 校稿失敗：API 錯誤 {e.status_code}（{e.message}）")
        except anthropic.APIConnectionError:
            sections.append("⚠️ 校稿失敗：無法連線到 Anthropic API。")
        sections.append("")

    sections.append("---\n_以上為 AI 建議，僅供參考；要採用請回到後台修改文章。推送新的修改後會重新校稿。_")
    print("\n".join(sections))


if __name__ == "__main__":
    main()
