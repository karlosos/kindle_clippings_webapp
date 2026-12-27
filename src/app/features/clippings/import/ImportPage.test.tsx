import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import React from 'react';

import { AppContent } from '../../../App';
import renderWithProviders from '../../../tests_utils/storeTestProvider';

const clippingsTxt = `Homo Deus (Yuval Noah Harari)
- Highlight Loc. 5919-21  | Added on Wednesday, May 19, 2021, 05:07 PM

Are organisms really just algorithms?
==========
`;

test('Books are imported from an uploaded clippings file', async () => {
    const { container } = renderWithProviders(<AppContent />, {});
    await userEvent.click(
        within(screen.getByRole('menu')).getByText(/import/i),
    );

    await userEvent.upload(
        container.querySelector<HTMLInputElement>(
            'article input[type="file"]',
        )!,
        new File([clippingsTxt], 'MyClippings.txt', { type: 'text/plain' }),
    );

    expect(await screen.findByText('Homo Deus')).toBeInTheDocument();
});
