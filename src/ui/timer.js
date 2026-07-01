/**
 * Formats seconds as MM:SS.
 * @param {number} totalSeconds
 * @returns {string}
 */
export function formatTime(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

/**
 * Creates a puzzle timer that ticks every second.
 * @returns {{ start: () => void, stop: () => void, reset: () => void, getElapsed: () => number, onTick: (handler: (display: string) => void) => void }}
 */
export function createTimer() {
  let elapsed = 0;
  let intervalId = null;
  /** @type {((display: string) => void) | null} */
  let tickHandler = null;

  function emit() {
    tickHandler?.(formatTime(elapsed));
  }

  function stop() {
    if (intervalId !== null) {
      clearInterval(intervalId);
      intervalId = null;
    }
  }

  function start() {
    stop();
    elapsed = 0;
    emit();
    intervalId = setInterval(() => {
      elapsed++;
      emit();
    }, 1000);
  }

  function reset() {
    stop();
    elapsed = 0;
    emit();
  }

  return {
    start,
    stop,
    reset,
    getElapsed: () => elapsed,
    onTick(handler) {
      tickHandler = handler;
    },
  };
}