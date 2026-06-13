export interface ISystem {
    init(): Promise<void> | void;
    preload(): Promise<void> | void;
    create(): Promise<void> | void;

    update(time: number, delta: number): void;

    dispose(): Promise<void> | void;
}
