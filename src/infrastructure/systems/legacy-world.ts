import { injectable } from 'inversify';

import type { ISystem } from "../../domain/interfaces/system";
import { World } from "../../ts/world/World";


/**
 * @deprecated The adapter between legacy implementation and ECS architecture.
 */
@injectable()
export class LegacyWorldSystem implements ISystem {
    private world: World;
    constructor() {
        this.world = new World('assets/world.glb');
    }

    init(): Promise<void> | void {
        /** Not Behavior */
    }
    preload(): Promise<void> | void {
        /** Not Behavior */
    }
    create(): Promise<void> | void {
        /** Not Behavior */
    }
    update(time: number, delta: number): void {
        this.world.render(this.world);
    }
    dispose(): Promise<void> | void {
        /** Not Behavior */
    }

}