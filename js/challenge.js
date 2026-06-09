/**
 * challenge.js — The Compile Challenge
 * Infusión – Código Descafeinado
 * ─────────────────────────────────────────────────
 * Responsabilidades:
 *  1. Validar la respuesta del reto de código del día
 *  2. Otorgar tokens y mostrar feedback visual
 *  3. Animar el editor con efectos de éxito/error
 *  4. Persistir tokens en localStorage
 *  5. Actualizar el display de tokens en la barra de estado
 */

'use strict';

const Challenge = (() => {

  /* ── Referencias al DOM ── */
  const editor        = Utils.$('.code-editor');
  const input         = Utils.$('#challenge-input');
  const submitBtn     = Utils.$('#submit-challenge');
  const resetBtn      = Utils.$('#reset-challenge');
  const resultArea    = Utils.$('#compile-result');
  const tokenDisplay  = Utils.$('#token-display');
  const statusBar     = Utils.$('#challenge-status');

  /* ── Clave para persistencia ── */
  const STORAGE_KEY = 'infusion_tokens';
  const SOLVED_KEY  = 'infusion_solved_today';

  /**
   * El reto del día.
   * La función tiene un bug: usa <= en lugar de < en el for loop,
   * causando que arr[arr.length] sea undefined → NaN en la suma.
   *
   * Respuestas válidas (normalizadas, sin acentos):
   */
  const VALID_ANSWERS = [
    'menor o igual',
    'menor igual',
    'deberia ser menor que',
    'i <= arr.length deberia ser i < arr.length',
    'el indice llega a arr.length',
    'out of bounds',
    'index out of bounds',
    'off by one',
    'i menor que arr.length',
    'i < arr.length',
    'condicion del for',
    'el loop pasa del ultimo indice',
    'arr[arr.length] es undefined',
    'undefined',
    '<= debe ser <',
    'menor que en lugar de menor igual',
  ];

  /**
   * Lee los tokens guardados en localStorage.
   * @returns {number}
   */
  function getTokens() {
    return parseInt(localStorage.getItem(STORAGE_KEY) || '0', 10);
  }

  /**
   * Guarda los tokens en localStorage y actualiza el display.
   * @param {number} amount
   */
  function addTokens(amount) {
    const current = getTokens();
    const newTotal = current + amount;
    localStorage.setItem(STORAGE_KEY, String(newTotal));
    updateTokenDisplay(newTotal);
  }

  /**
   * Actualiza el texto de tokens en la barra de estado del editor.
   * @param {number} [count]
   */
  function updateTokenDisplay(count) {
    const total = count !== undefined ? count : getTokens();
    if (tokenDisplay) {
      tokenDisplay.textContent = `🪙 Tokens: ${total}`;
    }
  }

  /**
   * Verifica si el usuario ya resolvió el reto hoy.
   * Usa la fecha actual como clave.
   * @returns {boolean}
   */
  function alreadySolvedToday() {
    const today = new Date().toISOString().slice(0, 10); // 'YYYY-MM-DD'
    return localStorage.getItem(SOLVED_KEY) === today;
  }

  /**
   * Marca el reto como resuelto hoy.
   */
  function markSolvedToday() {
    const today = new Date().toISOString().slice(0, 10);
    localStorage.setItem(SOLVED_KEY, today);
  }

  /**
   * Muestra el resultado de la compilación en el área de feedback.
   * @param {'success'|'error'} type
   * @param {string} message — mensaje HTML permitido
   */
  function showResult(type, message) {
    if (!resultArea) return;
    resultArea.hidden = false;
    resultArea.className = `compile-result compile-result--${type}`;
    resultArea.innerHTML = message;
  }

  /**
   * Valida la respuesta del usuario contra las respuestas correctas.
   * La comparación es flexible: normaliza texto y hace búsqueda parcial.
   * @param {string} userAnswer
   * @returns {boolean}
   */
  function isCorrect(userAnswer) {
    const normalized = Utils.normalize(userAnswer.trim());
    if (normalized.length < 3) return false;

    return VALID_ANSWERS.some(valid => {
      const normalizedValid = Utils.normalize(valid);
      return normalized.includes(normalizedValid) || normalizedValid.includes(normalized);
    });
  }

  /**
   * Dispara el efecto visual en el editor (éxito o error).
   * @param {'success-flash'|'error-shake'} animClass
   */
  function triggerEditorAnimation(animClass) {
    if (!editor) return;
    editor.classList.add(animClass);
    editor.addEventListener('animationend', () => {
      editor.classList.remove(animClass);
    }, { once: true });
  }

  /**
   * Maneja el envío de la respuesta.
   * Valida, da feedback y otorga tokens si es correcto.
   */
  function handleSubmit() {
    const answer = input?.value?.trim() || '';

    // Validar que hay respuesta
    if (!answer) {
      showResult('error', `
        <strong>// Error: campo vacío</strong><br>
        No puedes compilar sin escribir código. Ingresa tu respuesta primero.
      `);
      triggerEditorAnimation('error-shake');
      return;
    }

    // Verificar si ya resolvió hoy
    if (alreadySolvedToday()) {
      showResult('error', `
        <strong>// Error: ya compilaste hoy</strong><br>
        Ya resolviste el reto del día. Vuelve mañana para un nuevo desafío.
        Tus tokens: <strong>${getTokens()}</strong> 🪙
      `);
      return;
    }

    if (isCorrect(answer)) {
      // ✅ Respuesta correcta
      markSolvedToday();
      addTokens(1);

      triggerEditorAnimation('success-flash');

      showResult('success', `
        <strong>✅ Compilación exitosa — 0 errores, 0 warnings</strong><br><br>
        ¡Correcto! El bug está en la condición del loop: <code>i &lt;= arr.length</code>
        debería ser <code>i &lt; arr.length</code>. Con <code>&lt;=</code>,
        el último índice accede a <code>arr[arr.length]</code> que es <code>undefined</code>,
        corrompiendo la suma.<br><br>
        🪙 <strong>+1 Token de Código</strong> acreditado. Total: <strong>${getTokens()}</strong> tokens.
      `);

      // Deshabilitar input y botón
      if (input) input.disabled = true;
      if (submitBtn) submitBtn.disabled = true;

    } else {
      // ❌ Respuesta incorrecta
      triggerEditorAnimation('error-shake');

      showResult('error', `
        <strong>❌ Error de compilación — revisa tu lógica</strong><br><br>
        Hmm, esa no es la respuesta correcta. Pista: mira de cerca
        la condición del bucle <code>for</code> y qué pasa cuando
        <code>i</code> llega a su valor máximo. ¿Qué índice termina accediendo?
      `);
    }
  }

  /**
   * Limpia el input y el área de resultado.
   */
  function handleReset() {
    if (input) {
      input.value = '';
      input.disabled = false;
      input.focus();
    }
    if (submitBtn) submitBtn.disabled = false;
    if (resultArea) {
      resultArea.hidden = true;
      resultArea.innerHTML = '';
    }
  }

  /**
   * Permite enviar con Enter desde el input.
   * @param {KeyboardEvent} e
   */
  function handleInputKeydown(e) {
    if (e.key === 'Enter') handleSubmit();
  }

  /**
   * Inicializa todos los listeners del challenge.
   */
  function init() {
    if (!submitBtn) return;

    submitBtn.addEventListener('click', handleSubmit);
    resetBtn?.addEventListener('click', handleReset);
    input?.addEventListener('keydown', handleInputKeydown);

    // Mostrar tokens actuales al cargar
    updateTokenDisplay();

    // Si ya resolvió hoy, mostrar mensaje informativo
    if (alreadySolvedToday() && resultArea) {
      showResult('success', `
        <strong>✅ Reto del día completado</strong><br>
        Ya resolviste el desafío de hoy. ¡Vuelve mañana para un nuevo reto!
        Tokens acumulados: <strong>${getTokens()}</strong> 🪙
      `);
      if (input) input.disabled = true;
      if (submitBtn) submitBtn.disabled = true;
    }
  }

  return { init };

})();
