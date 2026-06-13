import Stats from 'stats.js';
import { World } from 'miniplex';
import type { Query, With } from 'miniplex';
import { inject, injectable, named } from 'inversify';

import type { ISystem } from "../../domain/interfaces/system";
import type { Entity } from '../../domain/entities';

@injectable()
export class StatsUiSystem implements ISystem {
    private stats: Stats;
    private eventQuery: Query<With<Entity, "eventKind" | "eventPaylod">>;

    private container: HTMLDivElement;
    constructor(
        @inject('Store')
        @named('store')
        store: World<Entity>,
    ) {
        const stats = new Stats();
        for ( var i = 0; i < stats.dom.children.length; i ++ ) {

            stats.dom.children[i].style.display = 'inline-block';
        }

        const uiContainer = document.getElementById('ui-container')!;
        stats.dom.id = 'statsBox';
        stats.dom.style = 'display:none;';
        uiContainer.appendChild(stats.dom);

        this.eventQuery = store.with('eventKind', 'eventPaylod');
        this.container = stats.dom;
        this.stats = stats;
    }
    public init(): Promise<void> | void {
        /** Not Behavior */
    }
    public preload(): Promise<void> | void {
        /** Not Behavior */
    }
    public create(): Promise<void> | void {
        /** Not Behavior */
    }
    public update(time: number, delta: number): void {
        for (const event of this.eventQuery) {
            console.log('event',event)
            if (event.eventKind === 'stats-ui-visible') {
                this.setFPSVisible(event.eventPaylod);
            }
        }

        this.stats.end();
        this.stats.begin();
    }
    public dispose(): Promise<void> | void {
        /** Not Behavior */
    }
    private setFPSVisible(value: boolean): void {
        this.container.style.display = value ? 'block' : 'none';
        // document.getElementById('dat-gui-container').style.top = value ? '48px' : '0px';
    }

}