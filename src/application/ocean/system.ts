import type { Query, With } from 'miniplex';
import type { Mesh } from 'three';
import { World as Store } from 'miniplex';
import { inject, injectable, named } from 'inversify';
import { ObjectLoader, ShaderMaterial, UniformsUtils, Vector3 } from 'three';

import type { ISystem } from "../../domain/interfaces/system";
import type { Entity } from "../../infrastructure/entities";

import type { ICameraProvider } from '../interfaces/camera-provider';
import type { ISceneProvider } from '../interfaces/scene-provider';

import { uniforms } from "./uniforms";
import fragmentShader from './shader.frag?raw';
import vertexShader from './shader.vert?raw';

@injectable()
export class OceanSystem implements ISystem {
    private eventQuery: Query<With<Entity, "eventKind" | "eventPaylod">>;
    private oceanQuery: Query<With<Entity, "threeMesh" | "threeShaderMaterial" | "isOcean">>;
    private skyQuery: Query<With<Entity, "threePosition" | "isSky">>;
    private loader: ObjectLoader;
    constructor(
        @inject('Store')
        @named('store')
        private store: Store<Entity>,
        @inject('CameraProvider')
        private cameraProvider: ICameraProvider,
        @inject('SceneProvider')
        private sceneProvider: ISceneProvider,
    ) {
        this.eventQuery = store.with('eventKind', 'eventPaylod');
        this.oceanQuery = store.with('threeMesh', 'threeShaderMaterial', 'isOcean');
        this.skyQuery = store.with('threePosition', 'isSky');
        this.loader = new ObjectLoader();
    }
    public init(): Promise<void> | void {/** Not Behavior */ }
    public preload(): Promise<void> | void {/** Not Behavior */ }
    public create(): Promise<void> | void {/** Not Behavior */ }
    public update(time: number, delta: number): void {
        for (const event of this.eventQuery) {
            if (event.eventKind === 'legacy-create-ocean') {
                const threeShaderMaterial = new ShaderMaterial({
                    uniforms: UniformsUtils.clone(uniforms),
                    fragmentShader: fragmentShader,
                    vertexShader: vertexShader,
                });
                threeShaderMaterial.uniforms.iResolution.value.x = window.innerWidth;
                threeShaderMaterial.uniforms.iResolution.value.y = window.innerHeight;

                const threeMesh = this.loader.parse<Mesh>(event.eventPaylod);
                if (Array.isArray(threeMesh.material)) {
                    threeMesh.material.forEach(m => m.dispose());
                } else {
                    threeMesh.material.dispose();
                }
                threeMesh.material = threeShaderMaterial;
                threeMesh.material.transparent = true;
                this.sceneProvider.graphicsWorld.add(threeMesh);

                this.store.add({
                    threeMesh,
                    threeShaderMaterial,
                    isOcean: true,
                });
            }
        }

        let _threeShaderMaterial: ShaderMaterial | null = null;
        for (const { threeShaderMaterial } of this.oceanQuery) {
            _threeShaderMaterial = threeShaderMaterial;

        }

        for (const { threePosition } of this.skyQuery) {
            if (!_threeShaderMaterial) {
                break;
            }

            _threeShaderMaterial.uniforms.cameraPos.value.copy(this.cameraProvider.camera.position);
            _threeShaderMaterial.uniforms.lightDir.value.copy(new Vector3().copy(threePosition).normalize());
            _threeShaderMaterial.uniforms.iGlobalTime.value = time * 0.001;
        }


    }
    public dispose(): Promise<void> | void {/** Not Behavior */ }
}
