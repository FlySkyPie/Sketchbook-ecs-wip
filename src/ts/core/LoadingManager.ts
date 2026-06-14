import type { GLTF, } from 'three/examples/jsm/loaders/GLTFLoader';
import { World as Store } from 'miniplex';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader';
import Swal from 'sweetalert2';

import type { EventEntity } from '../../domain/entities';

import { LoadingTrackerEntry } from './LoadingTrackerEntry';
import { Scenario } from '../world/Scenario';
import { World } from '../world/World';

export class LoadingManager {
	public firstLoad: boolean = true;
	public onFinishedCallback: () => void;

	private world: World;
	private gltfLoader: GLTFLoader;
	private loadingTracker: LoadingTrackerEntry[] = [];

	constructor(world: World, private event: Store<EventEntity>,) {
		this.world = world;
		this.gltfLoader = new GLTFLoader();

		this.world.setTimeScale(0);
		this.event.add({ eventKind: 'hud-visible', eventPaylod: false })
		this.event.add({ eventKind: 'loading-screen-visible', eventPaylod: true })
	}

	public loadGLTF(path: string, onLoadingFinished: (gltf: GLTF) => void): void {
		let trackerEntry = this.addLoadingEntry(path);

		this.gltfLoader.load(path,
			(gltf) => {
				onLoadingFinished(gltf);
				this.doneLoading(trackerEntry);
			},
			(xhr) => {
				if (xhr.lengthComputable) {
					trackerEntry.progress = xhr.loaded / xhr.total;
				}
			},
			(error) => {
				console.error(error);
			});
	}

	public addLoadingEntry(path: string): LoadingTrackerEntry {
		let entry = new LoadingTrackerEntry(path);
		this.loadingTracker.push(entry);

		return entry;
	}

	public doneLoading(trackerEntry: LoadingTrackerEntry): void {
		trackerEntry.finished = true;
		trackerEntry.progress = 1;

		if (this.isLoadingDone()) {
			if (this.onFinishedCallback !== undefined) {
				this.onFinishedCallback();
			}
			else {
				this.event.add({ eventKind: 'hud-visible', eventPaylod: true })
			}

			this.event.add({ eventKind: 'loading-screen-visible', eventPaylod: false })
		}
	}

	public createWelcomeScreenCallback(scenario: Scenario): void {
		if (this.onFinishedCallback === undefined) {
			this.onFinishedCallback = () => {
				this.world.update(1, 1);

				Swal.fire({
					title: scenario.descriptionTitle,
					html: scenario.descriptionContent,
					confirmButtonText: 'Play',
					buttonsStyling: false,
					onClose: () => {
						this.world.setTimeScale(1);
						this.event.add({ eventKind: 'hud-visible', eventPaylod: true })
					}
				});
			};
		}
	}

	private getLoadingPercentage(): number {
		let done = true;
		let total = 0;
		let finished = 0;

		for (const item of this.loadingTracker) {
			total++;
			finished += item.progress;
			if (!item.finished) done = false;
		}

		return (finished / total) * 100;
	}

	private isLoadingDone(): boolean {
		for (const entry of this.loadingTracker) {
			if (!entry.finished) return false;
		}
		return true;
	}
}