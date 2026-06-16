/*
 * SPDX-FileCopyrightText: Simon Wallner
 * SPDX-FileCopyrightText: Martin Upitis
 * SPDX-FileCopyrightText: zz85
 * SPDX-FileCopyrightText: Danila Loginov
 *
 * SPDX-License-Identifier: MIT
 */
import { Vector3 } from "three";

export const uniforms = {
    luminance: { value: 1 },
    turbidity: { value: 2 },
    rayleigh: { value: 1 },
    mieCoefficient: { value: 0.005 },
    mieDirectionalG: { value: 0.8 },
    sunPosition: { value: new Vector3() },
    cameraPos: { value: new Vector3() }
};
