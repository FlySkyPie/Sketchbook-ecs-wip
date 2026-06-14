export interface InputMouseWheel {
    eventKind: 'input-mouse-wheel';
    eventPaylod: {
        event: WheelEvent;
        value: number;
    };
};