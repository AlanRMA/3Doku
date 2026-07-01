/**
 * Minimal pub/sub event bus for decoupling modules.
 */
export function createEventBus() {
  /** @type {Map<string, Set<Function>>} */
  const listeners = new Map();

  return {
    /**
     * @param {string} event
     * @param {Function} handler
     */
    on(event, handler) {
      if (!listeners.has(event)) {
        listeners.set(event, new Set());
      }
      listeners.get(event).add(handler);
      return () => listeners.get(event)?.delete(handler);
    },

    /**
     * @param {string} event
     * @param {unknown} [data]
     */
    emit(event, data) {
      listeners.get(event)?.forEach((handler) => handler(data));
    },
  };
}

/** Application-wide event names. */
export const EVENTS = {
  CUBE_CHANGED: 'cube:changed',
  CELL_SELECTED: 'cell:selected',
  VALIDATION_UPDATED: 'validation:updated',
};