/**
 * catalog.js — Filtro de productos del catálogo
 * Infusión – Código Descafeinado
 * ─────────────────────────────────────────────────
 * Responsabilidades:
 *  1. Filtrar cards por categoría al hacer clic en los botones
 *  2. Animación suave de entrada/salida de productos
 *  3. Estado visual del botón activo
 *  4. Accesibilidad: aria-pressed
 */

'use strict';

const Catalog = (() => {

  /* ── Referencias al DOM ── */
  const filterBtns   = Utils.$$('.filter-btn');
  const productCards = Utils.$$('.product-card');

  /* ── Categoría actualmente visible ── */
  let activeFilter = 'todos';

  /**
   * Aplica el filtro seleccionado.
   * Los productos que no pertenecen a la categoría se ocultan
   * con una animación de fade+scale antes de usar display:none.
   * @param {string} filter — valor de data-filter del botón
   */
  function applyFilter(filter) {
    activeFilter = filter;

    productCards.forEach(card => {
      const category = card.dataset.category;
      const shouldShow = filter === 'todos' || category === filter;

      if (shouldShow) {
        // Mostrar: quitar display:none y disparar animación de entrada
        card.removeAttribute('hidden');
        // Forzar reflow para que la animación CSS funcione
        void card.offsetWidth;
        card.classList.remove('filtering-out');
        card.classList.add('filtering-in');
        // Limpiar clase de animación después de que termine
        setTimeout(() => card.classList.remove('filtering-in'), 350);
      } else {
        // Ocultar con animación de salida
        card.classList.add('filtering-out');
        // Después de la transición CSS, aplicar hidden real
        setTimeout(() => {
          if (activeFilter !== 'todos' && card.dataset.category !== activeFilter) {
            card.setAttribute('hidden', '');
            card.classList.remove('filtering-out');
          }
        }, 250);
      }
    });
  }

  /**
   * Actualiza el estado visual de los botones de filtro.
   * Agrega/quita la clase activa y actualiza aria-pressed.
   * @param {Element} activeBtn — botón que se acaba de pulsar
   */
  function updateButtonState(activeBtn) {
    filterBtns.forEach(btn => {
      const isActive = btn === activeBtn;
      btn.classList.toggle('filter-btn--active', isActive);
      btn.setAttribute('aria-pressed', String(isActive));
    });
  }

  /**
   * Listener de clic en los botones de filtro.
   * @param {MouseEvent} e
   */
  function handleFilterClick(e) {
    const btn = e.currentTarget;
    const filter = btn.dataset.filter;

    // Evitar re-filtrar si ya está activo
    if (filter === activeFilter) return;

    updateButtonState(btn);
    applyFilter(filter);
  }

  /**
   * Inicializa el sistema de filtros.
   */
  function init() {
    if (!filterBtns.length || !productCards.length) return;

    filterBtns.forEach(btn => {
      btn.addEventListener('click', handleFilterClick);
    });
  }

  return { init };

})();
