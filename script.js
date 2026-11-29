// Rivium Solutions - JavaScript

// ===== DOM READY =====

document.addEventListener('DOMContentLoaded', function() {

  // Mobile menu toggle
  const menuButton = document.getElementById('mobile-menu-button');
  const mobileMenu = document.getElementById('mobile-menu');

  if (menuButton && mobileMenu) {
    menuButton.addEventListener('click', function() {
      mobileMenu.classList.toggle('active');

      // Toggle icon (hamburger to X)
      const icon = menuButton.querySelector('svg');
      if (mobileMenu.classList.contains('active')) {
        icon.innerHTML = '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />';
      } else {
        icon.innerHTML = '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />';
      }
    });

    // Close mobile menu when clicking a link
    const mobileLinks = mobileMenu.querySelectorAll('a');
    mobileLinks.forEach(link => {
      link.addEventListener('click', function() {
        mobileMenu.classList.remove('active');
        const icon = menuButton.querySelector('svg');
        icon.innerHTML = '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />';
      });
    });
  }

  // Smooth scrolling for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId !== '#') {
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
          e.preventDefault();
          targetElement.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }
      }
    });
  });
  // Homepage case study carousel: next slide every 3s, pauses on hover/focus
  const carousel = document.getElementById('case-carousel');
  const dotsBox = document.getElementById('case-dots');
  if (carousel && dotsBox) {
    const slides = carousel.querySelectorAll('.case-slide');
    let current = 0;
    let paused = false;
    let timer;

    const dots = Array.from(slides).map((slide, i) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'case-dot';
      dot.setAttribute('aria-label', 'Show case study ' + (i + 1));
      dot.addEventListener('click', () => { show(i); start(); });
      dotsBox.appendChild(dot);
      return dot;
    });

    function show(i) {
      slides[current].classList.remove('is-active');
      dots[current].classList.remove('is-active');
      current = i;
      slides[current].classList.add('is-active');
      dots[current].classList.add('is-active');
    }

    function start() {
      clearInterval(timer);
      timer = setInterval(() => {
        if (!paused) show((current + 1) % slides.length);
      }, 3000);
    }

    carousel.addEventListener('mouseenter', () => { paused = true; });
    carousel.addEventListener('mouseleave', () => { paused = false; });
    carousel.addEventListener('focusin', () => { paused = true; });
    carousel.addEventListener('focusout', () => { paused = false; });

    show(0);
    start();
  }
});
