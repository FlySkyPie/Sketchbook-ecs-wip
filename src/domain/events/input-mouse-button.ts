export interface InputMouseButton {
    eventKind: 'input-mouse-button';
    eventPaylod: {
        event: MouseEvent;
        code: string;
        pressed: boolean;
    };
};