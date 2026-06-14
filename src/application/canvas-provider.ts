import { injectable } from 'inversify';

import type { ICanvasProvider } from "../domain/interfaces/canvas-provider";

@injectable()
export class CanvasProvider implements ICanvasProvider {
    private _canvas: HTMLCanvasElement;
    constructor() {
        const canvas = document.createElement('canvas');
        canvas.id = 'canvas';
        document.body.appendChild(canvas);

        this._canvas = canvas;
    }

    get canvas(): HTMLCanvasElement {
        return this._canvas;
    }
}
