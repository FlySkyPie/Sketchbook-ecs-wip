import type { Vector3 } from "three";
import type { CSM } from "three-csm";

/**
 * @deprecated This is a OOP middleware, used to keep Backward Compatibility with legacy implementation by
 * exposed some member, should be remove after the implementation had migrated to ECS.
 */
export interface SkyProvider {
    readonly sunPosition: Vector3;
    readonly csm: CSM;
};
