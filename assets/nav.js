// 휴대폰 메뉴 열고 닫기 (머리글 ☰ 버튼). 모든 페이지 공통.
(function () {
  var top = document.querySelector('header.top');
  var btn = top && top.querySelector('.nav-toggle');
  var menu = document.getElementById('site-menu');
  if (!btn || !menu) return;
  var L = { ko: ['메뉴 열기', '메뉴 닫기'], en: ['Open menu', 'Close menu'], ja: ['メニューを開く', 'メニューを閉じる'], zh: ['打开菜单', '关闭菜单'] };
  var t = L[(document.documentElement.lang || 'ko').slice(0, 2)] || L.ko;
  function set(open, focusBack) {
    top.classList.toggle('menu-open', open);
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    btn.setAttribute('aria-label', open ? t[1] : t[0]);
    if (!open && focusBack) btn.focus();
  }
  set(false);
  btn.addEventListener('click', function () { set(btn.getAttribute('aria-expanded') !== 'true'); });
  menu.addEventListener('click', function (e) { if (e.target.closest('a')) set(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && top.classList.contains('menu-open')) set(false, true); });
  document.addEventListener('click', function (e) { if (top.classList.contains('menu-open') && !top.contains(e.target)) set(false); });
})();
