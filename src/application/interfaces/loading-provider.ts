import type { GLTF, } from 'three/examples/jsm/loaders/GLTFLoader';

/**
 * @deprecated This is a OOP middleware, used to keep Backward Compatibility with legacy implementation by
 * exposed some methods, should be remove after the implementation had migrated to ECS.
 */
export interface ILoadingProvider {
    loadGLTF(path: string, onLoadingFinished: (gltf: GLTF) => void): void
}
