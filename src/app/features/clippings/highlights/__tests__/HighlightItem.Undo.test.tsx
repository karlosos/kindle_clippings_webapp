import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import React from 'react';

import { AppContent } from '../../../../App';
import { clippingsSimple } from '../../../../tests_utils/fixtures/clippings-simple';
import renderWithProviders from '../../../../tests_utils/storeTestProvider';

test('Deleted highlight can be restored from the message', async () => {
    renderWithProviders(<AppContent />, {
        reduxState: { clippings: clippingsSimple },
    });
    await userEvent.click(screen.getByText('All Highlights'));
    await userEvent.click(screen.getAllByText('Delete')[0]);
    expect(screen.getAllByText('Delete')).toHaveLength(3);

    expect(await screen.findByText('Highlight deleted')).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Undo' }));

    expect(screen.getAllByText('Delete')).toHaveLength(4);
});
