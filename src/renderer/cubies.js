import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { getActiveTheme, getBodyColors, getNumberColors } from '../config/theme.js';
import {
  CUBE_SIZE,
  CUBIE_SIZE,
  CUBIE_SPACING,
  CUBIE_CORNER_RADIUS,
  CUBIE_SEGMENTS,
  CUBIE_HOVER_SCALE,
  CUBIE_HIGHLIGHT_SCALE,
  CUBIE_SCALE_LERP,
  EMPTY,
} from '../config/constants.js';
import { cellKey } from '../board/cube.js';

/**
 * @typedef {Object} NumberTexture
 * @property {HTMLCanvasElement} canvas
 * @property {CanvasRenderingContext2D} ctx
 * @property {THREE.CanvasTexture} texture
 */

/**
 * @typedef {Object} CubieObjects
 * @property {THREE.Group} group
 * @property {Map<string, THREE.Mesh>} meshes
 * @property {Map<string, THREE.Group>} groups
 */

/**
 * Converts grid indices to world position (cube centered at origin).
 * @param {number} x
 * @param {number} y
 * @param {number} z
 * @returns {THREE.Vector3}
 */
export function gridToWorld(x, y, z) {
  const offset = (CUBE_SIZE - 1) / 2;
  return new THREE.Vector3(
    (x - offset) * CUBIE_SPACING,
    (y - offset) * CUBIE_SPACING,
    (z - offset) * CUBIE_SPACING
  );
}

/**
 * Creates a canvas texture used to paint numbers on cubie surfaces.
 * @returns {NumberTexture}
 */
function createNumberTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  const texture = new THREE.CanvasTexture(canvas);
  texture.anisotropy = 4;
  return { canvas, ctx, texture };
}

/**
 * Draws a rounded-rect border inset from the canvas edges, echoing the
 * card/panel styling used across the rest of the UI so cubie faces read as
 * part of the same design language instead of bare plastic tiles.
 * @param {CanvasRenderingContext2D} ctx
 * @param {number} size
 * @param {string} borderColor
 */
function drawFaceBorder(ctx, size, borderColor) {
  const inset = size * 0.05;
  const radius = size * 0.14;
  const w = size - inset * 2;
  const h = size - inset * 2;

  ctx.save();
  ctx.strokeStyle = borderColor;
  ctx.lineWidth = size * 0.02;
  ctx.globalAlpha = 0.55;
  ctx.beginPath();
  ctx.roundRect(inset, inset, w, h, radius);
  ctx.stroke();
  ctx.restore();
}

/**
 * Redraws the cubie face texture with body color and number.
 * @param {NumberTexture} numberTexture
 * @param {number} value
 * @param {string} bodyColor
 * @param {string} numberColor
 * @param {string} borderColor
 */
function drawCubieTexture(numberTexture, value, bodyColor, numberColor, borderColor) {
  const { canvas, ctx, texture } = numberTexture;

  ctx.fillStyle = bodyColor;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  drawFaceBorder(ctx, canvas.width, borderColor ?? numberColor);

  if (value !== EMPTY) {
    ctx.font = 'bold 168px "DM Sans", system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = numberColor;
    ctx.fillText(String(value), canvas.width / 2, canvas.height / 2 + 6);
  }

  texture.needsUpdate = true;
}

/**
 * Creates a fully opaque cubie material with baked face texture. Tuned for a
 * soft, matte finish (low metalness, high roughness) so the blocks read as
 * flat painted tiles that match the app's UI, rather than glossy plastic toys.
 * The base color stays pure white — the texture already bakes in the full
 * body + number colors, and a tinted base would multiply against it,
 * darkening (and desaturating) everything drawn on the canvas.
 * @param {THREE.CanvasTexture} faceMap
 * @returns {THREE.MeshStandardMaterial}
 */
function createCubieMaterial(faceMap) {
  const { dark } = getActiveTheme();
  return new THREE.MeshStandardMaterial({
    color: 0xffffff,
    map: faceMap,
    roughness: dark ? 0.82 : 0.72,
    metalness: 0,
    transparent: false,
    opacity: 1,
  });
}

/**
 * Creates all 27 opaque rounded cubies with numbers on their surfaces.
 * @returns {CubieObjects}
 */
export function createCubies() {
  const group = new THREE.Group();
  const meshes = new Map();
  const groups = new Map();

  const geometry = new RoundedBoxGeometry(
    CUBIE_SIZE,
    CUBIE_SIZE,
    CUBIE_SIZE,
    CUBIE_SEGMENTS,
    CUBIE_CORNER_RADIUS
  );

  for (let x = 0; x < CUBE_SIZE; x++) {
    for (let y = 0; y < CUBE_SIZE; y++) {
      for (let z = 0; z < CUBE_SIZE; z++) {
        const key = cellKey(x, y, z);
        const cubieGroup = new THREE.Group();
        cubieGroup.position.copy(gridToWorld(x, y, z));

        const numberTexture = createNumberTexture();
        const initialBody = getBodyColors();
        const initialNumber = getNumberColors();
        const initialBorder = getActiveTheme().uiBorder;
        drawCubieTexture(
          numberTexture,
          EMPTY,
          initialBody.default,
          initialNumber.default,
          initialBorder
        );

        const mesh = new THREE.Mesh(geometry, createCubieMaterial(numberTexture.texture));
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        mesh.userData = { x, y, z, key, numberTexture };

        cubieGroup.add(mesh);
        group.add(cubieGroup);
        meshes.set(key, mesh);
        groups.set(key, cubieGroup);
      }
    }
  }

  return { group, meshes, groups };
}

/**
 * Smoothly animates cubie scale for hover and number highlight.
 * @param {CubieObjects} cubies
 * @param {string|null} hoveredKey
 * @param {Set<string>} highlightKeys
 */
export function updateCubieScales(cubies, hoveredKey, highlightKeys) {
  for (const [key, cubieGroup] of cubies.groups) {
    let target = 1;
    if (key === hoveredKey) {
      target = CUBIE_HOVER_SCALE;
    } else if (highlightKeys.has(key)) {
      target = CUBIE_HIGHLIGHT_SCALE;
    }

    const current = cubieGroup.scale.x;
    const next = THREE.MathUtils.lerp(current, target, CUBIE_SCALE_LERP);

    if (Math.abs(next - target) < 0.001) {
      cubieGroup.scale.setScalar(target);
    } else {
      cubieGroup.scale.setScalar(next);
    }
  }
}

/**
 * Updates cubie colors and surface numbers from cube state.
 * @param {number[][][]} cube
 * @param {CubieObjects} cubies
 * @param {string|null} selectedKey
 * @param {Set<string>} conflictKeys
 * @param {Set<string>} fixedKeys
 * @param {Set<string>} highlightKeys
 */
export function updateCubies(cube, cubies, selectedKey, conflictKeys, fixedKeys, highlightKeys) {
  const borderColor = getActiveTheme().uiBorder;

  for (let x = 0; x < CUBE_SIZE; x++) {
    for (let y = 0; y < CUBE_SIZE; y++) {
      for (let z = 0; z < CUBE_SIZE; z++) {
        const key = cellKey(x, y, z);
        const value = cube[x][y][z];
        const mesh = cubies.meshes.get(key);
        const { numberTexture } = mesh.userData;

        const isConflict = conflictKeys.has(key);
        const isFixed = fixedKeys.has(key);
        const isHighlighted = highlightKeys.has(key);

        const bodyColors = getBodyColors();
        const numberColors = getNumberColors();

        let bodyColor = bodyColors.default;
        let numberColor = numberColors.default;

        if (isConflict) {
          bodyColor = bodyColors.conflict;
          numberColor = numberColors.conflict;
        } else if (isHighlighted) {
          bodyColor = bodyColors.highlight;
          numberColor = numberColors.highlight;
        } else if (isFixed) {
          bodyColor = bodyColors.fixed;
          numberColor = numberColors.fixed;
        }

        drawCubieTexture(numberTexture, value, bodyColor, numberColor, borderColor);
      }
    }
  }
}