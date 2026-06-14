export interface InputMouseMove {
    eventKind: 'input-mouse-move';
    eventPaylod: {
        event: MouseEvent;
        deltaX: number;
        deltaY: number;
    };
};