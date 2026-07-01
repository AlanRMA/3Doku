import * as THREE from 'three';
import { COLORS } from '../config/colors.js';
import { hexToThree } from '../config/theme.js';

/**
 * Sets up ambient and directional lighting with soft shadows. The fill light
 * is tinted with the active theme's accent color so the cube reads as part
 * of the same palette as the surrounding UI instead of a neutral-lit prop.
 * @param {THREE.Scene} scene
 * @param {import('../config/themes.js').ThemePalette} theme
 * @returns {{ ambient: THREE.AmbientLight, directional: THREE.DirectionalLight, fill: THREE.DirectionalLight }}
 */
export function setupLighting(scene, theme) {
  const ambient = new THREE.AmbientLight(COLORS.ambientLight, 0.45);
  scene.add(ambient);

  const directional = new THREE.DirectionalLight(COLORS.directionalLight, 1.1);
  directional.position.set(6, 10, 8);
  directional.castShadow = true;

  directional.shadow.mapSize.set(2048, 2048);
  directional.shadow.camera.near = 0.5;
  directional.shadow.camera.far = 40;
  directional.shadow.camera.left = -8;
  directional.shadow.camera.right = 8;
  directional.shadow.camera.top = 8;
  directional.shadow.camera.bottom = -8;
  directional.shadow.bias = -0.001;
  directional.shadow.radius = 4;

  scene.add(directional);

  const fill = new THREE.DirectionalLight(hexToThree(theme.uiAccent), 0.35);
  fill.position.set(-5, 2, -6);
  scene.add(fill);

  return { ambient, directional, fill };
}

/**
 * Re-tints the fill light to match a newly applied theme.
 * @param {{ fill: THREE.DirectionalLight }} lights
 * @param {import('../config/themes.js').ThemePalette} theme
 */
export function applyLightingTheme(lights, theme) {
  lights.fill.color.setHex(hexToThree(theme.uiAccent));
}