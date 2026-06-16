import { World } from '../world/World';
import type { LoadingProvider } from '../../application/interfaces/loading-provider';

export interface ISpawnPoint
{
	spawn(loadingManager: LoadingProvider, world: World): void;
}