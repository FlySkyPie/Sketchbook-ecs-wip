import { World } from '../world/World';
import type { ILoadingProvider } from '../../application/interfaces/loading-provider';

export interface ISpawnPoint
{
	spawn(loadingManager: ILoadingProvider, world: World): void;
}