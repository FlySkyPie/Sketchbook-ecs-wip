import type { Query, With } from 'miniplex';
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
    private eventQuery: Query<With<Entity, "eventKind" | "eventPaylod">>;
    constructor(
        @inject('Store')
        @named('event')
        event: Store<Entity>,
        @inject('Store')
        @named('store')
        store: Store<Entity>,
    ) {
        this.world = new World(event, 'assets/world.glb');
        this.eventQuery = store.with('eventKind', 'eventPaylod');
    }

    init(): Promise<void> | void {/** Not Behavior */ }
    preload(): Promise<void> | void {/** Not Behavior */ }
    create(): Promise<void> | void {/** Not Behavior */ }

    update(time: number, delta: number): void {
        this.world.render(this.world);

        for (const event of this.eventQuery) {
            if (event.eventKind === 'update-time-scale') {
                this.world.updateTimeScale(event.eventPaylod);
            }
            if (event.eventKind === 'update-sun-elevation') {
                this.world.updateSunElevation(event.eventPaylod);
            }
            if (event.eventKind === 'update-sun-rotation') {
                this.world.updateSunRotation(event.eventPaylod);
            }
            if (event.eventKind === 'update-shadows') {
                this.world.updateShadows(event.eventPaylod);
            }
            if (event.eventKind === 'update-pointer-lock') {
                this.world.updatePointerLock(event.eventPaylod);
            }
            if (event.eventKind === 'update-mouse-sensitivity') {
                this.world.updateMouseSensitivity(event.eventPaylod);
            }
            if (event.eventKind === 'update-debug-physics') {
                this.world.updateDebugPhysics(event.eventPaylod);
            }
        }
    }

    dispose(): Promise<void> | void {/** Not Behavior */ }

}