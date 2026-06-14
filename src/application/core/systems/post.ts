import type { Query, With } from 'miniplex';
import { inject, injectable, named } from "inversify";
import { World as Store} from "miniplex";

import type { ISystem } from "../../../domain/interfaces/system";
import type { Entity } from "../../../domain/entities";

@injectable()
export class PostSystem implements ISystem {
    private eventQuery: Query<With<Entity, "eventKind" | "eventPaylod">>;
    constructor(
        @inject('Store')
        @named('store')
        private store: Store<Entity>,
        @inject('Store')
        @named('event')
        private event: Store<Entity>,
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
        // Clean events in this tick
        for (const event of this.eventQuery) {
            this.store.remove(event);
        }

        // Move event from queue to store, avaliable in next tick
        for (const event of this.event) {
            this.store.add(event);
            this.event.remove(event);
        }
    }
    dispose(): Promise<void> | void {
        /** Not Behavior */
    }
}