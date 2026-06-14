import type { Query, With } from 'miniplex';
import { World as Store } from 'miniplex';
import { inject, injectable, named } from 'inversify';

import type { ISystem } from "../../domain/interfaces/system";
import type { Entity, EventEntity } from '../../domain/entities';
import type { ICanvasProvider } from '../../domain/interfaces/canvas-provider';

@injectable()
export class InputSystem implements ISystem {
    private domElement: HTMLElement;

    /**
     * @deprecated Legacy from orginal implementation, should replace by `ControlParamsComponent` later.
     */
    private pointerLock: boolean = true;

    private isLocked: boolean = false;
    private eventQuery: Query<With<Entity, "eventKind" | "eventPaylod">>;
    constructor(
        @inject('Store')
        @named('event')
        private event: Store<EventEntity>,
        @inject('Store')
        @named('store')
        store: Store<Entity>,
        @inject('CanvasProvider')
        canvasProvider: ICanvasProvider,
    ) {
        this.domElement = canvasProvider.canvas || document.body;

        // Init event listeners
        // Mouse
        this.domElement.addEventListener('mousedown', this.handleMouseDown, false);
        document.addEventListener('wheel', this.handleMouseWheelMove, false);
        document.addEventListener('pointerlockchange', this.handlePointerlockChange, false);
        document.addEventListener('pointerlockerror', this.handlePointerlockError, false);

        // Keys
        document.addEventListener('keydown', this.handleKeyDown, false);
        document.addEventListener('keyup', this.handleKeyUp, false);

        this.eventQuery = store.with('eventKind', 'eventPaylod');
    }
    public init(): Promise<void> | void {/** Not Behavior */ }
    public preload(): Promise<void> | void {/** Not Behavior */ }
    public create(): Promise<void> | void {/** Not Behavior */ }
    public update(time: number, delta: number): void {
        for (const event of this.eventQuery) {
            if (event.eventKind === 'update-pointer-lock') {
                this.pointerLock = event.eventPaylod
            }
        }

    }
    public dispose(): Promise<void> | void {/** Not Behavior */ }

    private handlePointerlockChange = (): void => {
        if (document.pointerLockElement === this.domElement) {
            this.domElement.addEventListener('mousemove', this.handleMouseMove, false);
            this.domElement.addEventListener('mouseup', this.handleMouseUp, false);
            this.isLocked = true;
        }
        else {
            this.domElement.removeEventListener('mousemove', this.handleMouseMove, false);
            this.domElement.removeEventListener('mouseup', this.handleMouseUp, false);
            this.isLocked = false;
        }
    }

    private handlePointerlockError = (): void => {
        console.error('PointerLockControls: Unable to use Pointer Lock API');
    }

    private handleMouseDown = (event: MouseEvent): void => {
        if (this.pointerLock) {
            this.domElement.requestPointerLock();
        }
        else {
            this.domElement.addEventListener('mousemove', this.handleMouseMove, false);
            this.domElement.addEventListener('mouseup', this.handleMouseUp, false);
        }

        this.event.add({ eventKind: 'input-mouse-button', eventPaylod: { event, code: 'mouse' + event.button, pressed: true } })
    }

    private handleMouseMove = (event: MouseEvent): void => {
        this.event.add({ eventKind: 'input-mouse-move', eventPaylod: { event, deltaX: event.movementX, deltaY: event.movementY } })
    }

    private handleMouseUp = (event: MouseEvent): void => {
        if (!this.pointerLock) {
            this.domElement.removeEventListener('mousemove', this.handleMouseMove, false);
            this.domElement.removeEventListener('mouseup', this.handleMouseUp, false);
        }

        this.event.add({ eventKind: 'input-mouse-button', eventPaylod: { event, code: 'mouse' + event.button, pressed: false } })
    }

    private handleKeyDown = (event: KeyboardEvent): void => {
        this.event.add({ eventKind: 'input-keyboard', eventPaylod: { event, code: event.code, pressed: true } })
    }

    private handleKeyUp = (event: KeyboardEvent): void => {
        this.event.add({ eventKind: 'input-keyboard', eventPaylod: { event, code: event.code, pressed: false } })
    }

    private handleMouseWheelMove = (event: WheelEvent): void => {
        this.event.add({ eventKind: 'input-mouse-wheel', eventPaylod: { event, value: event.deltaY } })
    }
}
