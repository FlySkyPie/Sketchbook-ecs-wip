import { inject, injectable, named } from 'inversify';
import { World as Store } from 'miniplex';

import type { ISystem } from "../../domain/interfaces/system";
import { World } from "../../ts/world/World";
import { Entity } from '../../domain/entities';


/**
 * @deprecated The adapter between legacy implementation and ECS architecture.
 */
@injectable()
export class LegacyWorldSystem implements ISystem {
    private world: World;
    constructor(
        @inject('Store')
        @named('event')
        event: Store<Entity>,
    ) {
        this.world = new World(event, 'assets/world.glb');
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