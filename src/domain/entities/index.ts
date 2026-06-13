import type { HudVisible } from "../events/hud-visible";
import type { LoadingScreenVisible } from "../events/loading-screen-visible";
import type { StatsUiVisible } from "../events/stats-ui-visible";



export type Entity =
    | HudVisible
    | LoadingScreenVisible
    | StatsUiVisible;
