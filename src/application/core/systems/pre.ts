import { inject, injectable, named } from "inversify";
import { World } from "miniplex";

import type { ISystem } from "../../../domain/interfaces/system";
import type { Entity } from "../../../domain/entities";

@injectable()
export class PreSystem implements ISystem {
    constructor(
        @inject('Store')
        @named('store')
        private store: World<Entity>,
        @inject('Store')
        @named('event')
        private event: World<Entity>,
    ) { }

    init(): Promise<void> | void {/** Not Behavior */ }
    preload(): Promise<void> | void {/** Not Behavior */ }
    create(): Promise<void> | void {/** Not Behavior */ }
    update(time: number, delta: number): void {/** Not Behavior */ }
    dispose(): Promise<void> | void {/** Not Behavior */ }
}