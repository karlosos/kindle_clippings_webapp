import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import React from 'react';

import { AppContent } from '../../App';
import { clippingsSimple } from '../../tests_utils/fixtures/clippings-simple';
import renderWithProviders from '../../tests_utils/storeTestProvider';

test('Books list is shown after loading demo data', async () => {
    renderWithProviders(<AppContent />, {});
    await userEvent.click(screen.getByText('Demo'));

    await userEvent.click(screen.getByText('Load demo data'));

    const booksList = within(screen.getByTestId('books-list'));
    expect(booksList.getByText(/Fooled by Randomness/)).toBeInTheDocument();
});

test('Demo warns before it replaces existing highlights', async () => {
    renderWithProviders(<AppContent />, {
        reduxState: { clippings: clippingsSimple },
    });
    await userEvent.click(screen.getByText('Demo'));
    expect(screen.getByText(/This replaces the highlights/)).toBeVisible();

    await userEvent.click(screen.getByText('Delete everything'));
    await userEvent.click(
        screen.getByRole('button', { name: /^Delete \d+ highlights?$/ }),
    );

    expect(
        screen.queryByText(/This replaces the highlights/),
    ).not.toBeInTheDocument();
    expect(screen.getByText('Delete everything')).toBeDisabled();
});
