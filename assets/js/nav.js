/* ==========================================================================
   導航列：漢堡選單開關、滾動變色、當前頁高亮
   ========================================================================== */

(function () {
  const navbar = document.querySelector('.navbar');
  const toggle = document.querySelector('.navbar__toggle');
  const mobileMenu = document.querySelector('.mobile-menu');

  if (!navbar) return;

  // 滾動變色
  const solidFromStart = navbar.dataset.solid === 'true';

  function onScroll() {
    if (solidFromStart || window.scrollY > 40) {
      navbar.classList.add('is-scrolled');
    } else {
      navbar.classList.remove('is-scrolled');
    }
  }

  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // 漢堡選單
  if (toggle && mobileMenu) {
    const links = mobileMenu.querySelectorAll('a');

    function closeMenu() {
      toggle.setAttribute('aria-expanded', 'false');
      mobileMenu.classList.remove('is-open');
      document.body.style.overflow = '';
    }

    function openMenu() {
      toggle.setAttribute('aria-expanded', 'true');
      mobileMenu.classList.add('is-open');
      document.body.style.overflow = 'hidden';
    }

    toggle.addEventListener('click', () => {
      const isOpen = toggle.getAttribute('aria-expanded') === 'true';
      isOpen ? closeMenu() : openMenu();
    });

    links.forEach((link) => link.addEventListener('click', closeMenu));

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeMenu();
    });
  }

  // 當前頁高亮
  const currentPage = document.body.dataset.page;
  if (currentPage) {
    document.querySelectorAll(`a[data-nav="${currentPage}"]`).forEach((link) => {
      link.setAttribute('aria-current', 'page');
    });
  }
})();
