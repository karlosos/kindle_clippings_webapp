// source: https://medium.com/@jrcreencia/persisting-redux-state-to-local-storage-f81eb0b90e7e

import type { RootState } from './rootReducer';

/** The part of the state that is kept between visits. */
export type SavedState = Pick<RootState, 'clippings'>;

export const loadState = (): SavedState | undefined => {
    try {
        const serializedState = localStorage.getItem('state');
        if (serializedState === null) {
            return undefined;
        }
        // TODO: we need to check if its good before returning
        // because it can actually cause errors when the state schema changed before last save
        return JSON.parse(serializedState);
    } catch {
        return undefined;
    }
};

export const saveState = (state: SavedState) => {
    try {
        const serializedState = JSON.stringify(state);
        localStorage.setItem('state', serializedState);
    } catch {
        // ignore write errors
    }
};
