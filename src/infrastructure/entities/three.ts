import type { Material, Mesh, Vector3 } from "three";
import type { CSM } from 'three-csm';

export interface ThreeEntity {
    threeMesh?: Mesh;
    threeMaterial?: Material;
    threeCsm?: CSM;

    threePosition?: Vector3;

    sphericalAngle?: { theta: number, phi: number };
};
