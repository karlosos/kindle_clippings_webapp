import { screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import React from 'react';

import { AppContent } from '../../App';
import { clippingsSimple } from '../../tests_utils/fixtures/clippings-simple';
import renderWithProviders from '../../tests_utils/storeTestProvider';

test('Books in the sidebar are filtered by the search text', async () => {
    renderWithProviders(<AppContent />, {
        reduxState: { clippings: clippingsSimple },
    });
    const sidebar = within(screen.getByRole('menu'));
    const search = sidebar.getByPlaceholderText('Search book');

    await userEvent.type(search, 'Mitologia');
    await waitFor(() => {
        expect(sidebar.queryByText(/Chłopi/)).not.toBeInTheDocument();
    });
    expect(sidebar.getByText('Mitologia')).toBeInTheDocument();

    await userEvent.clear(search);
    expect(await sidebar.findByText(/Chłopi/)).toBeInTheDocument();
});
