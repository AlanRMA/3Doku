/**
 * Lightweight sound effects synthesized with the Web Audio API — no audio
 * files to fetch/ship, and it sidesteps autoplay restrictions since sounds
 * only ever play in response to a user gesture (click/keypress).
 */

const STORAGE_KEY = '3doku-sound';

/** @type {AudioContext | null} */
let ctx = null;

function getContext() {
  if (!ctx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    ctx = new AudioContextClass();
  }
  if (ctx.state === 'suspended') {
    ctx.resume();
  }
  return ctx;
}

/**
 * @returns {boolean}
 */
export function isSoundEnabled() {
  const raw = localStorage.getItem(STORAGE_KEY);
  return raw === null ? true : raw === '1';
}

/**
 * @param {boolean} enabled
 */
export function setSoundEnabled(enabled) {
  localStorage.setItem(STORAGE_KEY, enabled ? '1' : '0');
}

/**
 * @returns {boolean} the new enabled state
 */
export function toggleSound() {
  const next = !isSoundEnabled();
  setSoundEnabled(next);
  return next;
}

/**
 * Plays a single short tone with a quick attack/decay envelope.
 * @param {AudioContext} audioCtx
 * @param {number} startTime
 * @param {number} freq
 * @param {number} duration
 * @param {{ type?: OscillatorType, gain?: number, sweepTo?: number | null }} [options]
 */
function playTone(audioCtx, startTime, freq, duration, options = {}) {
  const { type = 'sine', gain = 0.18, sweepTo = null } = options;

  const osc = audioCtx.createOscillator();
  const gainNode = audioCtx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, startTime);
  if (sweepTo !== null) {
    osc.frequency.exponentialRampToValueAtTime(sweepTo, startTime + duration);
  }

  gainNode.gain.setValueAtTime(0, startTime);
  gainNode.gain.linearRampToValueAtTime(gain, startTime + 0.008);
  gainNode.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

  osc.connect(gainNode);
  gainNode.connect(audioCtx.destination);
  osc.start(startTime);
  osc.stop(startTime + duration + 0.02);
}

/**
 * Short "pop" played when a number is placed on the cube.
 */
export function playPop() {
  if (!isSoundEnabled()) return;
  const audioCtx = getContext();
  playTone(audioCtx, audioCtx.currentTime, 620, 0.09, { type: 'sine', sweepTo: 260, gain: 0.16 });
}

/**
 * Short ascending chime played when the puzzle is solved.
 */
export function playVictory() {
  if (!isSoundEnabled()) return;
  const audioCtx = getContext();
  const now = audioCtx.currentTime;
  const notes = [523.25, 659.25, 783.99, 1046.5]; // C5, E5, G5, C6

  notes.forEach((freq, i) => {
    playTone(audioCtx, now + i * 0.11, freq, 0.24, { type: 'triangle', gain: 0.15 });
  });
}
