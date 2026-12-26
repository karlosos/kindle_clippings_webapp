import { combineReducers } from '@reduxjs/toolkit';

import clippingsReducer from './features/clippings/clippingsSlice';
import sidebarReducer from './layout/sidebar/sidebarSlice';

const rootReducer = combineReducers({
    clippings: clippingsReducer,
    sidebar: sidebarReducer,
});

export type RootState = ReturnType<typeof rootReducer>;

export default rootReducer;
