import { DEFAULT_THEME_ID, getThemeById, THEMES } from './themes.js';

const STORAGE_KEY = '3doku-theme';

/** @type {ThemePalette} */
let activeTheme = getThemeById(DEFAULT_THEME_ID) ?? THEMES[0];

/** @type {Set<() => void>} */
const listeners = new Set();

/**
 * @typedef {import('./themes.js').ThemePalette} ThemePalette
 */

/**
 * @param {string} hex
 * @returns {number}
 */
export function hexToThree(hex) {
  return Number.parseInt(hex.replace('#', ''), 16);
}

/**
 * @returns {ThemePalette}
 */
export function getActiveTheme() {
  return activeTheme;
}

/**
 * @returns {ThemePalette[]}
 */
export function getAllThemes() {
  return THEMES;
}

/**
 * @returns {{ default: string, fixed: string, highlight: string, conflict: string }}
 */
export function getBodyColors() {
  return {
    default: activeTheme.cubieDefault,
    fixed: activeTheme.cubieFixed,
    highlight: activeTheme.cubieHighlight,
    conflict: activeTheme.cubieConflict,
  };
}

/**
 * @returns {{ default: string, fixed: string, highlight: string, conflict: string }}
 */
export function getNumberColors() {
  return {
    default: activeTheme.numberDefault,
    fixed: activeTheme.numberFixed,
    highlight: activeTheme.numberHighlight,
    conflict: activeTheme.numberConflict,
  };
}

/**
 * Applies CSS variables for the active theme.
 * @param {ThemePalette} theme
 */
function applyCssVariables(theme) {
  const root = document.documentElement;
  root.style.setProperty('--ui-bg', theme.uiBg);
  root.style.setProperty('--ui-surface', theme.uiSurface);
  root.style.setProperty('--ui-border', theme.uiBorder);
  root.style.setProperty('--ui-hover', theme.uiHover);
  root.style.setProperty('--ui-text', theme.uiText);
  root.style.setProperty('--ui-muted', theme.uiMuted);
  root.style.setProperty('--ui-accent', theme.uiAccent);
  root.style.setProperty('--ui-accent-2', theme.uiAccent2);
  root.style.setProperty('--ui-success', theme.uiSuccess);
  root.style.setProperty('--ui-error', theme.uiError);
  root.style.setProperty('--scene-bg', theme.scene);
  root.style.setProperty('--ui-accent-text', theme.dark ? '#FFFFFF' : theme.uiText);
  root.dataset.theme = theme.id;
}

/**
 * @param {string} themeId
 */
export function applyTheme(themeId) {
  const theme = getThemeById(themeId);
  if (!theme) return;

  activeTheme = theme;
  applyCssVariables(theme);
  localStorage.setItem(STORAGE_KEY, theme.id);
  listeners.forEach((listener) => listener());
}

/**
 * @param {() => void} listener
 * @returns {() => void}
 */
export function onThemeChange(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/**
 * Loads saved theme or default.
 */
export function initTheme() {
  const saved = localStorage.getItem(STORAGE_KEY);
  applyTheme(saved && getThemeById(saved) ? saved : DEFAULT_THEME_ID);
}