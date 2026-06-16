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

import { Vector2, Vector3 } from "three";

export const uniforms = {
    iGlobalTime: {
        type: 'f',
        value: 0.1
    },
    iResolution: {
        type: 'v2',
        value: new Vector2()
    },
    cameraPos: { value: new Vector3() },
    lightDir: { value: new Vector3() }
};
