import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import React from 'react';

import { AppContent } from '../../App';
import renderWithProviders from '../../tests_utils/storeTestProvider';

const openAbout = async () => {
    await userEvent.click(screen.getByRole('button', { name: 'About' }));
    return screen.getByRole('dialog', { name: 'Kindle Clippings Manager' });
};

test('About dialog shows the version and copyright', async () => {
    renderWithProviders(<AppContent />, {});
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();

    const dialog = within(await openAbout());

    expect(dialog.getByText(`Version ${__APP_VERSION__}`)).toBeInTheDocument();
    expect(dialog.getByText(/©.*Karol Dzialowski/)).toBeInTheDocument();
});

test('About dialog can be closed and opened again', async () => {
    renderWithProviders(<AppContent />, {});

    const dialog = await openAbout();
    await userEvent.click(
        within(dialog).getByRole('button', { name: 'Close' }),
    );
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();

    // a click on the dialog element itself is a click on the backdrop
    await userEvent.click(await openAbout());
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();

    await openAbout();
});

test('Version can be copied', async () => {
    const user = userEvent.setup();
    renderWithProviders(<AppContent />, {});

    const dialog = within(await openAbout());
    await user.click(dialog.getByRole('button', { name: /Version/ }));

    expect(await dialog.findByLabelText('Copied')).toBeInTheDocument();
    expect(await navigator.clipboard.readText()).toBe(__APP_VERSION__);
});
