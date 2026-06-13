import "reflect-metadata/lite";
import { Container } from 'inversify';

import type { ISystem } from './domain/interfaces/system';
import { LegacyWorldSystem } from './infrastructure/systems/legacy-world';

import { SystemManager } from './application/system-manager';
import './css/main.css';

const container: Container = new Container();

container.bind(SystemManager).toSelf();
container.bind<ISystem>('System').to(LegacyWorldSystem);

const manager: SystemManager = container.get(SystemManager);

manager.start();
