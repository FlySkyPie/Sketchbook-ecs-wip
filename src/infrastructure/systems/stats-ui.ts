import Stats from 'stats.js';


import type { ISystem } from "../../domain/interfaces/system";


export class StatsUiSystem implements ISystem {
    private stats: Stats;
    constructor() {
        this.stats = new Stats();
    }
    public init(): Promise<void> | void {
        /** Not Behavior */
    }
    public preload(): Promise<void> | void {
        /** Not Behavior */
    }
    public create(): Promise<void> | void {
        /** Not Behavior */
    }
    public update(time: number, delta: number): void {
        this.stats.end();
        this.stats.begin();
    }
    public dispose(): Promise<void> | void {
        /** Not Behavior */
    }

    private setUserInterfaceVisible(value: boolean): void {
        document.getElementById('ui-container').style.display = value ? 'block' : 'none';
    }

    private setLoadingScreenVisible(value: boolean): void {
        document.getElementById('loading-screen').style.display = value ? 'flex' : 'none';
    }

    private setFPSVisible(value: boolean): void {
        document.getElementById('statsBox').style.display = value ? 'block' : 'none';
        document.getElementById('dat-gui-container').style.top = value ? '48px' : '0px';
    }

}