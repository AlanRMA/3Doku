/**
 * @typedef {Object} Difficulty
 * @property {string} id
 * @property {string} label
 * @property {number} minGivens
 */

/** @type {Difficulty[]} */
export const DIFFICULTIES = [
  { id: 'easy', label: 'Fácil', minGivens: 17 },
  { id: 'medium', label: 'Médio', minGivens: 12 },
  { id: 'hard', label: 'Difícil', minGivens: 8 },
];

export const DEFAULT_DIFFICULTY_ID = 'medium';

const STORAGE_KEY = '3doku-difficulty';

/**
 * @param {string} id
 * @returns {Difficulty | undefined}
 */
export function getDifficultyById(id) {
  return DIFFICULTIES.find((difficulty) => difficulty.id === id);
}

/**
 * @returns {Difficulty}
 */
export function getActiveDifficulty() {
  const saved = localStorage.getItem(STORAGE_KEY);
  return getDifficultyById(saved) ?? getDifficultyById(DEFAULT_DIFFICULTY_ID);
}

/**
 * @param {string} id
 */
export function setActiveDifficulty(id) {
  if (!getDifficultyById(id)) return;
  localStorage.setItem(STORAGE_KEY, id);
}
