

export interface AssetEntity {
    url: string;
    loadingStatus: 'done' | 'loading' | 'failed';

    /**
     * Only when all unchecked assets is not longer loading would been checked and trigger a batch done event.
     */
    isBatchChecked?: true;
};
