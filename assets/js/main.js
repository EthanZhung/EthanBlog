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
