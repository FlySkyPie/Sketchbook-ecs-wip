import type { LoadingScreenVisible } from "../events/loading-screen-visible";
import type { StatsUiVisible } from "../events/stats-ui-visible";



export type Entity =
    | LoadingScreenVisible
    | StatsUiVisible;
