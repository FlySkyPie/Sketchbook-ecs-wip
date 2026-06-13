import { multiInject, injectable } from 'inversify';

import type { ISystem } from '../domain/interfaces/system';

@injectable()
export class SystemManager {
    private isRunning = false;
    private animationHandler: number | null = null;


    constructor(
        @multiInject('System', { chained: true })
        private systems: ISystem[],
    ) { }

    public start() {
        if (this.isRunning) {
            console.error("The application is running");
            return;
        }
        this.isRunning = true;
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

        for (let index = 0; index < this.systems.length; index++) {
            const system = this.systems[index];
            try {
                /**
                 * @todo Store privous time and calculate delta time
                 */
                system.update(time, NaN);
            } catch (error) {

            }

        }

        requestAnimationFrame(this.handleTick);
    }
}
