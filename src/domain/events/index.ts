import type { HudVisible } from "./hud-visible";
import type { LoadingScreenVisible } from "./loading-screen-visible";
import type { StatsUiVisible } from "./stats-ui-visible";
import type { UpdateTimeScale } from "./update-time-scale";
import type { UpdateSunElevation } from "./update-sun-elevation";
import type { UpdateSunRotation } from "./update-sun-rotation";
import type { UpdateShadows } from "./update-shadows";
import type { UpdatePointerLock } from "./update-pointer-lock";
import type { UpdateMouseSensitivity } from "./update-mouse-sensitivity";
import type { UpdateDebugPhysics } from "./update-debug-physics";
import type { UpdateControlHud } from "./update-control-hud";
import type { DisplayAlert } from "./display-alert";
import type { InputKeyboard } from "./input-keyboard";
import type { InputMouseButton } from "./input-mouse-button";
import type { InputMouseMove } from "./input-mouse-move";
import type { InputMouseWheel } from "./input-mouse-wheel";
import type { InputReceiverInit } from "./input-receiver-init";
import type { InputReceiverUpdate } from "./input-receiver-update";
import type { LegacyCreateOcean } from "./legacy-create-ocean";
import type { LoadAssetDone } from "./load-asset-done";
import type { LoadAssetFailed } from "./load-asset-failed";
import type { LoadAsset } from "./load-asset";
import type { LoadedAssetBatch } from "./loaded-asset-batch";

export type EventEntity =
    | LoadAsset
    | LoadAssetDone
    | LoadAssetFailed
    | LoadedAssetBatch
    | LegacyCreateOcean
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
