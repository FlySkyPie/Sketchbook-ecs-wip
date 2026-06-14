import type { Scene } from 'three';

export interface ISceneProvider {
    readonly graphicsWorld: Scene;
}
