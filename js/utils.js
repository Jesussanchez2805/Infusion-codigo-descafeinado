/**
 * utils.js — Funciones utilitarias globales
 * Infusión – Código Descafeinado
 * ─────────────────────────────────────────────────
 * Módulo de helpers reutilizables por todos los demás módulos.
 * No tiene dependencias externas. Se carga primero.
 */

'use strict';

const Utils = (() => {

  /**
   * Selector con fallback silencioso.
   * Evita errores si el elemento no existe en la página.
   * @param {string} selector — CSS selector
   * @param {Element|Document} [ctx=document] — contexto de búsqueda
   * @returns {Element|null}
   */
  function $(selector, ctx = document) {
    return ctx.querySelector(selector);
  }

  /**
   * Selector múltiple — devuelve Array (no NodeList).
   * @param {string} selector
   * @param {Element|Document} [ctx=document]
   * @returns {Element[]}
   */
  function $$(selector, ctx = document) {
    return Array.from(ctx.querySelectorAll(selector));
  }

  /**
   * Throttle — limita la frecuencia de ejecución de una función.
   * Ideal para eventos de scroll y resize.
   * @param {Function} fn — función a limitar
   * @param {number} [limit=100] — milisegundos entre ejecuciones
   * @returns {Function}
   */
  function throttle(fn, limit = 100) {
    let lastTime = 0;
    return function (...args) {
      const now = Date.now();
      if (now - lastTime >= limit) {
        lastTime = now;
        fn.apply(this, args);
      }
    };
  }

  /**
   * Debounce — retrasa la ejecución hasta que el usuario deja de disparar eventos.
   * Ideal para validación de formularios en tiempo real.
   * @param {Function} fn
   * @param {number} [delay=300]
   * @returns {Function}
   */
  function debounce(fn, delay = 300) {
    let timer;
    return function (...args) {
      clearTimeout(timer);
      timer = setTimeout(() => fn.apply(this, args), delay);
    };
  }

  /**
   * Verifica si un elemento es visible en el viewport.
   * Usado por el sistema de animaciones de scroll.
   * @param {Element} el
   * @param {number} [threshold=0.15] — fracción visible necesaria
   * @returns {boolean}
   */
  function isInViewport(el, threshold = 0.15) {
    const rect = el.getBoundingClientRect();
    const windowHeight = window.innerHeight || document.documentElement.clientHeight;
    return rect.top <= windowHeight * (1 - threshold) && rect.bottom >= 0;
  }

  /**
   * Animación de conteo numérico.
   * Desde 0 hasta el valor objetivo con ease-out.
   * @param {Element} el — elemento que muestra el número
   * @param {number} target — número final
   * @param {number} [duration=1800] — duración en ms
   */
  function animateCount(el, target, duration = 1800) {
    if (!el) return;
    const start = performance.now();
    const update = (now) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // ease-out cúbico
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(eased * target);
      el.textContent = current.toLocaleString('es-CO');
      if (progress < 1) requestAnimationFrame(update);
    };
    requestAnimationFrame(update);
  }

  /**
   * Establece el año actual en elementos con id="current-year".
   * Llamado una sola vez al iniciar la app.
   */
  function setCurrentYear() {
    const yearEl = $('#current-year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();
  }

  /**
   * Mueve el foco al primer elemento enfocable dentro de un contenedor.
   * Mejora la accesibilidad en navegación por teclado.
   * @param {Element} container
   */
  function trapFocus(container) {
    const focusable = $$('[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])', container);
    if (focusable.length) focusable[0].focus();
  }

  /**
   * Normaliza texto: minúsculas y sin acentos.
   * Usado por el filtro de productos.
   * @param {string} str
   * @returns {string}
   */
  function normalize(str) {
    return str
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');
  }

  // Exponemos solo lo necesario (patrón de módulo revelador)
  return { $, $$, throttle, debounce, isInViewport, animateCount, setCurrentYear, normalize };

})();
