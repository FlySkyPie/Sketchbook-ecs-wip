export interface LoadAsset {
    eventKind: 'load-asset',
    eventPaylod: {
        path: string;
        type?: 'character' | 'vehicle' | 'scene';
    };
};
