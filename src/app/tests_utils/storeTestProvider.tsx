import { configureStore } from '@reduxjs/toolkit';
import { render } from '@testing-library/react';
import React, { type ReactElement } from 'react';
import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router-dom';

import rootReducer, { type RootState } from '../rootReducer';

interface Options {
    reduxState?: Partial<RootState>;
    route?: string;
}

function renderWithProviders(
    ui: ReactElement,
    { reduxState = {}, route = '/' }: Options,
) {
    window.history.pushState({}, 'Test page', route);
    const store = configureStore({
        reducer: rootReducer,
        preloadedState: reduxState,
    });

    return render(<Provider store={store}>{ui}</Provider>, {
        wrapper: MemoryRouter,
    });
}

export default renderWithProviders;
