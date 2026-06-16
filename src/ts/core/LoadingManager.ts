import type { GLTF, } from 'three/examples/jsm/loaders/GLTFLoader';
import { World as Store } from 'miniplex';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader';
import Swal from 'sweetalert2';

import type { EventEntity } from '../../domain/events';

import { LoadingTrackerEntry } from './LoadingTrackerEntry';
import { Scenario } from '../world/Scenario';

export class LoadingManager {
	public firstLoad: boolean = true;
	public onFinishedCallback: (() => void) | undefined;

	private gltfLoader: GLTFLoader;
	private loadingTracker: LoadingTrackerEntry[] = [];

	constructor(private event: Store<EventEntity>,) {
		this.gltfLoader = new GLTFLoader();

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

	private addLoadingEntry(path: string): LoadingTrackerEntry {
		let entry = new LoadingTrackerEntry(path);
		this.loadingTracker.push(entry);

		return entry;
	}

	private doneLoading(trackerEntry: LoadingTrackerEntry): void {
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
				Swal.fire({
					title: scenario.descriptionTitle,
					html: scenario.descriptionContent,
					confirmButtonText: 'Play',
					buttonsStyling: false,
					onClose: () => {
						this.event.add({ eventKind: 'hud-visible', eventPaylod: true })
					}
				});
			};
		}
	}

	private isLoadingDone(): boolean {
		for (const entry of this.loadingTracker) {
			if (!entry.finished) return false;
		}
		return true;
	}
}