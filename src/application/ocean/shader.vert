/**
 * SPDX-FileCopyrightText: 2016 Jonathan Blaire <https://codepen.io/knoland>
 * SPDX-FileCopyrightText: Jan Bláha <https://github.com/swift502/Sketchbook>
 *
 * SPDX-License-Identifier: MIT
 *
 * Ocean shader for three.js
 * Original pen: https://codepen.io/knoland/pen/XKxAJb
 * Adapted for Sketchbook
 */

varying vec3 vWorldPosition;
varying vec2 vTexCoord;

void main() {
    vec4 worldPosition = modelMatrix * vec4(position, 1.0);
    vWorldPosition = worldPosition.xyz;

    vTexCoord = uv;

    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}