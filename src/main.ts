import "reflect-metadata/lite";
import { Container } from 'inversify';
import { World as Store } from 'miniplex';

import type { ISystem } from './domain/interfaces/system';
import type { ICanvasProvider } from "./domain/interfaces/canvas-provider";

import type { ISceneProvider } from "./application/interfaces/scene-provider";
import type { ICameraProvider } from "./application/interfaces/camera-provider";
import type { ILoadingProvider } from "./application/interfaces/loading-provider";
import { CanvasProvider } from "./application/canvas-provider";
import { SystemManager } from './application/system-manager';

import { LegacyWorldSystem } from './application/systems/legacy-world';
import { StatsUiSystem } from "./application/systems/stats-ui";
import { PreSystem } from "./application/core/systems/pre";
import { PostSystem } from "./application/core/systems/post";
import { LoadingScreenSystem } from "./application/systems/loading-screen";
import { HudSystem } from "./application/systems/hud";
import { DatMenuSystem } from "./application/systems/dat-menu";
import { InputSystem } from "./application/systems/input";
import { OceanSystem } from "./application/ocean/system";

import { SceneAdaptor } from "./application/oop-adaptor/scene";
import { RendererAdaptor } from "./application/oop-adaptor/renderer";
import { SkyAdaptor } from "./application/sky/adaptor";
import { LoadingAdaptor } from "./application/oop-adaptor/loading";

import './css/main.css';

const container: Container = new Container();

container.bind(SystemManager).toSelf();
container.bind<ICanvasProvider>('CanvasProvider').to(CanvasProvider).inSingletonScope();
container.bind<SceneAdaptor>('SceneAdaptor').to(SceneAdaptor).inSingletonScope();
container.bind<RendererAdaptor>('RendererAdaptor').to(RendererAdaptor).inSingletonScope();
container.bind<SkyAdaptor>('SkyAdaptor').to(SkyAdaptor).inSingletonScope();
container.bind<LoadingAdaptor>('LoadingAdaptor').to(LoadingAdaptor).inSingletonScope();

container.bind<ISceneProvider>('SceneProvider').toService('SceneAdaptor');
container.bind<ICameraProvider>('CameraProvider').toService('RendererAdaptor');
container.bind<ICameraProvider>('SkyProvider').toService('SkyAdaptor');
container.bind<ILoadingProvider>('LoadingProvider').toService('LoadingAdaptor');

container.bind<Store>("Store").to(Store).inSingletonScope().whenNamed("store");

/**
 * Constraint: Only add events in systems, do not read it.
 * It's write only queue for events, the core system would move them into store EC 
 * and available in next tick.
 */
container.bind<Store>("Store").to(Store).inSingletonScope().whenNamed("event");

container.bind<ISystem>('System').to(PreSystem).inSingletonScope();
container.bind<ISystem>('System').toService('SceneAdaptor');
container.bind<ISystem>('System').toService('SkyProvider');
container.bind<ISystem>('System').toService('LoadingProvider');
container.bind<ISystem>('System').to(OceanSystem).inSingletonScope();
container.bind<ISystem>('System').to(LoadingScreenSystem).inSingletonScope();
container.bind<ISystem>('System').to(HudSystem).inSingletonScope();
container.bind<ISystem>('System').to(DatMenuSystem).inSingletonScope();
container.bind<ISystem>('System').to(LegacyWorldSystem).inSingletonScope();
container.bind<ISystem>('System').toService('RendererAdaptor');
container.bind<ISystem>('System').to(InputSystem).inSingletonScope();
container.bind<ISystem>('System').to(StatsUiSystem).inSingletonScope();
container.bind<ISystem>('System').to(PostSystem).inSingletonScope();

const manager: SystemManager = container.get(SystemManager);

await manager.init();
manager.start();
