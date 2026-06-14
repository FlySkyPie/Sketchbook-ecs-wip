import type { Query, With } from 'miniplex';
import { inject, injectable, named } from 'inversify';
import { World as Store } from 'miniplex';

import type { ISystem } from "../../domain/interfaces/system";
import type { ICanvasProvider } from '../../domain/interfaces/canvas-provider';
import type { ISceneProvider } from '../interfaces/scene-provider';
import type { ICameraProvider } from '../interfaces/camera-provider';

import { World } from "../../ts/world/World";
import { Entity, EventEntity } from '../../domain/entities';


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
        event: Store<EventEntity>,
        @inject('Store')
        @named('store')
        private store: Store<Entity>,
        @inject('SceneProvider')
        sceneProvider: ISceneProvider,
        @inject('CameraProvider')
        cameraProvider: ICameraProvider,
    ) {
        this.world = new World(
            event,
            sceneProvider,
            cameraProvider,
            'assets/world.glb'
        );
        this.eventQuery = store.with('eventKind', 'eventPaylod');
    }

    public init(): Promise<void> | void {
        this.store.add({
            controlParams: {
                Pointer_Lock: true,
                Mouse_Sensitivity: 0.3,
                Time_Scale: 1,
                Shadows: true,
                FXAA: true,
                Debug_Physics: false,
                Debug_FPS: false,
                Sun_Elevation: 50,
                Sun_Rotation: 145
            }
        });
    }

    public preload(): Promise<void> | void {/** Not Behavior */ }
    public create(): Promise<void> | void {/** Not Behavior */ }

    public update(time: number, delta: number): void {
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
            this.handleInputEvent(event);
        }
    }

    public dispose(): Promise<void> | void {/** Not Behavior */ }

    private handleInputEvent(event: With<Entity, "eventKind" | "eventPaylod">) {
        if (event.eventKind === 'input-mouse-button') {
            const { event: e, code, pressed } = event.eventPaylod;
            this.world.inputReceiver.handleMouseButton(e, code, pressed);
        }
        if (event.eventKind === 'input-mouse-move') {
            const { event: e, deltaX, deltaY } = event.eventPaylod;
            this.world.inputReceiver.handleMouseMove(e, deltaX, deltaY);
        }
        if (event.eventKind === 'input-keyboard') {
            const { event: e, code, pressed } = event.eventPaylod;
            this.world.inputReceiver.handleKeyboardEvent(e, code, pressed);
        }
        if (event.eventKind === 'input-mouse-wheel') {
            const { event: e, value } = event.eventPaylod;
            this.world.inputReceiver.handleMouseWheel(e, value);
        }
        if (event.eventKind === 'input-receiver-init') {
            this.world.inputReceiver.inputReceiverInit();
        }
        if (event.eventKind === 'input-receiver-update') {
            const { timeStep } = event.eventPaylod;
            this.world.inputReceiver.inputReceiverUpdate(timeStep);
        }
    }
}
