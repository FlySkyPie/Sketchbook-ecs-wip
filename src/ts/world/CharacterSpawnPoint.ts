import { ISpawnPoint } from '../interfaces/ISpawnPoint';
import * as THREE from 'three';
import { World } from './World';
import { Character } from '../characters/Character';
import type { ILoadingProvider } from '../../application/interfaces/loading-provider';
import * as Utils from '../core/FunctionLibrary';
import type { ISceneProvider } from '../../application/interfaces/scene-provider';

export class CharacterSpawnPoint implements ISpawnPoint
{
	private object: THREE.Object3D;

	constructor(object: THREE.Object3D, private sceneProvider: ISceneProvider)
	{
		this.object = object;
	}
	
	public spawn(loadingManager: ILoadingProvider, world: World): void
	{
		loadingManager.loadGLTF('assets/boxman.glb', (model) =>
		{
			let player = new Character(model, this.sceneProvider);
			
			let worldPos = new THREE.Vector3();
			this.object.getWorldPosition(worldPos);
			player.setPosition(worldPos.x, worldPos.y, worldPos.z);
			
			let forward = Utils.getForward(this.object);
			player.setOrientation(forward, true);
			
			world.add(player);
			player.takeControl();
		});
	}
}