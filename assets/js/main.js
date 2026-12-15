(function () {
  var root = document.documentElement;
  var toggle = document.querySelector('.theme-toggle');
  if (toggle) toggle.addEventListener('click', function () {
    var t = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = t;
    localStorage.setItem('theme', t);
  });

  // 閱讀進度條（只在文章頁）
  var bar = document.querySelector('.progress');
  if (bar && document.querySelector('.post')) {
    var onScroll = function () {
      var h = document.documentElement.scrollHeight - innerHeight;
      bar.style.width = (h > 0 ? (scrollY / h) * 100 : 0) + '%';
    };
    addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // 程式碼複製按鈕
  document.querySelectorAll('.prose div.highlighter-rouge').forEach(function (block) {
    var btn = document.createElement('button');
    btn.className = 'copy-btn'; btn.type = 'button'; btn.textContent = '複製';
    btn.addEventListener('click', function () {
      navigator.clipboard.writeText(block.querySelector('pre').innerText).then(function () {
        btn.textContent = '已複製 ✓';
        setTimeout(function () { btn.textContent = '複製'; }, 1500);
      });
    });
    block.appendChild(btn);
  });

  // 外部連結另開視窗
  document.querySelectorAll('.prose a[href^="http"]').forEach(function (a) {
    if (a.host !== location.host) { a.target = '_blank'; a.rel = 'noopener'; }
  });
})();

// 手機選單
(function () {
  var btn = document.querySelector('.menu-toggle'), nav = document.getElementById('site-nav');
  if (!btn || !nav) return;
  btn.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    btn.setAttribute('aria-expanded', open);
  });
  document.addEventListener('click', function (e) {
    if (!nav.contains(e.target) && !btn.contains(e.target)) { nav.classList.remove('open'); btn.setAttribute('aria-expanded', false); }
  });
})();

// 文章目錄（寬螢幕顯示）
(function () {
  var box = document.getElementById('toc'), aside = document.querySelector('.toc');
  if (!box) return;
  var hs = document.querySelectorAll('.prose h2[id], .prose h3[id]');
  if (hs.length < 3) return;
  hs.forEach(function (h) {
    var a = document.createElement('a');
    a.href = '#' + h.id; a.textContent = h.textContent.replace(/^[\s🔸🔹⭕🔺]+/u, '');
    a.className = h.tagName === 'H3' ? 'lv3' : 'lv2';
    box.appendChild(a);
  });
  aside.hidden = false;
  aside.parentElement.classList.add('has-toc');
  var links = box.querySelectorAll('a');
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (e.isIntersecting) links.forEach(function (l) { l.classList.toggle('on', l.getAttribute('href') === '#' + e.target.id); });
    });
  }, { rootMargin: '0px 0px -75% 0px' });
  hs.forEach(function (h) { io.observe(h); });
})();

// 已登入後台（Sveltia CMS）的人才顯示編輯入口；實際寫入權限由 GitHub 控管
(function () {
  try { if (!localStorage.getItem('sveltia-cms.user')) return; } catch (e) { return; }
  document.querySelectorAll('.edit-link, .edit-only').forEach(function (el) { el.hidden = false; });
})();
