import type { HudVisible } from "../events/hud-visible";
import type { LoadingScreenVisible } from "../events/loading-screen-visible";
import type { StatsUiVisible } from "../events/stats-ui-visible";
import type { TimeScale } from "../events/time-scale";
import type { SunElevation } from "../events/sun-elevation";
import type { SunRotation } from "../events/sun-rotation";
import type { Shadows } from "../events/shadows";
import type { PointerLock } from "../events/pointer-lock";
import type { MouseSensitivity } from "../events/mouse-sensitivity";
import type { DebugPhysics } from "../events/debug-physics";



export type Entity =
    | HudVisible
    | LoadingScreenVisible
    | StatsUiVisible
    | TimeScale
    | SunElevation
    | SunRotation
    | Shadows
    | PointerLock
    | MouseSensitivity
    | DebugPhysics;
