import type { Query, With } from 'miniplex';
import $ from 'jquery';
import { inject, injectable, named } from 'inversify';
import { World } from 'miniplex';

import type { ISystem } from "../../domain/interfaces/system";
import type { Entity } from '../../domain/entities';

@injectable()
export class LoadingScreenSystem implements ISystem {
    private eventQuery: Query<With<Entity, "eventKind" | "eventPaylod">>;
    constructor(
        @inject('Store')
        @named('store')
        store: World<Entity>,
    ) {
        // Fonts
        $('head').append('<link href="https://fonts.googleapis.com/css2?family=Alfa+Slab+One&display=swap" rel="stylesheet">');
        $('head').append('<link href="https://fonts.googleapis.com/css2?family=Solway:wght@400;500;700&display=swap" rel="stylesheet">');
        $('head').append('<link href="https://fonts.googleapis.com/css2?family=Cutive+Mono&display=swap" rel="stylesheet">');

        // Loader
        $(`	<div id="loading-screen">
				<div id="loading-screen-background"></div>
				<h1 id="main-title" class="sb-font">Sketchbook 0.4</h1>
				<div class="cubeWrap">
					<div class="cube">
						<div class="faces1"></div>
						<div class="faces2"></div>     
					</div> 
				</div> 
				<div id="loading-text">Loading...</div>
			</div>
		`).appendTo('body');

        this.eventQuery = store.with('eventKind', 'eventPaylod');
    }

    public init(): Promise<void> | void {/** Not Behavior */ }
    public preload(): Promise<void> | void {/** Not Behavior */ }
    public create(): Promise<void> | void {/** Not Behavior */ }

    public update(time: number, delta: number): void {
        for (const event of this.eventQuery) {
            if (event.eventKind === 'loading-screen-visible') {
                this.setLoadingScreenVisible(event.eventPaylod);
            }
        }
    }

    public dispose(): Promise<void> | void {/** Not Behavior */ }

    private setLoadingScreenVisible(value: boolean): void {
        document.getElementById('loading-screen')!.style.display = value ? 'flex' : 'none';
    }
}