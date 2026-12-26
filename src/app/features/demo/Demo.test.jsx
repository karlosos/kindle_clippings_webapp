import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import React from 'react';

import { AppContent } from '../../App';
import renderWithProviders from '../../tests_utils/storeTestProvider';

test('Books list is shown after loading demo data', async () => {
    renderWithProviders(<AppContent />, {});
    await userEvent.click(screen.getByText('Demo'));

    await userEvent.click(screen.getByText('Load demo data'));

    const booksList = within(screen.getByTestId('books-list'));
    expect(booksList.getByText(/Fooled by Randomness/)).toBeInTheDocument();
});
