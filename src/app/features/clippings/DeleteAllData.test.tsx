import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import React from 'react';

import { clippingsSimple } from '../../tests_utils/fixtures/clippings-simple';
import renderWithProviders from '../../tests_utils/storeTestProvider';
import DeleteAllData from './DeleteAllData';

const openDialog = async () => {
    renderWithProviders(<DeleteAllData />, {
        reduxState: { clippings: clippingsSimple },
    });
    await userEvent.click(
        screen.getByRole('button', { name: 'Delete everything' }),
    );
    expect(screen.getByRole('alertdialog')).toBeInTheDocument();
};

test('Nothing is deleted when the dialog is cancelled', async () => {
    await openDialog();

    await userEvent.click(screen.getByRole('button', { name: 'Cancel' }));

    expect(screen.queryByRole('alertdialog')).not.toBeInTheDocument();
    expect(
        screen.getByRole('button', { name: 'Delete everything' }),
    ).toBeEnabled();
});

test('Everything is deleted after confirming', async () => {
    await openDialog();
    const count = Object.keys(clippingsSimple.quotes).length;

    await userEvent.click(
        screen.getByRole('button', { name: `Delete ${count} highlights` }),
    );

    expect(screen.queryByRole('alertdialog')).not.toBeInTheDocument();
    expect(
        screen.getByRole('button', { name: 'Delete everything' }),
    ).toBeDisabled();
});
