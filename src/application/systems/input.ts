import { World as Store } from 'miniplex';
import { inject, injectable, named } from 'inversify';

import type { ISystem } from "../../domain/interfaces/system";
import type { Entity } from '../../domain/entities';

@injectable()
export class InputSystem implements ISystem {
    private domElement: HTMLElement;
    private pointerLock: any;
    private isLocked: boolean = false;
    constructor(
        @inject('Store')
        @named('event')
        private event: Store<Entity>,
        @inject('Store')
        @named('store')
        store: Store<Entity>,
    ) {
        // `domElement` should be `world.renderer.domElement`, solve this later.
        // this.domElement = domElement || document.body;
        this.domElement = document.body;

        // Init event listeners
        // Mouse
        this.domElement.addEventListener('mousedown', this.handleMouseDown, false);
        document.addEventListener('wheel', this.handleMouseWheelMove, false);
        document.addEventListener('pointerlockchange', this.handlePointerlockChange, false);
        document.addEventListener('pointerlockerror', this.handlePointerlockError, false);

        // Keys
        document.addEventListener('keydown', this.handleKeyDown, false);
        document.addEventListener('keyup', this.handleKeyUp, false);
    }
    public init(): Promise<void> | void {/** Not Behavior */ }
    public preload(): Promise<void> | void {/** Not Behavior */ }
    public create(): Promise<void> | void {/** Not Behavior */ }
    public update(time: number, delta: number): void { }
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
        /**
         * @todo Replace all `this.inputReceiver*` with event pattern like above did.
         */
        // if (this.inputReceiver !== undefined) {
        //     this.inputReceiver.handleMouseButton(event, 'mouse' + event.button, true);
        // }
    }

    private handleMouseMove = (event: MouseEvent): void => {
        if (this.inputReceiver !== undefined) {
            this.inputReceiver.handleMouseMove(event, event.movementX, event.movementY);
        }
    }

    private handleMouseUp = (event: MouseEvent): void => {
        if (!this.pointerLock) {
            this.domElement.removeEventListener('mousemove', this.handleMouseMove, false);
            this.domElement.removeEventListener('mouseup', this.handleMouseUp, false);
        }

        if (this.inputReceiver !== undefined) {
            this.inputReceiver.handleMouseButton(event, 'mouse' + event.button, false);
        }
    }

    private handleKeyDown = (event: KeyboardEvent): void => {
        if (this.inputReceiver !== undefined) {
            this.inputReceiver.handleKeyboardEvent(event, event.code, true);
        }
    }

    private handleKeyUp = (event: KeyboardEvent): void => {
        if (this.inputReceiver !== undefined) {
            this.inputReceiver.handleKeyboardEvent(event, event.code, false);
        }
    }

    private handleMouseWheelMove = (event: WheelEvent): void => {
        if (this.inputReceiver !== undefined) {
            this.inputReceiver.handleMouseWheel(event, event.deltaY);
        }
    }
}
