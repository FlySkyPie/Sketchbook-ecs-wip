import type { Query, With } from 'miniplex';
import { World as Store } from 'miniplex';
import { inject, injectable, named } from 'inversify';
import {
    WebGLRenderer,
    PerspectiveCamera,
    ACESFilmicToneMapping, PCFSoftShadowMap
} from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass';
import { FXAAShader } from 'three/examples/jsm/shaders/FXAAShader';

import type { ISystem } from "../../domain/interfaces/system";
import type { Entity } from '../../domain/entities';
import type { ICanvasProvider } from '../../domain/interfaces/canvas-provider';
import type { ISceneProvider } from '../interfaces/scene-provider';
import type { ICameraProvider } from '../interfaces/camera-provider';


@injectable()
export class RendererAdaptor implements ISystem, ICameraProvider {
    private renderer: WebGLRenderer;
    private _camera: PerspectiveCamera;
    private composer: EffectComposer;
    private fxaaPass: ShaderPass;
    private pixelRatio: number;

    private paramsQuery: Query<With<Entity, "controlParams">>;
    constructor(
        @inject('Store')
        @named('event')
        event: Store<Entity>,
        @inject('Store')
        @named('store')
        store: Store<Entity>,
        @inject('CanvasProvider')
        canvasProvider: ICanvasProvider,
        @inject('SceneProvider')
        private sceneProvider: ISceneProvider,
    ) {
        // Renderer
        this.renderer = new WebGLRenderer({ canvas: canvasProvider.canvas });
        this.renderer.setPixelRatio(window.devicePixelRatio);
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.renderer.toneMapping = ACESFilmicToneMapping;
        this.renderer.toneMappingExposure = 1.0;
        this.renderer.shadowMap.enabled = true;
        this.renderer.shadowMap.type = PCFSoftShadowMap;

        // Three.js scene
        this._camera = new PerspectiveCamera(80, window.innerWidth / window.innerHeight, 0.1, 1010);

        // Passes
        const renderPass = new RenderPass(this.sceneProvider.graphicsWorld, this._camera);
        const fxaaPass = new ShaderPass(FXAAShader);

        // FXAA
        this.pixelRatio = this.renderer.getPixelRatio();
        (fxaaPass.material as any)['uniforms'].resolution.value.x = 1 / (window.innerWidth * this.pixelRatio);
        (fxaaPass.material as any)['uniforms'].resolution.value.y = 1 / (window.innerHeight * this.pixelRatio);

        // Composer
        this.composer = new EffectComposer(this.renderer);
        this.composer.addPass(renderPass);
        this.composer.addPass(fxaaPass);

        this.fxaaPass = fxaaPass;
        this.paramsQuery = store.with('controlParams');
        window.addEventListener('resize', this.handleWindowResize, false);
    }

    get camera(): PerspectiveCamera {
        return this._camera;
    }

    public init(): Promise<void> | void {/** Not Behavior */ }
    public preload(): Promise<void> | void {/** Not Behavior */ }
    public create(): Promise<void> | void {/** Not Behavior */ }
    public update(time: number, delta: number): void {
        // Actual rendering with a FXAA ON/OFF switch
        for (const { controlParams } of this.paramsQuery) {
            if (controlParams.FXAA) {
                this.composer.render();
                return;
            }
        }

        this.renderer.render(this.sceneProvider.graphicsWorld, this._camera);
    }
    public dispose(): Promise<void> | void {
        window.removeEventListener('resize', this.handleWindowResize, false);
    }

    // Auto window resize
    private handleWindowResize = (): void => {
        this._camera.aspect = window.innerWidth / window.innerHeight;
        this._camera.updateProjectionMatrix();
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        (this.fxaaPass.uniforms as any)['resolution'].value.set(1 / (window.innerWidth * this.pixelRatio), 1 / (window.innerHeight * this.pixelRatio));
        this.composer.setSize(window.innerWidth * this.pixelRatio, window.innerHeight * this.pixelRatio);
    }

}
