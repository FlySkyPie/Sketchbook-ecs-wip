import { GUI } from 'dat.gui';

import type { ISystem } from "../../domain/interfaces/system";


export class DatMenuSystem implements ISystem {
    private params: Record<string, any>;
    private gui: GUI;

    constructor() {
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
            .onChange((value) => {
                // scope.timeScaleTarget = value;
            });
        worldFolder.add(this.params, 'Sun_Elevation', 0, 180).listen()
            .onChange((value) => {
                // scope.sky.phi = value;
            });
        worldFolder.add(this.params, 'Sun_Rotation', 0, 360).listen()
            .onChange((value) => {
                // scope.sky.theta = value;
            });

        // Input
        let settingsFolder = gui.addFolder('Settings');
        settingsFolder.add(this.params, 'FXAA');
        settingsFolder.add(this.params, 'Shadows')
            .onChange((enabled) => {
                // if (enabled) {
                //     this.sky.csm.lights.forEach((light) => {
                //         light.castShadow = true;
                //     });
                // }
                // else {
                //     this.sky.csm.lights.forEach((light) => {
                //         light.castShadow = false;
                //     });
                // }
            });
        settingsFolder.add(this.params, 'Pointer_Lock')
            .onChange((enabled) => {
                // scope.inputManager.setPointerLock(enabled);
            });
        settingsFolder.add(this.params, 'Mouse_Sensitivity', 0, 1)
            .onChange((value) => {
                // scope.cameraOperator.setSensitivity(value, value * 0.8);
            });
        settingsFolder.add(this.params, 'Debug_Physics')
            .onChange((enabled) => {
                // if (enabled) {
                //     this.cannonDebugRenderer = new CannonDebugRenderer(this.graphicsWorld, this.physicsWorld);
                // }
                // else {
                //     this.cannonDebugRenderer.clearMeshes();
                //     this.cannonDebugRenderer = undefined;
                // }

                // scope.characters.forEach((char) => {
                //     char.raycastBox.visible = enabled;
                // });
            });
        settingsFolder.add(this.params, 'Debug_FPS')
            .onChange((enabled) => {
                // UIManager.setFPSVisible(enabled);
            });

        gui.open();

        this.gui = gui;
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
        /** Not Behavior */
    }

    dispose(): Promise<void> | void {
        this.gui.destroy();
    }

}