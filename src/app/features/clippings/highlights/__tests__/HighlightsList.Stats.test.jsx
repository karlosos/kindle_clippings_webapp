import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import React from 'react';

import { AppContent } from '../../../../App';
import { clippingsSimple } from '../../../../tests_utils/fixtures/clippings-simple';
import renderWithProviders from '../../../../tests_utils/storeTestProvider';

test('stats are displayed in highlights list', async () => {
    // GIVEN
    renderWithProviders(<AppContent />, {
        reduxState: { clippings: clippingsSimple },
        route: '/',
    });

    // WHEN
    const book = within(screen.getByTestId('books-list')).getByText(
        'Mitologia',
    );
    await userEvent.click(book);

    // THEN
    expect(screen.getByText('1 highlights')).toBeInTheDocument();
    expect(screen.getByText('1 minute')).toBeInTheDocument();
});

test('stats are updated after deleting a highlight', async () => {
    renderWithProviders(<AppContent />, {
        reduxState: { clippings: clippingsSimple },
        route: '/',
    });
    await userEvent.click(screen.getByText('All Highlights'));
    expect(screen.getByText('4 highlights')).toBeInTheDocument();

    await userEvent.click(screen.getAllByText('Delete')[0]);

    expect(screen.getByText('3 highlights')).toBeInTheDocument();
});

test('highlights and stats are updated after switching books', async () => {
    renderWithProviders(<AppContent />, {
        reduxState: { clippings: clippingsSimple },
        route: '/',
    });
    const sidebar = within(screen.getByRole('menu'));
    await userEvent.click(sidebar.getByText('Mitologia'));
    expect(screen.getByText('1 highlights')).toBeInTheDocument();

    await userEvent.click(sidebar.getByText(/Chłopi/));

    expect(screen.getByText('3 highlights')).toBeInTheDocument();
    expect(screen.getByText(/A bez kobiety trza/)).toBeInTheDocument();
    expect(screen.queryByText(/róg obfitości/)).not.toBeInTheDocument();
});
