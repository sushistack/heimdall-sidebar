/* Heimdall Custom JS — paste into Settings -> Custom JS.
 * Builds a navbar: hamburger button (#nav-burger) + dropdown (#nav-menu) that
 * holds the config links. Click toggles .menu-open. Styling lives in
 * heimdall-custom.css (paste that into Settings -> Custom CSS). */
(function () {
  function init() {
    var cb = document.getElementById('config-buttons');
    if (!cb || document.getElementById('nav-burger')) return;

    // 햄버거 버튼 (맨 오른쪽, CSS가 위치 처리)
    var burger = document.createElement('button');
    burger.id = 'nav-burger';
    burger.type = 'button';
    burger.setAttribute('aria-label', 'Menu');
    burger.textContent = '☰';
    cb.appendChild(burger);

    // 설정 링크들을 드롭다운 컨테이너로 이동 (로고/홈 제외)
    var menu = document.createElement('div');
    menu.id = 'nav-menu';
    cb.querySelectorAll('.config').forEach(function (a) {
      if (a.id === 'dash') return;
      menu.appendChild(a);
    });
    cb.appendChild(menu);

    burger.addEventListener('click', function (e) {
      e.preventDefault();
      e.stopPropagation();
      cb.classList.toggle('menu-open');
    });

    // 항목 선택 / 바깥 클릭 / ESC 로 닫기
    menu.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { cb.classList.remove('menu-open'); });
    });
    document.addEventListener('click', function (e) {
      if (!cb.contains(e.target)) cb.classList.remove('menu-open');
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') cb.classList.remove('menu-open');
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
