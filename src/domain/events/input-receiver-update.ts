export interface InputReceiverUpdate {
    eventKind: 'input-receiver-update';
    eventPaylod: {
        timeStep: number;
    };
};