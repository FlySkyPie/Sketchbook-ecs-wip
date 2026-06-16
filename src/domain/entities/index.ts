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
import type { InputKeyboard } from "../events/input-keyboard";
import type { InputMouseButton } from "../events/input-mouse-button";
import type { InputMouseMove } from "../events/input-mouse-move";
import type { InputMouseWheel } from "../events/input-mouse-wheel";
import type { InputReceiverInit } from "../events/input-receiver-init";
import type { InputReceiverUpdate } from "../events/input-receiver-update";

import type { ControlParamsComponent } from "../components/control-parms";

export interface BaseEntity {
    controlParams?: ControlParamsComponent;
}

/**
 * @deprecated Use `domain/events` instead.
 */
export type EventEntity =
    | DisplayAlert
    | InputKeyboard
    | InputMouseButton
    | InputMouseMove
    | InputMouseWheel
    | InputReceiverInit
    | InputReceiverUpdate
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

/**
 * @deprecated Use the `Entity` from `infrastructure` instead.
 */
export type Entity =
    Partial<BaseEntity> &
    Partial<EventEntity>;
