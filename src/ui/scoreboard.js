import { formatTime } from './timer.js';

const HIGHSCORE_KEY = '3doku-highscore';
const LEADERBOARD_KEY = '3doku-leaderboard';
const MAX_ENTRIES = 10;

/**
 * @typedef {Object} RankInfo
 * @property {string} letter
 * @property {string} label
 */

/**
 * @typedef {Object} ScoreEntry
 * @property {number} time
 * @property {number} date
 * @property {string} [name]
 */

const NAME_MAX_LENGTH = 3;

/**
 * @typedef {Object} VictoryData
 * @property {number} time
 * @property {string} timeDisplay
 * @property {RankInfo} rank
 * @property {boolean} isNewRecord
 * @property {number|null} highScore
 * @property {string} highScoreDisplay
 * @property {number} position
 * @property {ScoreEntry[]} leaderboard
 * @property {number|null} entryId
 */

/**
 * @param {number} seconds
 * @returns {RankInfo}
 */
export function getRank(seconds) {
  if (seconds <= 120) return { letter: 'S', label: 'Lendário' };
  if (seconds <= 300) return { letter: 'A', label: 'Excelente' };
  if (seconds <= 600) return { letter: 'B', label: 'Muito bom' };
  if (seconds <= 900) return { letter: 'C', label: 'Bom' };
  return { letter: 'D', label: 'Iniciante' };
}

/**
 * @returns {number|null}
 */
export function getHighScore() {
  const raw = localStorage.getItem(HIGHSCORE_KEY);
  if (!raw) return null;
  const value = Number(raw);
  return Number.isFinite(value) ? value : null;
}

/**
 * Sanitizes a player name to at most 3 uppercase alphanumeric characters.
 * @param {string} raw
 * @returns {string}
 */
export function sanitizeName(raw) {
  return String(raw ?? '')
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, '')
    .slice(0, NAME_MAX_LENGTH);
}

/**
 * @returns {ScoreEntry[]}
 */
export function getLeaderboard() {
  try {
    const raw = localStorage.getItem(LEADERBOARD_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

/**
 * @param {number} seconds
 * @param {boolean} [persist=true]
 * @returns {VictoryData}
 */
export function buildVictoryData(seconds, persist = true) {
  const previousBest = getHighScore();
  let leaderboard = getLeaderboard();

  let entryId = null;

  if (persist) {
    entryId = Date.now();
    leaderboard = [...leaderboard, { time: seconds, date: entryId }];
    leaderboard.sort((a, b) => a.time - b.time);
    leaderboard = leaderboard.slice(0, MAX_ENTRIES);
    localStorage.setItem(LEADERBOARD_KEY, JSON.stringify(leaderboard));

    const isNewRecord = previousBest === null || seconds < previousBest;
    if (isNewRecord) {
      localStorage.setItem(HIGHSCORE_KEY, String(seconds));
    }
  }

  const highScore = persist
    ? getHighScore()
    : previousBest ?? Math.min(...leaderboard.map((e) => e.time), seconds);

  const resolvedPosition =
    entryId !== null
      ? leaderboard.findIndex((entry) => entry.date === entryId) + 1
      : 1;

  return {
    time: seconds,
    timeDisplay: formatTime(seconds),
    rank: getRank(seconds),
    isNewRecord: persist && (previousBest === null || seconds < previousBest),
    highScore,
    highScoreDisplay: highScore === null ? '—' : formatTime(highScore),
    position: resolvedPosition || 1,
    leaderboard,
    entryId,
  };
}

/**
 * Attaches a player's initials (up to 3 uppercase letters/numbers) to a
 * previously saved leaderboard entry.
 * @param {number} entryId
 * @param {string} name
 * @returns {ScoreEntry[]}
 */
export function saveEntryName(entryId, name) {
  const leaderboard = getLeaderboard();
  const clean = sanitizeName(name);
  const updated = leaderboard.map((entry) =>
    entry.date === entryId ? { ...entry, name: clean } : entry
  );
  localStorage.setItem(LEADERBOARD_KEY, JSON.stringify(updated));
  return updated;
}

/**
 * Demo data for the test victory button.
 * @returns {VictoryData}
 */
export function buildDemoVictoryData() {
  const demoTime = 142;
  const demoLeaderboard = [
    { time: 98, date: Date.now() - 86400000 * 3 },
    { time: 121, date: Date.now() - 86400000 * 2 },
    { time: demoTime, date: Date.now() },
    { time: 205, date: Date.now() - 86400000 },
    { time: 318, date: Date.now() - 86400000 * 4 },
  ];

  const highScore = getHighScore() ?? 98;

  return {
    time: demoTime,
    timeDisplay: formatTime(demoTime),
    rank: getRank(demoTime),
    isNewRecord: false,
    highScore,
    highScoreDisplay: formatTime(highScore),
    position: 3,
    leaderboard: getLeaderboard().length > 0 ? getLeaderboard() : demoLeaderboard,
    entryId: null,
  };
}