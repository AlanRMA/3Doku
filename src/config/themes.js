/**
 * @typedef {Object} ThemePalette
 * @property {string} id
 * @property {string} name
 * @property {boolean} dark
 * @property {string} scene
 * @property {string} uiBg
 * @property {string} uiSurface
 * @property {string} uiBorder
 * @property {string} uiHover
 * @property {string} uiText
 * @property {string} uiMuted
 * @property {string} uiAccent
 * @property {string} uiAccent2
 * @property {string} uiSuccess
 * @property {string} uiError
 * @property {string} cubieDefault
 * @property {string} cubieFixed
 * @property {string} cubieHighlight
 * @property {string} cubieConflict
 * @property {string} numberDefault
 * @property {string} numberFixed
 * @property {string} numberHighlight
 * @property {string} numberConflict
 */

/** @type {ThemePalette[]} */
export const THEMES = [
  {
    id: 'midnight-tech',
    name: 'Midnight Tech',
    dark: true,
    scene: '#0F172A',
    uiBg: '#0F172A',
    uiSurface: '#1E293B',
    uiBorder: '#334155',
    uiHover: '#273449',
    uiText: '#F1F5F9',
    uiMuted: '#94A3B8',
    uiAccent: '#38BDF8',
    uiAccent2: '#818CF8',
    uiSuccess: '#34D399',
    uiError: '#F87171',
    cubieDefault: '#334155',
    cubieFixed: '#818CF8',
    cubieHighlight: '#38BDF8',
    cubieConflict: '#DC2626',
    numberDefault: '#FFFFFF',
    numberFixed: '#0F172A',
    numberHighlight: '#0F172A',
    numberConflict: '#FFFFFF',
  },
  {
    id: 'forest-night',
    name: 'Forest Night',
    dark: true,
    scene: '#064E3B',
    uiBg: '#064E3B',
    uiSurface: '#065F46',
    uiBorder: '#047857',
    uiHover: '#05603f',
    uiText: '#ECFDF5',
    uiMuted: '#6EE7B7',
    uiAccent: '#34D399',
    uiAccent2: '#A7F3D0',
    uiSuccess: '#34D399',
    uiError: '#FCA5A5',
    cubieDefault: '#047857',
    cubieFixed: '#A7F3D0',
    cubieHighlight: '#34D399',
    cubieConflict: '#DC2626',
    numberDefault: '#FFFFFF',
    numberFixed: '#064E3B',
    numberHighlight: '#064E3B',
    numberConflict: '#FFFFFF',
  },
  {
    id: 'deep-ember',
    name: 'Deep Ember',
    dark: true,
    scene: '#2D0202',
    uiBg: '#2D0202',
    uiSurface: '#450A0A',
    uiBorder: '#7F1D1D',
    uiHover: '#5c0e0e',
    uiText: '#FEF2F2',
    uiMuted: '#FCA5A5',
    uiAccent: '#FB923C',
    uiAccent2: '#F87171',
    uiSuccess: '#4ADE80',
    uiError: '#F87171',
    cubieDefault: '#7F1D1D',
    cubieFixed: '#FB923C',
    cubieHighlight: '#FB923C',
    cubieConflict: '#DC2626',
    numberDefault: '#FFFFFF',
    numberFixed: '#2D0202',
    numberHighlight: '#2D0202',
    numberConflict: '#FFFFFF',
  },
  {
    id: 'cotton-candy',
    name: 'My Melody',
    dark: false,
    scene: '#FDF2F8',
    uiBg: '#FDF2F8',
    uiSurface: '#FCE7F3',
    uiBorder: '#F9A8D4',
    uiHover: '#fbcfe8',
    uiText: '#831843',
    uiMuted: '#BE185D',
    uiAccent: '#F9A8D4',
    uiAccent2: '#D8B4FE',
    uiSuccess: '#34D399',
    uiError: '#E11D48',
    cubieDefault: '#FBCFE8',
    cubieFixed: '#F9A8D4',
    cubieHighlight: '#D8B4FE',
    cubieConflict: '#DC2626',
    numberDefault: '#831843',
    numberFixed: '#831843',
    numberHighlight: '#4C1D95',
    numberConflict: '#FFFFFF',
  },
  {
    id: 'morning-mist',
    name: 'Morning Mist',
    dark: false,
    scene: '#F8FAFC',
    uiBg: '#F8FAFC',
    uiSurface: '#F1F5F9',
    uiBorder: '#CBD5E1',
    uiHover: '#E2E8F0',
    uiText: '#1E293B',
    uiMuted: '#475569',
    uiAccent: '#94A3B8',
    uiAccent2: '#CBD5E1',
    uiSuccess: '#22C55E',
    uiError: '#EF4444',
    cubieDefault: '#E2E8F0',
    cubieFixed: '#CBD5E1',
    cubieHighlight: '#94A3B8',
    cubieConflict: '#DC2626',
    numberDefault: '#1E293B',
    numberFixed: '#1E293B',
    numberHighlight: '#FFFFFF',
    numberConflict: '#FFFFFF',
  },
  {
    id: 'soft-sunshine',
    name: 'Soft Sunshine',
    dark: false,
    scene: '#FFFBEB',
    uiBg: '#FFFBEB',
    uiSurface: '#FEF3C7',
    uiBorder: '#FCD34D',
    uiHover: '#fde68a',
    uiText: '#78350F',
    uiMuted: '#B45309',
    uiAccent: '#FCD34D',
    uiAccent2: '#FDBA74',
    uiSuccess: '#22C55E',
    uiError: '#DC2626',
    cubieDefault: '#FEF3C7',
    cubieFixed: '#FCD34D',
    cubieHighlight: '#FDBA74',
    cubieConflict: '#DC2626',
    numberDefault: '#78350F',
    numberFixed: '#78350F',
    numberHighlight: '#78350F',
    numberConflict: '#FFFFFF',
  },
  {
    id: 'zen-garden',
    name: 'Zen Garden',
    dark: false,
    scene: '#F0FDF4',
    uiBg: '#F0FDF4',
    uiSurface: '#DCFCE7',
    uiBorder: '#86EFAC',
    uiHover: '#bbf7d0',
    uiText: '#064E3B',
    uiMuted: '#15803D',
    uiAccent: '#86EFAC',
    uiAccent2: '#7DD3FC',
    uiSuccess: '#22C55E',
    uiError: '#DC2626',
    cubieDefault: '#DCFCE7',
    cubieFixed: '#86EFAC',
    cubieHighlight: '#7DD3FC',
    cubieConflict: '#DC2626',
    numberDefault: '#064E3B',
    numberFixed: '#064E3B',
    numberHighlight: '#064E3B',
    numberConflict: '#FFFFFF',
  },
  {
    id: 'dreamy-dusk',
    name: 'Dreamy Dusk',
    dark: false,
    scene: '#F5F3FF',
    uiBg: '#F5F3FF',
    uiSurface: '#E0E7FF',
    uiBorder: '#C4B5FD',
    uiHover: '#ddd6fe',
    uiText: '#312E81',
    uiMuted: '#4338CA',
    uiAccent: '#C4B5FD',
    uiAccent2: '#BAE6FD',
    uiSuccess: '#22C55E',
    uiError: '#DC2626',
    cubieDefault: '#E0E7FF',
    cubieFixed: '#C4B5FD',
    cubieHighlight: '#BAE6FD',
    cubieConflict: '#DC2626',
    numberDefault: '#312E81',
    numberFixed: '#312E81',
    numberHighlight: '#312E81',
    numberConflict: '#FFFFFF',
  },
];

export const DEFAULT_THEME_ID = 'midnight-tech';

/**
 * @param {string} id
 * @returns {ThemePalette | undefined}
 */
export function getThemeById(id) {
  return THEMES.find((theme) => theme.id === id);
}