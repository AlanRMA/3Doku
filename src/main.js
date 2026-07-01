import './style.css';
import { getCell, setCell, getCellKeysWithValue } from './board/cube.js';
import { createPuzzleState, isCellFixed } from './board/puzzle-state.js';
import { generatePuzzle } from './generator/puzzle.js';
import { validateCube } from './validation/validator.js';
import { createScene } from './renderer/scene.js';
import { updateCubieScales } from './renderer/cubies.js';
import { createOrbitControls } from './controls/orbit.js';
import { setupPicking } from './controls/picking.js';
import { createPanel } from './ui/panel.js';
import { createTimer } from './ui/timer.js';
import { createVictoryOverlay } from './ui/victory.js';
import { buildDemoVictoryData, buildVictoryData, saveEntryName } from './ui/scoreboard.js';
import { verifyPuzzle } from './validation/verify.js';
import { createEventBus, EVENTS } from './utils/events.js';
import { applyTheme, getActiveTheme, initTheme, onThemeChange } from './config/theme.js';
import { getActiveDifficulty, getDifficultyById, setActiveDifficulty } from './config/difficulty.js';

/** @type {import('./board/puzzle-state.js').PuzzleState} */
let puzzleState = createPuzzleState({ cube: [], fixed: new Set(), solution: null });

/** @type {{ x: number, y: number, z: number, key: string } | null} */
let selectedCell = null;

/** @type {string | null} */
let hoveredKey = null;

/** @type {number | null} */
let highlightedNumber = null;

let activeDifficulty = getActiveDifficulty();

const bus = createEventBus();
const timer = createTimer();

initTheme();

const app = document.querySelector('#app');
app.innerHTML = `
  <div class="layout">
    <section class="game">
      <header class="game__header">
        <h1 class="game__title">3Doku Puzzle</h1>
        <span class="game__timer" data-timer>00:00</span>
      </header>
      <div class="viewport" id="viewport"></div>
    </section>
    <div class="sidebar" id="sidebar"></div>
  </div>
`;

const viewport = document.getElementById('viewport');
const sidebar = document.getElementById('sidebar');
const timerEl = document.querySelector('[data-timer]');

const sceneManager = createScene(viewport);
const orbit = createOrbitControls(sceneManager.camera, sceneManager.renderer.domElement);
sceneManager.renderer.domElement.style.cursor = 'grab';

function getHighlightKeys() {
  if (highlightedNumber === null) return new Set();
  return new Set(getCellKeysWithValue(puzzleState.cube, highlightedNumber));
}

function clearNumberHighlight() {
  highlightedNumber = null;
  panel.setActiveNumber(null);
}

function setNumberHighlight(value) {
  if (highlightedNumber === value) {
    clearNumberHighlight();
    return;
  }
  highlightedNumber = value;
  panel.setActiveNumber(value);
}

function updateClearState() {
  if (!selectedCell) {
    panel.setClearEnabled(false);
    return;
  }
  panel.setClearEnabled(!isCellFixed(puzzleState, selectedCell.x, selectedCell.y, selectedCell.z));
}

function refresh() {
  const validation = validateCube(puzzleState.cube);
  const conflictKeys = new Set(validation.conflictCells);
  const highlightKeys = getHighlightKeys();

  sceneManager.sync(
    puzzleState.cube,
    selectedCell?.key ?? null,
    conflictKeys,
    puzzleState.fixed,
    highlightKeys
  );
  bus.emit(EVENTS.VALIDATION_UPDATED, validation);
  updateClearState();
}

const victory = createVictoryOverlay(app, {
  onClose() {
    panel.setGenerating(true);
    setTimeout(() => {
      try {
        loadPuzzle();
      } finally {
        panel.setGenerating(false);
      }
    }, 0);
  },

  onSaveName(entryId, name) {
    saveEntryName(entryId, name);
  },
});

function handleVictory({ demo = false } = {}) {
  timer.stop();
  const data = demo
    ? buildDemoVictoryData()
    : buildVictoryData(timer.getElapsed());
  victory.show(data, { demo });
}

function loadPuzzle() {
  victory.hide();
  const puzzle = generatePuzzle({ minGivens: activeDifficulty.minGivens });
  puzzleState = createPuzzleState(puzzle);
  selectedCell = null;
  clearNumberHighlight();
  panel.setClearEnabled(false);
  timer.start();
  bus.emit(EVENTS.CUBE_CHANGED, puzzleState.cube);
  refresh();
}

function handleNumberPress(value) {
  if (selectedCell && !isCellFixed(puzzleState, selectedCell.x, selectedCell.y, selectedCell.z)) {
    clearNumberHighlight();
    puzzleState = {
      ...puzzleState,
      cube: setCell(puzzleState.cube, selectedCell.x, selectedCell.y, selectedCell.z, value),
    };
    bus.emit(EVENTS.CUBE_CHANGED, puzzleState.cube);
    refresh();
    return;
  }

  setNumberHighlight(value);
  refresh();
}

const panel = createPanel(sidebar, timerEl, {
  onNumberPress: handleNumberPress,

  onClearCell() {
    if (!selectedCell) return;
    if (isCellFixed(puzzleState, selectedCell.x, selectedCell.y, selectedCell.z)) return;

    puzzleState = {
      ...puzzleState,
      cube: setCell(puzzleState.cube, selectedCell.x, selectedCell.y, selectedCell.z, 0),
    };
    bus.emit(EVENTS.CUBE_CHANGED, puzzleState.cube);
    refresh();
  },

  onVerify() {
    const result = verifyPuzzle(puzzleState.cube, puzzleState.solution);
    panel.flashVerify(result.success);
    if (result.success) handleVictory();
  },

  onTestVictory() {
    handleVictory({ demo: true });
  },

  onNewPuzzle() {
    panel.setGenerating(true);
    setTimeout(() => {
      try {
        loadPuzzle();
      } catch (error) {
        console.error(error);
      } finally {
        panel.setGenerating(false);
      }
    }, 0);
  },

  onThemeChange(themeId) {
    applyTheme(themeId);
  },

  onDifficultyChange(difficultyId) {
    if (difficultyId === activeDifficulty.id) return;
    activeDifficulty = getDifficultyById(difficultyId) ?? activeDifficulty;
    setActiveDifficulty(activeDifficulty.id);
    panel.setDifficulty(activeDifficulty.id);
    panel.setGenerating(true);
    setTimeout(() => {
      try {
        loadPuzzle();
      } catch (error) {
        console.error(error);
      } finally {
        panel.setGenerating(false);
      }
    }, 0);
  },
});

panel.setTheme(getActiveTheme().id);
panel.setDifficulty(activeDifficulty.id);

onThemeChange(() => {
  sceneManager.applyTheme();
  refresh();
});

timer.onTick((display) => panel.setTimer(display));

const cleanupPicking = setupPicking({
  camera: sceneManager.camera,
  raycaster: sceneManager.raycaster,
  pointer: sceneManager.pointer,
  meshes: sceneManager.cubies.meshes,
  canvas: sceneManager.renderer.domElement,
  onPick(result) {
    clearNumberHighlight();
    selectedCell = result;
    bus.emit(EVENTS.CELL_SELECTED, result);
    updateClearState();
    refresh();
  },
  onDeselect() {
    selectedCell = null;
    updateClearState();
    refresh();
  },
  onHover(result) {
    hoveredKey = result?.key ?? null;
  },
});

function handleKeydown(event) {
  if (event.key >= '1' && event.key <= '9') {
    handleNumberPress(Number(event.key));
    event.preventDefault();
    return;
  }

  if (!selectedCell) return;
  if (isCellFixed(puzzleState, selectedCell.x, selectedCell.y, selectedCell.z)) return;

  if (event.key === 'Backspace' || event.key === 'Delete' || event.key === '0') {
    puzzleState = {
      ...puzzleState,
      cube: setCell(puzzleState.cube, selectedCell.x, selectedCell.y, selectedCell.z, 0),
    };
    bus.emit(EVENTS.CUBE_CHANGED, puzzleState.cube);
    refresh();
    event.preventDefault();
  }
}

window.addEventListener('keydown', handleKeydown);

window.addEventListener('resize', () => sceneManager.resize());

let animationId = 0;
function animate() {
  animationId = requestAnimationFrame(animate);
  orbit.update();
  updateCubieScales(sceneManager.cubies, hoveredKey, getHighlightKeys());
  sceneManager.render();
}
animate();

panel.setGenerating(true);
setTimeout(() => {
  try {
    loadPuzzle();
  } catch (error) {
    console.error(error);
  } finally {
    panel.setGenerating(false);
  }
}, 0);

if (import.meta.hot) {
  import.meta.hot.dispose(() => {
    cancelAnimationFrame(animationId);
    cleanupPicking();
    timer.stop();
    sceneManager.dispose();
    window.removeEventListener('keydown', handleKeydown);
  });
}