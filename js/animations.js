/**
 * animations.js — Animaciones al hacer scroll + Contadores
 * Infusión – Código Descafeinado
 * ─────────────────────────────────────────────────
 * Responsabilidades:
 *  1. Reveal de elementos al entrar al viewport (.reveal → .visible)
 *  2. Contador animado de estadísticas (hero stats)
 *  3. Scroll suave para links internos con compensación del header fijo
 *  4. Respeta prefers-reduced-motion
 */

'use strict';

const Animations = (() => {

  /* ── Estado de los contadores ── */
  const countedElements = new WeakSet(); // Evita contar dos veces

  /**
   * Verifica si el usuario prefiere movimiento reducido.
   * Si es true, no ejecutamos animaciones JS (CSS ya lo maneja).
   * @returns {boolean}
   */
  function prefersReducedMotion() {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  /**
   * Observa todos los elementos con clase .reveal.
   * Cuando entran al viewport, agrega .visible para disparar la transición CSS.
   * Usa IntersectionObserver para máxima eficiencia (sin scroll listener).
   */
  function initScrollReveal() {
    const elements = Utils.$$('.reveal');
    if (!elements.length) return;

    // Si prefiere movimiento reducido, mostrar todos inmediatamente
    if (prefersReducedMotion()) {
      elements.forEach(el => el.classList.add('visible'));
      return;
    }

    // Usar IntersectionObserver si está disponible
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              entry.target.classList.add('visible');
              // Dejar de observar una vez que se mostró (optimización)
              observer.unobserve(entry.target);
            }
          });
        },
        {
          threshold: 0.1,
          rootMargin: '0px 0px -40px 0px' // Activa 40px antes del borde inferior
        }
      );

      elements.forEach(el => observer.observe(el));

    } else {
      // Fallback para navegadores sin IntersectionObserver
      function checkReveal() {
        elements.forEach(el => {
          if (Utils.isInViewport(el)) {
            el.classList.add('visible');
          }
        });
      }
      window.addEventListener('scroll', Utils.throttle(checkReveal, 100), { passive: true });
      checkReveal(); // Verificar inmediatamente
    }
  }

  /**
   * Inicializa los contadores animados del hero.
   * Busca elementos con data-target y los cuenta desde 0.
   * Solo se activa una vez cuando el elemento es visible.
   */
  function initCounters() {
    const counters = Utils.$$('[data-target]');
    if (!counters.length) return;

    if (prefersReducedMotion()) {
      // Sin animación: mostrar valor final directamente
      counters.forEach(el => {
        el.textContent = el.dataset.target;
      });
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting && !countedElements.has(entry.target)) {
            countedElements.add(entry.target);
            const target = parseInt(entry.target.dataset.target, 10);
            Utils.animateCount(entry.target, target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );

    counters.forEach(el => observer.observe(el));
  }

  /**
   * Scroll suave personalizado para links con href="#seccion".
   * Compensa la altura del header fijo para que el contenido
   * no quede oculto detrás de la barra de navegación.
   */
  function initSmoothScroll() {
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;

      const href = link.getAttribute('href');
      if (!href || href === '#') return;

      const target = document.querySelector(href);
      if (!target) return;

      e.preventDefault();

      const navHeight = parseInt(
        getComputedStyle(document.documentElement).getPropertyValue('--nav-height') || '70',
        10
      );
      const extraOffset = 16; // padding adicional

      const targetTop = target.getBoundingClientRect().top
        + window.pageYOffset
        - navHeight
        - extraOffset;

      window.scrollTo({
        top: Math.max(0, targetTop),
        behavior: prefersReducedMotion() ? 'auto' : 'smooth'
      });
    });
  }

  /**
   * Inicializa todos los sistemas de animación.
   */
  function init() {
    initScrollReveal();
    initCounters();
    initSmoothScroll();
  }

  return { init };

})();
