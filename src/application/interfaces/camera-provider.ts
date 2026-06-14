import type { PerspectiveCamera } from 'three';

export interface ICameraProvider {
    readonly camera: PerspectiveCamera;
}
