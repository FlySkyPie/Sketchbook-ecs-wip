import type { Query, With } from 'miniplex';
import { GUI } from 'dat.gui';
import { inject, injectable, named } from 'inversify';
import { World as Store } from 'miniplex';

import type { ISystem } from "../../domain/interfaces/system";
import type { Entity, EventEntity } from '../../domain/entities';

@injectable()
export class DatMenuSystem implements ISystem {
    private params: Record<string, any>;
    private gui: GUI;
    private eventQuery: Query<With<Entity, "eventKind" | "eventPaylod">>;

    constructor(
        @inject('Store')
        @named('event')
        event: Store<EventEntity>,
        @inject('Store')
        @named('store')
        store: Store<Entity>,
    ) {
        this.params = {
            Pointer_Lock: true,
            Mouse_Sensitivity: 0.3,
            Time_Scale: 1,
            Shadows: true,
            FXAA: true,
            Debug_Physics: false,
            Debug_FPS: false,
            Sun_Elevation: 50,
            Sun_Rotation: 145,
        };

        const gui = new GUI();

        // Scenario
        const scenarioGUIFolder = gui.addFolder('Scenarios');
        scenarioGUIFolder.open();

        // World
        let worldFolder = gui.addFolder('World');
        worldFolder.add(this.params, 'Time_Scale', 0, 1).listen()
            .onChange((eventPaylod) => {
                event.add({ eventKind: 'update-time-scale', eventPaylod });
            });
        worldFolder.add(this.params, 'Sun_Elevation', 0, 180).listen()
            .onChange((eventPaylod) => {
                event.add({ eventKind: 'update-sun-elevation', eventPaylod });
            });
        worldFolder.add(this.params, 'Sun_Rotation', 0, 360).listen()
            .onChange((eventPaylod) => {
                event.add({ eventKind: 'update-sun-rotation', eventPaylod });
            });

        // Input
        let settingsFolder = gui.addFolder('Settings');
        settingsFolder.add(this.params, 'FXAA');
        settingsFolder.add(this.params, 'Shadows')
            .onChange((eventPaylod) => {
                event.add({ eventKind: 'update-shadows', eventPaylod });
            });
        settingsFolder.add(this.params, 'Pointer_Lock')
            .onChange((eventPaylod) => {
                event.add({ eventKind: 'update-pointer-lock', eventPaylod });
            });
        settingsFolder.add(this.params, 'Mouse_Sensitivity', 0, 1)
            .onChange((eventPaylod) => {
                event.add({ eventKind: 'update-mouse-sensitivity', eventPaylod });
            });
        settingsFolder.add(this.params, 'Debug_Physics')
            .onChange((eventPaylod) => {
                event.add({ eventKind: 'update-debug-physics', eventPaylod });
            });
        settingsFolder.add(this.params, 'Debug_FPS')
            .onChange((eventPaylod) => {
                event.add({ eventKind: 'stats-ui-visible', eventPaylod });
            });

        gui.open();

        this.gui = gui;
        this.eventQuery = store.with('eventKind', 'eventPaylod');
    }

    init(): Promise<void> | void {/** Not Behavior */ }
    preload(): Promise<void> | void {/** Not Behavior */ }
    create(): Promise<void> | void {/** Not Behavior */ }

    update(time: number, delta: number): void {
        for (const event of this.eventQuery) {
            if (event.eventKind === 'stats-ui-visible') {
                this.setFPSVisible(event.eventPaylod);
            }
        }
    }

    dispose(): Promise<void> | void {
        this.gui.destroy();
    }

    private setFPSVisible(value: boolean): void {
        this.gui.domElement.parentElement!.style.top = value ? '48px' : '0px';
    }

}