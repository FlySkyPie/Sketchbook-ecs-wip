import { World as Store } from 'miniplex';
import { inject, injectable, named } from 'inversify';
import { Scene } from 'three';

import type { ISystem } from "../../domain/interfaces/system";
import type { Entity } from '../../domain/entities';
import type { ISceneProvider } from '../interfaces/scene-provider';


@injectable()
export class SceneAdaptor implements ISystem, ISceneProvider {
    private _scene: Scene;
    constructor(
        @inject('Store')
        @named('event')
        event: Store<Entity>,
        @inject('Store')
        @named('store')
        store: Store<Entity>,
    ) {
        this._scene = new Scene();
    }
    get graphicsWorld(): Scene {
        return this._scene;
    }
    public init(): Promise<void> | void {/** Not Behavior */ }
    public preload(): Promise<void> | void {/** Not Behavior */ }
    public create(): Promise<void> | void {/** Not Behavior */ }
    public update(time: number, delta: number): void { }
    public dispose(): Promise<void> | void {/** Not Behavior */ }
}
