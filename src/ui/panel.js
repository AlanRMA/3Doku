import { MAX_VALUE, MIN_VALUE } from '../config/constants.js';
import { getAllThemes } from '../config/theme.js';
import { DIFFICULTIES } from '../config/difficulty.js';

/**
 * @typedef {Object} PanelCallbacks
 * @property {(value: number) => void} onNumberPress
 * @property {() => void} onClearCell
 * @property {() => void} onNewPuzzle
 * @property {() => void} onVerify
 * @property {(themeId: string) => void} onThemeChange
 * @property {(difficultyId: string) => void} onDifficultyChange
 * @property {() => void} onTestVictory
 */

/**
 * @param {HTMLElement} container
 * @param {HTMLElement} timerEl
 * @param {PanelCallbacks} callbacks
 */
export function createPanel(container, timerEl, callbacks) {
  const themeOptions = getAllThemes()
    .map((theme) => `<option value="${theme.id}">${theme.name}</option>`)
    .join('');

  const difficultyButtons = DIFFICULTIES.map(
    (difficulty) =>
      `<button class="btn difficulty-picker__btn" data-difficulty="${difficulty.id}" type="button">${difficulty.label}</button>`
  ).join('');

  container.innerHTML = `
    <aside class="panel">
      <div class="difficulty-picker" data-difficulty-picker>
        ${difficultyButtons}
      </div>
      <div class="numpad" data-numpad></div>
      <div class="panel__actions">
        <button class="btn" data-clear-cell type="button">Apagar</button>
        <button class="btn" data-verify type="button">Verificar</button>
        <button class="btn btn--primary" data-new-puzzle type="button">Novo</button>
      </div>
      <label class="theme-picker">
        <select class="theme-picker__select" data-theme-select aria-label="Tema">
          ${themeOptions}
        </select>
      </label>
      <button class="btn btn--test" data-test-victory type="button">Teste vitória</button>
    </aside>
  `;

  const numpad = container.querySelector('[data-numpad]');
  const clearBtn = container.querySelector('[data-clear-cell]');
  const verifyBtn = container.querySelector('[data-verify]');
  const newPuzzleBtn = container.querySelector('[data-new-puzzle]');
  const themeSelect = container.querySelector('[data-theme-select]');
  const testVictoryBtn = container.querySelector('[data-test-victory]');
  const difficultyPicker = container.querySelector('[data-difficulty-picker]');

  for (let n = MIN_VALUE; n <= MAX_VALUE; n++) {
    const btn = document.createElement('button');
    btn.className = 'numpad__btn';
    btn.type = 'button';
    btn.textContent = String(n);
    btn.dataset.value = String(n);
    btn.addEventListener('click', () => callbacks.onNumberPress(n));
    numpad.appendChild(btn);
  }

  clearBtn.addEventListener('click', callbacks.onClearCell);
  verifyBtn.addEventListener('click', callbacks.onVerify);
  newPuzzleBtn.addEventListener('click', callbacks.onNewPuzzle);
  themeSelect.addEventListener('change', () => {
    callbacks.onThemeChange(themeSelect.value);
  });
  testVictoryBtn.addEventListener('click', callbacks.onTestVictory);
  difficultyPicker.addEventListener('click', (event) => {
    const btn = event.target.closest('[data-difficulty]');
    if (!btn) return;
    callbacks.onDifficultyChange(btn.dataset.difficulty);
  });

  return {
    setClearEnabled(enabled) {
      clearBtn.disabled = !enabled;
    },

    setActiveNumber(value) {
      numpad.querySelectorAll('.numpad__btn').forEach((btn) => {
        const isActive = value !== null && Number(btn.dataset.value) === value;
        btn.classList.toggle('numpad__btn--active', isActive);
      });
    },

    setGenerating(loading) {
      newPuzzleBtn.disabled = loading;
      verifyBtn.disabled = loading;
      newPuzzleBtn.textContent = loading ? '…' : 'Novo';
    },

    setTimer(display) {
      timerEl.textContent = display;
    },

    setTheme(themeId) {
      themeSelect.value = themeId;
    },

    setDifficulty(difficultyId) {
      difficultyPicker.querySelectorAll('[data-difficulty]').forEach((btn) => {
        btn.classList.toggle('difficulty-picker__btn--active', btn.dataset.difficulty === difficultyId);
      });
    },

    flashVerify(success) {
      const original = verifyBtn.textContent;
      verifyBtn.textContent = success ? '✓' : '✗';
      verifyBtn.classList.toggle('btn--ok', success);
      verifyBtn.classList.toggle('btn--fail', !success);
      setTimeout(() => {
        verifyBtn.textContent = original;
        verifyBtn.classList.remove('btn--ok', 'btn--fail');
      }, 1200);
    },
  };
}