import type { Query, With } from 'miniplex';
import type { GLTF } from 'three/examples/jsm/loaders/GLTFLoader';
import { World as Store } from 'miniplex';
import { inject, injectable, named } from 'inversify';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader';

import type { ISystem } from "../../domain/interfaces/system";
import type { EventEntity } from '../../domain/events';

import type { Entity } from "../../infrastructure/entities";
import type { ILoadingProvider } from '../interfaces/loading-provider';
import type { AssetEntity } from '../../infrastructure/entities/asset';

import { LoadingUtils } from './loading-utils';

@injectable()
export class LoadingAdaptor implements ISystem, ILoadingProvider {
    private gltfLoader: GLTFLoader;
    private eventQuery: Query<With<Entity, "eventKind" | "eventPaylod">>;
    private loadingQuery: Query<With<Entity, "url" | "loadingStatus">>;
    constructor(
        @inject('Store')
        @named('event')
        private event: Store<EventEntity>,
        @inject('Store')
        @named('store')
        private store: Store<Entity>,
    ) {
        this.gltfLoader = new GLTFLoader();
        this.eventQuery = store.with('eventKind', 'eventPaylod');
        this.loadingQuery = store.with('url', 'loadingStatus').without('isBatchChecked');
    }
    public loadGLTF(path: string, onLoadingFinished: (gltf: GLTF) => void): void {
        this.event.add({ eventKind: 'load-asset', eventPaylod: { path } });
        this.gltfLoader.load(path,
            (gltf) => {
                onLoadingFinished(gltf);
                this.event.add({ eventKind: 'load-asset-done', eventPaylod: path });
            },
            undefined,
            (error) => {
                this.event.add({ eventKind: 'load-asset-failed', eventPaylod: path });
                console.error(error);
            });
    }
    public init(): Promise<void> | void {
        this.event.add({ eventKind: 'hud-visible', eventPaylod: false })
        this.event.add({ eventKind: 'loading-screen-visible', eventPaylod: true })
    }
    public preload(): Promise<void> | void {/** Not Behavior */ }
    public create(): Promise<void> | void {/** Not Behavior */ }
    public update(time: number, delta: number): void {
        const updated = new Map<string, AssetEntity>()
        for (const event of this.eventQuery) {
            if (LoadingUtils.isLoadAsset(event)) {
                const entity = this.store.add({
                    url: event.eventPaylod.path,
                    loadingStatus: 'loading',
                });
                if (event.eventPaylod.type) {
                    this.store.addComponent(entity, 'assetType', event.eventPaylod.type);
                }
            }
            if (event.eventKind === 'load-asset-done') {
                updated.set(event.eventPaylod, {
                    url: event.eventPaylod,
                    loadingStatus: 'done',
                });
            }
            if (event.eventKind === 'load-asset-failed') {
                updated.set(event.eventPaylod, {
                    url: event.eventPaylod,
                    loadingStatus: 'failed',
                });
            }
        }

        let total = 0;
        let isLoading = false;
        for (const asset of this.loadingQuery) {
            const next = updated.get(asset.url);
            if (next) {
                asset.loadingStatus = next.loadingStatus;
            }

            if (asset.loadingStatus === 'loading') {
                isLoading = true;
            }
            total += 1;
        }

        if (!isLoading && total > 0) {
            for (const asset of this.loadingQuery) {
                this.store.addComponent(asset, "isBatchChecked", true)
            }
            this.event.add({ eventKind: 'loaded-asset-batch', eventPaylod: null });

            // Legacy behavior
            this.event.add({ eventKind: 'display-alert', eventPaylod: 'welcome' });
            this.event.add({ eventKind: 'hud-visible', eventPaylod: true });
            this.event.add({ eventKind: 'loading-screen-visible', eventPaylod: false });
        }
    }
    public dispose(): Promise<void> | void {/** Not Behavior */ }
}
