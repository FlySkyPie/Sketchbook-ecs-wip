import type { Query, With } from 'miniplex';
import { inject, injectable, named } from "inversify";
import { World } from "miniplex";

import type { ISystem } from "../../../domain/interfaces/system";
import type { Entity } from "../../../domain/entities";

@injectable()
export class PostSystem implements ISystem {
    private eventQuery: Query<With<Entity, "eventKind" | "eventPaylod">>;
    constructor(
        @inject('Store')
        @named('store')
        private store: World<Entity>,
    ) {
        this.eventQuery = store.with('eventKind', 'eventPaylod');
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
        // Debug
        // for (const entity of this.store) {
        //     console.log("OHO", entity);
        // }

        for (const event of this.eventQuery) {
            this.store.remove(event);
        }
    }
    dispose(): Promise<void> | void {
        /** Not Behavior */
    }
}