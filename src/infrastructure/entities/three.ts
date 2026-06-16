import type { HemisphereLight, Material, Mesh, ShaderMaterial, Vector3 } from "three";
import type { CSM } from 'three-csm';

export interface ThreeEntity {
    threeMesh?: Mesh;
    threeMaterial?: Material;
    threeShaderMaterial?: ShaderMaterial;
    threeCsm?: CSM;

    threePosition?: Vector3;

    sphericalAngle?: { theta: number, phi: number };

    threeHemisphereLight?: HemisphereLight;

    isOcean?: true;

    isSky?: true;
};
