import { configureStore } from '@reduxjs/toolkit';

import { loadState, saveState } from './localStorage';
import rootReducer from './rootReducer';

const preloadedState = loadState();

const store = configureStore({
    reducer: rootReducer,
    preloadedState,
});

store.subscribe(() => {
    // This saves the state to localStorage on every state change
    saveState({
        clippings: store.getState().clippings,
    });
});

export type AppStore = typeof store;
export type AppDispatch = AppStore['dispatch'];

export default store;
