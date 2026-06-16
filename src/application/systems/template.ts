import { World as Store } from 'miniplex';
import { inject, injectable, named } from 'inversify';

import type { ISystem } from "../../domain/interfaces/system";
import type { EventEntity } from '../../domain/events';

import type { Entity } from "../../infrastructure/entities";

/**
 * A system template.
 * @deprecated DO NOT use this, it's template.
 */
@injectable()
export class TemplateSystem implements ISystem {
    constructor(
        @inject('Store')
        @named('event')
        event: Store<EventEntity>,
        @inject('Store')
        @named('store')
        store: Store<Entity>,
    ) {

    }
    public init(): Promise<void> | void {/** Not Behavior */ }
    public preload(): Promise<void> | void {/** Not Behavior */ }
    public create(): Promise<void> | void {/** Not Behavior */ }
    public update(time: number, delta: number): void { }
    public dispose(): Promise<void> | void {/** Not Behavior */ }
}
