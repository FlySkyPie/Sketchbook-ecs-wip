import type { HudVisible } from "../events/hud-visible";
import type { LoadingScreenVisible } from "../events/loading-screen-visible";
import type { StatsUiVisible } from "../events/stats-ui-visible";
import type { UpdateTimeScale } from "../events/update-time-scale";
import type { UpdateSunElevation } from "../events/update-sun-elevation";
import type { UpdateSunRotation } from "../events/update-sun-rotation";
import type { UpdateShadows } from "../events/update-shadows";
import type { UpdatePointerLock } from "../events/update-pointer-lock";
import type { UpdateMouseSensitivity } from "../events/update-mouse-sensitivity";
import type { UpdateDebugPhysics } from "../events/update-debug-physics";
import type { UpdateControlHud } from "../events/update-control-hud";
import type { DisplayAlert } from "../events/display-alert";


export type Entity =
    | DisplayAlert
    | UpdateControlHud
    | HudVisible
    | LoadingScreenVisible
    | StatsUiVisible
    | UpdateTimeScale
    | UpdateSunElevation
    | UpdateSunRotation
    | UpdateShadows
    | UpdatePointerLock
    | UpdateMouseSensitivity
    | UpdateDebugPhysics;
