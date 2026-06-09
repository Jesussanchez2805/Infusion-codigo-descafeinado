/**
 * main.js — Punto de entrada principal
 * Infusión – Código Descafeinado
 * ─────────────────────────────────────────────────
 * Orquesta la inicialización de todos los módulos.
 * Se ejecuta cuando el DOM está completamente cargado.
 *
 * Orden de inicialización:
 *  1. Utils      → helpers (ya disponible, no requiere init)
 *  2. Navbar     → menú hamburguesa y scroll del header
 *  3. Animations → scroll reveal, contadores, smooth scroll
 *  4. Catalog    → filtro de productos
 *  5. Challenge  → Compile Challenge
 *  6. Form       → validación del formulario de contacto
 *  7. Misc       → año del footer, otros detalles
 */

'use strict';

document.addEventListener('DOMContentLoaded', () => {

  try {
    // ── 1. Navbar y header ──
    Navbar.init();

    // ── 2. Animaciones de scroll y contadores ──
    Animations.init();

    // ── 3. Filtro del catálogo ──
    Catalog.init();

    // ── 4. Compile Challenge ──
    Challenge.init();

    // ── 5. Formulario de contacto ──
    Form.init();

    // ── 6. Misceláneos ──
    Utils.setCurrentYear();

    // Log de desarrollo (remover en producción)
    if (location.hostname === 'localhost' || location.hostname === '127.0.0.1') {
      console.log('%c☕ Infusión – Código Descafeinado', 'color:#00FFA3;font-family:monospace;font-size:14px;font-weight:bold');
      console.log('%c// Todos los módulos inicializados correctamente.', 'color:#8892a4;font-family:monospace');
    }

  } catch (err) {
    // En producción, enviar a sistema de monitoreo (Sentry, etc.)
    console.error('// Error de inicialización:', err);
  }

});
