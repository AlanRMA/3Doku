import { getAllThemes } from '../config/theme.js';
import { isSoundEnabled, toggleSound } from '../audio/sound.js';

/**
 * @param {HTMLElement} root
 * @param {{ onPlay: () => void, onThemeChange: (themeId: string) => void }} callbacks
 */
export function createMenuOverlay(root, callbacks) {
  const themeOptions = getAllThemes()
    .map((theme) => `<option value="${theme.id}">${theme.name}</option>`)
    .join('');

  const overlay = document.createElement('div');
  overlay.className = 'menu';
  overlay.innerHTML = `
    <div class="menu__backdrop"></div>
    <div class="menu__card">
      <h1 class="menu__title">3Doku Puzzle</h1>
      <p class="menu__subtitle">Sudoku em um cubo 3×3×3</p>
      <button class="btn btn--primary menu__play" data-menu-play type="button">Jogar</button>
      <label class="menu__row">
        <span>Tema</span>
        <select class="theme-picker__select" data-menu-theme aria-label="Tema">
          ${themeOptions}
        </select>
      </label>
      <button class="btn menu__sound" data-menu-sound type="button"></button>
    </div>
  `;

  root.appendChild(overlay);

  const playBtn = overlay.querySelector('[data-menu-play]');
  const themeSelect = overlay.querySelector('[data-menu-theme]');
  const soundBtn = overlay.querySelector('[data-menu-sound]');

  function renderSoundLabel() {
    soundBtn.textContent = isSoundEnabled() ? '🔊 Som ligado' : '🔇 Som desligado';
  }
  renderSoundLabel();

  function hide() {
    overlay.hidden = true;
  }

  function show() {
    overlay.hidden = false;
  }

  playBtn.addEventListener('click', () => {
    hide();
    callbacks.onPlay();
  });

  themeSelect.addEventListener('change', () => {
    callbacks.onThemeChange(themeSelect.value);
  });

  soundBtn.addEventListener('click', () => {
    toggleSound();
    renderSoundLabel();
  });

  return {
    show,
    hide,
    setTheme(themeId) {
      themeSelect.value = themeId;
    },
  };
}
