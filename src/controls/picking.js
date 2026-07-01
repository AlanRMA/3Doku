import * as THREE from 'three';

/**
 * @typedef {Object} PickResult
 * @property {number} x
 * @property {number} y
 * @property {number} z
 * @property {string} key
 */

/**
 * Sets up click-to-pick and hover interaction on cubie meshes.
 * @param {Object} params
 * @param {THREE.PerspectiveCamera} params.camera
 * @param {THREE.Raycaster} params.raycaster
 * @param {THREE.Vector2} params.pointer
 * @param {Map<string, THREE.Mesh>} params.meshes
 * @param {HTMLElement} params.canvas
 * @param {(result: PickResult) => void} params.onPick
 * @param {() => void} params.onDeselect
 * @param {(result: PickResult | null) => void} params.onHover
 * @returns {() => void} cleanup function
 */
export function setupPicking({
  camera,
  raycaster,
  pointer,
  meshes,
  canvas,
  onPick,
  onDeselect,
  onHover,
}) {
  const DRAG_THRESHOLD = 6;
  /** @type {{ x: number, y: number } | null} */
  let pointerDownPos = null;
  function getPointerNDC(event) {
    const rect = canvas.getBoundingClientRect();
    pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
  }

  function raycast(event) {
    getPointerNDC(event);
    raycaster.setFromCamera(pointer, camera);

    const meshList = [...meshes.values()];
    const hits = raycaster.intersectObjects(meshList, false);

    if (hits.length === 0) return null;

    const { x, y, z, key } = hits[0].object.userData;
    return { x, y, z, key };
  }

  function handlePointerDown(event) {
    if (event.button !== 0) return;
    pointerDownPos = { x: event.clientX, y: event.clientY };
  }

  function handlePointerUp(event) {
    if (event.button !== 0 || !pointerDownPos) return;

    const dx = event.clientX - pointerDownPos.x;
    const dy = event.clientY - pointerDownPos.y;
    pointerDownPos = null;

    if (Math.hypot(dx, dy) > DRAG_THRESHOLD) return;

    const hit = raycast(event);
    if (hit) {
      onPick(hit);
    } else {
      onDeselect();
    }
  }

  function handlePointerMove(event) {
    if (event.buttons !== 0) return;

    const hit = raycast(event);
    onHover(hit);
    canvas.style.cursor = hit ? 'pointer' : 'grab';
  }

  function handlePointerLeave() {
    onHover(null);
    canvas.style.cursor = 'grab';
  }

  canvas.addEventListener('pointerdown', handlePointerDown);
  canvas.addEventListener('pointerup', handlePointerUp);
  canvas.addEventListener('pointermove', handlePointerMove);
  canvas.addEventListener('pointerleave', handlePointerLeave);

  return () => {
    canvas.removeEventListener('pointerdown', handlePointerDown);
    canvas.removeEventListener('pointerup', handlePointerUp);
    canvas.removeEventListener('pointermove', handlePointerMove);
    canvas.removeEventListener('pointerleave', handlePointerLeave);
  };
}