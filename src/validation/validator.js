import { EMPTY, MAX_VALUE, MIN_VALUE } from '../config/constants.js';
import { cellKey } from '../board/cube.js';
import { getAllPlaneDescriptors, getPlaneValues } from '../board/planes.js';

/**
 * @typedef {Object} PlaneValidationResult
 * @property {string} id
 * @property {boolean} isValid
 * @property {string[]} issues
 * @property {string[]} conflictCellKeys
 */

/**
 * @typedef {Object} ValidationResult
 * @property {boolean} isValid
 * @property {string[]} validPlanes
 * @property {PlaneValidationResult[]} invalidPlanes
 * @property {string[]} conflictCells
 * @property {number} conflictCount
 */

/**
 * Validates a single 3×3 plane.
 * Empty cells are allowed; filled cells must be 1–9 with no duplicates.
 * @param {number[]} values — 9 cell values
 * @param {string} planeId
 * @param {{ x: number, y: number, z: number }[]} cells
 * @returns {PlaneValidationResult}
 */
export function validatePlane(values, planeId, cells) {
  const issues = [];
  const conflictCellKeys = [];
  const seen = new Map();

  values.forEach((value, i) => {
    if (value === EMPTY) return;

    const coord = cells[i];
    const key = cellKey(coord.x, coord.y, coord.z);

    if (value < MIN_VALUE || value > MAX_VALUE) {
      issues.push(`Valor inválido ${value} na célula (${coord.x},${coord.y},${coord.z})`);
      conflictCellKeys.push(key);
      return;
    }

    if (seen.has(value)) {
      issues.push(`Número ${value} repetido no plano`);
      conflictCellKeys.push(key);
      conflictCellKeys.push(seen.get(value));
    } else {
      seen.set(value, key);
    }
  });

  return {
    id: planeId,
    isValid: issues.length === 0,
    issues,
    conflictCellKeys: [...new Set(conflictCellKeys)],
  };
}

/**
 * Validates all nine planes of the cube.
 * @param {number[][][]} cube
 * @returns {ValidationResult}
 */
export function validateCube(cube) {
  const planes = getAllPlaneDescriptors();
  const validPlanes = [];
  const invalidPlanes = [];
  const allConflictCells = new Set();

  for (const plane of planes) {
    const values = getPlaneValues(cube, plane);
    const result = validatePlane(values, plane.id, plane.cells);

    if (result.isValid) {
      validPlanes.push(plane.id);
    } else {
      invalidPlanes.push(result);
      result.conflictCellKeys.forEach((key) => allConflictCells.add(key));
    }
  }

  const conflictCells = [...allConflictCells];

  return {
    isValid: invalidPlanes.length === 0,
    validPlanes,
    invalidPlanes,
    conflictCells,
    conflictCount: conflictCells.length,
  };
}