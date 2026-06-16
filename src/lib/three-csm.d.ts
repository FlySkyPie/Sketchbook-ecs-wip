declare module 'three-csm' {
    import * as THREE from 'three';

    export class FrustumVertex {
        x: number;
        y: number;
        z: number;
        constructor(x?: number, y?: number, z?: number);
        fromLerp(v1: FrustumVertex, v2: FrustumVertex, amount: number): this;
    }

    export interface FrustumVertices {
        near: FrustumVertex[];
        far: FrustumVertex[];
    }

    export interface FrustumData {
        fov?: number;
        near?: number;
        far?: number;
        aspect?: number;
    }

    export class Frustum {
        fov: number;
        near: number;
        far: number;
        aspect: number;
        vertices: FrustumVertices;
        nearPlaneY: number;
        nearPlaneX: number;
        farPlaneY: number;
        farPlaneX: number;

        constructor(data?: FrustumData);
        getViewSpaceVertices(): FrustumVertices;
        split(breaks: number[] | number): Frustum[];
        toSpace(cameraMatrix: THREE.Matrix4): Frustum;
    }

    export interface Vector3Like {
        x: number;
        y: number;
        z: number;
    }

    export class FrustumBoundingBox {
        min: Vector3Like;
        max: Vector3Like;
        size: Vector3Like;
        center: Vector3Like;

        constructor();
        fromFrustum(frustum: Frustum): this;
        getSize(): Vector3Like;
        getCenter(margin: number): Vector3Like;
    }

    export type CSMSplitMode = 'uniform' | 'logarithmic' | 'practical' | 'custom';

    export interface CSMData {
        camera: THREE.Camera & { fov?: number; near?: number; far?: number; aspect?: number };
        parent: THREE.Object3D;
        fov?: number;
        far?: number;
        aspect?: number;
        cascades?: number;
        mode?: CSMSplitMode;
        shadowMapSize?: number;
        shadowBias?: number;
        lightDirection?: THREE.Vector3;
        lightIntensity?: number;
        lightNear?: number;
        lightFar?: number;
        lightMargin?: number;
        customSplitsCallback?: (amount: number, near: number, far: number) => number[];
    }

    export class CSM {
        camera: THREE.Camera;
        parent: THREE.Object3D;
        fov: number;
        near: number;
        far: number;
        aspect: number;
        cascades: number;
        mode: CSMSplitMode;
        shadowMapSize: number;
        shadowBias: number;
        lightDirection: THREE.Vector3;
        lightIntensity: number;
        lightNear: number;
        lightFar: number;
        lightMargin: number;
        customSplitsCallback?: (amount: number, near: number, far: number) => number[];

        lights: THREE.DirectionalLight[];
        materials: THREE.WebGLProgramParametersWithUniforms[];
        breaks: number[];
        mainFrustum: Frustum;
        frustums: Frustum[];

        constructor(data?: CSMData);
        createLights(): void;
        initCascades(): void;
        getBreaks(): void;
        update(cameraMatrix: THREE.Matrix4): void;
        injectInclude(): void;
        setupMaterial(material: THREE.Material): void;
        updateUniforms(): void;
        getExtendedBreaks(): THREE.Vector2[];
        setAspect(aspect: number): void;
        updateFrustums(): void;
        helper(cameraMatrix: THREE.Matrix4): THREE.Object3D;
        remove(): void;
    }

    export default CSM;

}
