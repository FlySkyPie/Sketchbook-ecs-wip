import { multiInject, injectable } from 'inversify';

import type { ISystem } from '../domain/interfaces/system';

@injectable()
export class SystemManager {
    private isRunning = false;
    private animationHandler: number | null = null;
    private previousTime: number = 0;


    constructor(
        @multiInject('System', { chained: true })
        private systems: ISystem[],
    ) { }

    public async init() {
        for (let index = 0; index < this.systems.length; index++) {
            const system = this.systems[index];
            try {
                const result = system.init();
                if (result instanceof Promise) {
                    await result;
                }
            } catch (error) {
                console.error(`Error in system ${system.constructor?.name ?? index}:`, error);
            }
        }
    }

    public start() {
        if (this.isRunning) {
            console.error("The application is running");
            return;
        }
        this.isRunning = true;
        this.previousTime = 0;
        this.animationHandler = requestAnimationFrame(this.handleTick);
    };

    public stop() {
        this.isRunning = false;
        if (this.animationHandler !== null) {
            cancelAnimationFrame(this.animationHandler)
        }
    }

    public dispose() {

    }

    private handleTick = async (time: DOMHighResTimeStamp) => {
        if (!this.isRunning) {
            return;
        }

        // Calculate delta time since last frame, capped at 100ms to prevent
        // large jumps (e.g., when the tab was in the background)
        const delta = Math.min(time - this.previousTime, 100);
        this.previousTime = time;

        for (let index = 0; index < this.systems.length; index++) {
            const system = this.systems[index];
            try {
                system.update(time, delta);
            } catch (error) {
                console.error(`Error in system ${system.constructor?.name ?? index}:`, error);
            }
        }

        requestAnimationFrame(this.handleTick);
    }
}
