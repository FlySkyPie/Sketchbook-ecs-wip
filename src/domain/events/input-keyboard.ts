export interface InputKeyboard {
    eventKind: 'input-keyboard';
    eventPaylod: {
        event: KeyboardEvent;
        code: string;
        pressed: boolean;
    };
};