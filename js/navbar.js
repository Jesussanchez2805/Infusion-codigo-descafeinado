/**
 * navbar.js — Menú hamburguesa y comportamiento del header
 * Infusión – Código Descafeinado
 * ─────────────────────────────────────────────────
 * Responsabilidades:
 *  1. Toggle del menú móvil (hamburguesa ↔ X)
 *  2. Cierre del menú al hacer clic fuera o en un link
 *  3. Clase "scrolled" en el header al desplazarse
 *  4. Accesibilidad: aria-expanded, foco, tecla Escape
 */

'use strict';

const Navbar = (() => {

  /* ── Referencia a elementos del DOM ── */
  const header      = Utils.$('.header');
  const hamburger   = Utils.$('#hamburger-btn');
  const navLinks    = Utils.$('#nav-links');
  const allLinks    = Utils.$$('#nav-links .nav-link');

  /* ── Estado local ── */
  let isMenuOpen = false;

  /**
   * Abre o cierra el menú móvil.
   * Actualiza clases CSS y atributos ARIA.
   * @param {boolean} [force] — forzar estado (true=abrir, false=cerrar)
   */
  function toggleMenu(force) {
    isMenuOpen = force !== undefined ? force : !isMenuOpen;

    hamburger?.classList.toggle('active', isMenuOpen);
    navLinks?.classList.toggle('open', isMenuOpen);

    // Atributo ARIA para lectores de pantalla
    hamburger?.setAttribute('aria-expanded', String(isMenuOpen));

    // Bloquear scroll del body cuando el menú está abierto
    document.body.style.overflow = isMenuOpen ? 'hidden' : '';

    // Si se abrió, mover foco al primer link
    if (isMenuOpen && navLinks) {
      Utils.trapFocus(navLinks);
    }
  }

  /**
   * Agrega clase "scrolled" al header cuando el usuario
   * desplaza más de 60px. Activa el fondo sólido del header.
   */
  function handleHeaderScroll() {
    if (!header) return;
    const scrollY = window.scrollY;
    header.classList.toggle('scrolled', scrollY > 60);
  }

  /**
   * Cierra el menú al hacer clic fuera de él.
   * @param {MouseEvent} e
   */
  function handleClickOutside(e) {
    if (!isMenuOpen) return;
    // Si el clic NO fue dentro del navbar, cerrar
    if (!header?.contains(e.target)) {
      toggleMenu(false);
    }
  }

  /**
   * Cierra el menú con la tecla Escape.
   * @param {KeyboardEvent} e
   */
  function handleEscKey(e) {
    if (e.key === 'Escape' && isMenuOpen) {
      toggleMenu(false);
      hamburger?.focus(); // Devolver foco al botón
    }
  }

  /**
   * Cierra el menú al hacer clic en cualquier link.
   * Necesario porque es SPA con navegación por anclas.
   */
  function bindLinkClose() {
    allLinks.forEach(link => {
      link.addEventListener('click', () => {
        if (isMenuOpen) toggleMenu(false);
      });
    });
  }

  /**
   * Inicializa todos los listeners del navbar.
   * Se llama desde main.js al cargar la página.
   */
  function init() {
    if (!hamburger || !navLinks) return;

    // Click en hamburguesa
    hamburger.addEventListener('click', () => toggleMenu());

    // Scroll del header (throttleado para performance)
    window.addEventListener('scroll', Utils.throttle(handleHeaderScroll, 50), { passive: true });

    // Clic fuera del menú
    document.addEventListener('click', handleClickOutside);

    // Tecla Escape
    document.addEventListener('keydown', handleEscKey);

    // Links internos
    bindLinkClose();

    // Estado inicial correcto
    handleHeaderScroll();
  }

  return { init };

})();
