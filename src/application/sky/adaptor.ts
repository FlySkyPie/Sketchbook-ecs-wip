import type { Query, With } from 'miniplex';
import { BackSide, HemisphereLight, Mesh, ShaderMaterial, SphereBufferGeometry, UniformsUtils, Vector3 } from "three";
import { World as Store } from 'miniplex';
import { inject, injectable, named } from 'inversify';
import { default as CSM } from 'three-csm';

import type { ISystem } from "../../domain/interfaces/system";

import type { SkyProvider } from '../interfaces/sky-provider';
import type { Entity } from "../../infrastructure/entities";
import type { ISceneProvider } from "../interfaces/scene-provider";
import type { ICameraProvider } from "../interfaces/camera-provider";

import { uniforms } from "./uniforms";
import fragmentShader from './shader.frag?raw';
import vertexShader from './shader.vert?raw';
import { SkyUtilities } from './utilities';

type SkyEntity = With<Entity,
    "threeMesh" |
    "threeShaderMaterial" |
    "threeCsm" |
    "threePosition" |
    "threeHemisphereLight" |
    "sphericalAngle" |
    "isSky">;

@injectable()
export class SkyAdaptor implements ISystem, SkyProvider {
    private threePosition: Vector3 | null = null;
    private threeCsm: CSM | null = null;

    private eventQuery: Query<With<Entity, "eventKind" | "eventPaylod">>;
    private skyQuery: Query<SkyEntity>;
    constructor(
        @inject('Store')
        @named('store')
        private store: Store<Entity>,
        @inject('SceneProvider')
        private sceneProvider: ISceneProvider,
        @inject('CameraProvider')
        private cameraProvider: ICameraProvider,
    ) {
        this.eventQuery = store.with('eventKind', 'eventPaylod');
        this.skyQuery = store.with(
            'threeMesh',
            'threeShaderMaterial',
            'threeCsm',
            'threePosition',
            'threeHemisphereLight',
            'sphericalAngle',
            'isSky');
    }
    public init(): Promise<void> | void {
        const threeShaderMaterial = new ShaderMaterial({
            uniforms: UniformsUtils.clone(uniforms),
            fragmentShader: fragmentShader,
            vertexShader: vertexShader,
            side: BackSide
        });
        const threeMesh = new Mesh(
            new SphereBufferGeometry(1000, 24, 12),
            threeShaderMaterial,
        );
        this.sceneProvider.graphicsWorld.add(threeMesh);

        const threeCsm = new CSM({
            fov: 80,
            far: 250,	// maxFar
            lightIntensity: 2.5,
            cascades: 3,
            shadowMapSize: 2048,
            camera: this.cameraProvider.camera,
            parent: this.sceneProvider.graphicsWorld,
            mode: 'custom',

            // Legacy
            customSplitsCallback: (amount: number) => {
                let arr = [];

                for (let i = amount - 1; i >= 0; i--) {
                    arr.push(Math.pow(1 / 4, i));
                }

                return arr;
            },
        });

        // @ts-ignore Legacy code have this, but not match the library interface
        threeCsm.fade = true;

        const sphericalAngle = { theta: 145, phi: 50 };

        // Ambient light
        const threeHemisphereLight = new HemisphereLight(0xffffff, 0xffffff, 1.0);
        threeHemisphereLight.color.setHSL(0.59, 0.4, 0.6);
        threeHemisphereLight.groundColor.setHSL(0.095, 0.2, 0.75);
        threeHemisphereLight.position.set(0, 50, 0);
        threeHemisphereLight.intensity = SkyUtilities.calculateHemisphereLightIntensity(sphericalAngle.phi);
        this.sceneProvider.graphicsWorld.add(threeHemisphereLight);

        const threePosition = new Vector3();

        const entity = this.store.add({
            threeMesh,
            threeShaderMaterial,
            threeCsm,
            threePosition,
            threeHemisphereLight,
            sphericalAngle,
            isSky: true,
        });
        this.refreshSunPosition(entity);

        this.threePosition = threePosition;
        this.threeCsm = threeCsm;
    }
    public preload(): Promise<void> | void {/** Not Behavior */ }
    public create(): Promise<void> | void {/** Not Behavior */ }
    public update(time: number, delta: number): void {
        let newPhi: number | null = null;
        let newTheta: number | null = null;
        let newShadowEnable: boolean | null = null;
        for (const event of this.eventQuery) {
            if (event.eventKind === 'update-sun-elevation') {
                newPhi = event.eventPaylod;
            }
            if (event.eventKind === 'update-sun-rotation') {
                newTheta = event.eventPaylod;
            }
            if (event.eventKind === 'update-shadows') {
                newShadowEnable = event.eventPaylod;

            }
        }
        for (const entity of this.skyQuery) {
            const { sphericalAngle, threeHemisphereLight, threeCsm } = entity;
            if (newShadowEnable !== null) {
                threeCsm.lights.forEach((light) => {
                    light.castShadow = newShadowEnable;
                });
            }
            if (newPhi !== null) {
                sphericalAngle.phi = newPhi;

                threeHemisphereLight.intensity = SkyUtilities.calculateHemisphereLightIntensity(sphericalAngle.phi);
            }
            if (newTheta !== null) {
                sphericalAngle.theta = newTheta;
            }

            if (newPhi !== null || newTheta !== null) {
                this.refreshSunPosition(entity);
            }

            this.csm.update(this.cameraProvider.camera.matrix);
            this.csm.lightDirection = new Vector3(-this.sunPosition.x, -this.sunPosition.y, -this.sunPosition.z).normalize();
        }
    }
    public dispose(): Promise<void> | void {/** Not Behavior */ }

    public get sunPosition(): Vector3 {
        if (this.threePosition) {
            return this.threePosition;
        }
        throw new Error('The system is not initialize or already disposed.');
    }
    public get csm(): CSM {
        if (this.threeCsm) {
            return this.threeCsm
        }
        throw new Error('The system is not initialize or already disposed.');
    }

    private refreshSunPosition(entity: SkyEntity) {
        const { sphericalAngle: { phi, theta }, threePosition, threeShaderMaterial } = entity;
        const sunDistance = 10;

        threePosition.x = sunDistance * Math.sin(theta * Math.PI / 180) * Math.cos(phi * Math.PI / 180);
        threePosition.y = sunDistance * Math.sin(phi * Math.PI / 180);
        threePosition.z = sunDistance * Math.cos(theta * Math.PI / 180) * Math.cos(phi * Math.PI / 180);

        threeShaderMaterial.uniforms.sunPosition.value.copy(threePosition);
        threeShaderMaterial.uniforms.cameraPos.value.copy(this.cameraProvider.camera.position);
    }
}
