import type { Query, With } from 'miniplex';
import $ from 'jquery';
import { inject, injectable, named } from 'inversify';
import { World } from 'miniplex';
import Swal from 'sweetalert2';

import type { ISystem } from "../../domain/interfaces/system";
import type { Entity, EventEntity } from '../../domain/entities';
import type { ControlItem } from '../../domain/interfaces/control-item';

@injectable()
export class HudSystem implements ISystem {
    private eventQuery: Query<With<Entity, "eventKind" | "eventPaylod">>;
    constructor(
        @inject('Store')
        @named('store')
        store: World<Entity>,
        @inject('Store')
        @named('event')
        private event: World<EventEntity>,
    ) {
        // UI
        $(`	<div id="ui-container" style="display: none;">
				<div class="github-corner">
					<a href="https://github.com/swift502/Sketchbook" target="_blank" title="Fork me on GitHub">
						<svg viewbox="0 0 100 100" fill="currentColor">
							<title>Fork me on GitHub</title>
							<path d="M0 0v100h100V0H0zm60 70.2h.2c1 2.7.3 4.7 0 5.2 1.4 1.4 2 3 2 5.2 0 7.4-4.4 9-8.7 9.5.7.7 1.3 2
							1.3 3.7V99c0 .5 1.4 1 1.4 1H44s1.2-.5 1.2-1v-3.8c-3.5 1.4-5.2-.8-5.2-.8-1.5-2-3-2-3-2-2-.5-.2-1-.2-1
							2-.7 3.5.8 3.5.8 2 1.7 4 1 5 .3.2-1.2.7-2 1.2-2.4-4.3-.4-8.8-2-8.8-9.4 0-2 .7-4 2-5.2-.2-.5-1-2.5.2-5
							0 0 1.5-.6 5.2 1.8 1.5-.4 3.2-.6 4.8-.6 1.6 0 3.3.2 4.8.7 2.8-2 4.4-2 5-2z"></path>
						</svg>
					</a>
				</div>
				<div class="left-panel">
					<div id="controls" class="panel-segment flex-bottom"></div>
				</div>
			</div>
		`).appendTo('body');

        this.eventQuery = store.with('eventKind', 'eventPaylod');
    }

    public init(): Promise<void> | void {/** Not Behavior */ }
    public preload(): Promise<void> | void {/** Not Behavior */ }
    public create(): Promise<void> | void {/** Not Behavior */ }

    public update(time: number, delta: number): void {
        for (const event of this.eventQuery) {
            if (event.eventKind === 'hud-visible') {
                this.setUserInterfaceVisible(event.eventPaylod);
            }
            if (event.eventKind === 'update-control-hud') {
                this.updateControls(event.eventPaylod);
            }
            if (event.eventKind === 'display-alert') {
                this.displayAlert(event.eventPaylod);
            }
        }
    }

    public dispose(): Promise<void> | void {/** Not Behavior */ }

    private setUserInterfaceVisible(value: boolean): void {
        document.getElementById('ui-container')!.style.display = value ? 'block' : 'none';
    }

    private updateControls(controls: ControlItem[]): void {
        let html = '';
        html += '<h2 class="controls-title">Controls:</h2>';

        controls.forEach((row) => {
            html += '<div class="ctrl-row">';
            row.keys.forEach((key) => {
                if (key === '+' || key === 'and' || key === 'or' || key === '&') html += '&nbsp;' + key + '&nbsp;';
                else html += '<span class="ctrl-key">' + key + '</span>';
            });

            html += '<span class="ctrl-desc">' + row.desc + '</span></div>';
        });

        document.getElementById('controls')!.innerHTML = html;
    }

    private displayAlert(type: 'webgl-warning' | 'welcome' | 'hello-world') {
        switch (type) {
            case 'webgl-warning':
                Swal.fire({
                    icon: 'warning',
                    title: 'WebGL compatibility',
                    text: 'This browser doesn\'t seem to have the required WebGL capabilities. The application may not work correctly.',
                    footer: '<a href="https://get.webgl.org/" target="_blank">Click here for more information</a>',
                    showConfirmButton: false,
                    buttonsStyling: false
                });
                break;
            case 'welcome':
                Swal.fire({
                    title: 'Welcome to Sketchbook!',
                    text: 'Feel free to explore the world and interact with available vehicles. There are also various scenarios ready to launch from the right panel.',
                    footer: '<a href="https://github.com/swift502/Sketchbook" target="_blank">GitHub page</a><a href="https://discord.gg/fGuEqCe" target="_blank">Discord server</a>',
                    confirmButtonText: 'Okay',
                    buttonsStyling: false,
                    onClose: () => {
                        this.event.add({ eventKind: 'hud-visible', eventPaylod: true })
                    }
                });
                break;
            case 'hello-world':
                Swal.fire({
                    icon: 'success',
                    title: 'Hello world!',
                    text: 'Empty Sketchbook world was succesfully initialized. Enjoy the blueness of the sky.',
                    buttonsStyling: false
                });
                break;
        }
    }
}