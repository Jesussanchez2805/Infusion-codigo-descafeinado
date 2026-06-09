/**
 * form.js — Validación del formulario de contacto
 * Infusión – Código Descafeinado
 * ─────────────────────────────────────────────────
 * Responsabilidades:
 *  1. Validar campos en tiempo real (blur) y al submit
 *  2. Mostrar errores accesibles con mensajes específicos
 *  3. Simular envío con estado de carga (spinner en botón)
 *  4. Mostrar feedback de éxito o error del servidor (simulado)
 *  5. Reset del formulario tras envío exitoso
 */

'use strict';

const Form = (() => {

  /* ── Referencias al DOM ── */
  const form       = Utils.$('#contact-form');
  const submitBtn  = Utils.$('#form-submit');
  const feedback   = Utils.$('#form-feedback');

  /* ── Reglas de validación por campo ── */
  const RULES = {
    name: {
      required: true,
      minLength: 2,
      messages: {
        required:  '// nombre no puede estar vacío',
        minLength: '// nombre muy corto — mínimo 2 caracteres',
      }
    },
    email: {
      required: true,
      pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
      messages: {
        required: '// email requerido para hacer deploy',
        pattern:  '// formato inválido — ej: tu@email.com',
      }
    },
    message: {
      required: true,
      minLength: 10,
      messages: {
        required:  '// mensaje no puede estar vacío',
        minLength: '// mensaje muy corto — escribe al menos 10 caracteres',
      }
    }
  };

  /**
   * Valida un campo individual.
   * @param {HTMLElement} input — campo a validar
   * @returns {{ valid: boolean, message: string }}
   */
  function validateField(input) {
    const name  = input.name;
    const value = input.value.trim();
    const rules = RULES[name];

    if (!rules) return { valid: true, message: '' };

    // Requerido
    if (rules.required && !value) {
      return { valid: false, message: rules.messages.required };
    }

    // Longitud mínima
    if (rules.minLength && value.length < rules.minLength) {
      return { valid: false, message: rules.messages.minLength };
    }

    // Patrón (regex)
    if (rules.pattern && !rules.pattern.test(value)) {
      return { valid: false, message: rules.messages.pattern };
    }

    return { valid: true, message: '' };
  }

  /**
   * Muestra u oculta el error de un campo específico.
   * Actualiza las clases CSS y el mensaje de error.
   * @param {HTMLElement} input
   * @param {{ valid: boolean, message: string }} result
   */
  function setFieldState(input, result) {
    const errorEl = Utils.$(`#${input.id}-error`);

    if (result.valid) {
      input.classList.remove('input--error');
      if (errorEl) errorEl.textContent = '';
    } else {
      input.classList.add('input--error');
      if (errorEl) errorEl.textContent = result.message;
    }
  }

  /**
   * Valida todos los campos del formulario.
   * @returns {boolean} — true si todos los campos son válidos
   */
  function validateAll() {
    const inputs = Utils.$$('[name]', form);
    let allValid = true;

    inputs.forEach(input => {
      const result = validateField(input);
      setFieldState(input, result);
      if (!result.valid) allValid = false;
    });

    return allValid;
  }

  /**
   * Simula el envío del formulario.
   * En producción, aquí iría el fetch() a la API real.
   * @returns {Promise<{ ok: boolean }>}
   */
  function simulateSubmit() {
    return new Promise((resolve) => {
      // Simulamos 1.5s de latencia de red
      setTimeout(() => {
        // 90% de probabilidad de éxito
        resolve({ ok: Math.random() > 0.1 });
      }, 1500);
    });
  }

  /**
   * Pone el botón en estado de carga.
   * @param {boolean} loading
   */
  function setLoading(loading) {
    if (!submitBtn) return;
    submitBtn.disabled = loading;
    submitBtn.innerHTML = loading
      ? '<span aria-hidden="true">⟳</span> Enviando...'
      : '<span aria-hidden="true">✉</span> Enviar Mensaje';
  }

  /**
   * Muestra el mensaje de feedback del formulario.
   * @param {'success'|'error'} type
   * @param {string} message
   */
  function showFeedback(type, message) {
    if (!feedback) return;
    feedback.hidden = false;
    feedback.className = `form-feedback form-feedback--${type}`;
    feedback.textContent = message;

    // Auto-ocultar el mensaje de éxito tras 6 segundos
    if (type === 'success') {
      setTimeout(() => {
        feedback.hidden = true;
      }, 6000);
    }
  }

  /**
   * Maneja el envío del formulario.
   * @param {SubmitEvent} e
   */
  async function handleSubmit(e) {
    e.preventDefault();

    // Ocultar feedback anterior
    if (feedback) feedback.hidden = true;

    // 1. Validar todos los campos
    const isValid = validateAll();
    if (!isValid) {
      // Enfocar el primer campo con error para accesibilidad
      const firstError = Utils.$('.input--error', form);
      firstError?.focus();
      return;
    }

    // 2. Estado de carga
    setLoading(true);

    try {
      // 3. Simular envío (reemplazar con fetch real en producción)
      const result = await simulateSubmit();

      if (result.ok) {
        // 4a. Éxito
        showFeedback('success', '✅ Mensaje enviado correctamente. Nos pondremos en contacto pronto.');
        form.reset();
        // Limpiar clases de error residuales
        Utils.$$('.input--error', form).forEach(el => el.classList.remove('input--error'));
      } else {
        // 4b. Error del servidor
        showFeedback('error', '❌ Error al enviar. Por favor intenta de nuevo o contáctanos por WhatsApp.');
      }

    } catch (err) {
      showFeedback('error', '❌ Error de conexión. Verifica tu internet e intenta de nuevo.');
    } finally {
      setLoading(false);
    }
  }

  /**
   * Inicializa la validación en tiempo real (al perder el foco).
   * Proporciona feedback inmediato sin esperar al submit.
   */
  function initRealtimeValidation() {
    const inputs = Utils.$$('[name]', form);

    inputs.forEach(input => {
      // Validar al perder el foco (blur)
      input.addEventListener('blur', () => {
        const result = validateField(input);
        setFieldState(input, result);
      });

      // Limpiar error mientras el usuario escribe (input)
      input.addEventListener('input', Utils.debounce(() => {
        if (input.classList.contains('input--error')) {
          const result = validateField(input);
          setFieldState(input, result);
        }
      }, 400));
    });
  }

  /**
   * Inicializa el formulario.
   */
  function init() {
    if (!form) return;

    form.addEventListener('submit', handleSubmit);
    initRealtimeValidation();
  }

  return { init };

})();
