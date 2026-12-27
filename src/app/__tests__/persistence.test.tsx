import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import React from 'react';

import { AppContent } from '../App';
import { loadState, saveState } from '../localStorage';
import { clippingsSimple } from '../tests_utils/fixtures/clippings-simple';
import renderWithProviders from '../tests_utils/storeTestProvider';

const readBlob = (blob: Blob) =>
    new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result as string);
        reader.onerror = reject;
        reader.readAsText(blob);
    });

// Only put back after each test, never called on its own
// eslint-disable-next-line typescript/unbound-method
const originalCreateObjectURL = URL.createObjectURL;

afterEach(() => {
    localStorage.clear();
    URL.createObjectURL = originalCreateObjectURL;
});

test('State is kept under the "state" key with an unchanged shape', () => {
    saveState({ clippings: clippingsSimple });

    expect(Object.keys(localStorage)).toEqual(['state']);
    expect(JSON.parse(localStorage.getItem('state') ?? '')).toEqual({
        clippings: clippingsSimple,
    });
    expect(loadState()).toEqual({ clippings: clippingsSimple });
});

test('Missing or corrupted state is ignored', () => {
    expect(loadState()).toBeUndefined();
    localStorage.setItem('state', '{not json');
    expect(loadState()).toBeUndefined();
});

test('Backup can be downloaded and restored', async () => {
    let backup = new Blob();
    URL.createObjectURL = (blob: Blob) => {
        backup = blob;
        return '#backup';
    };
    saveState({ clippings: clippingsSimple });
    const { container } = renderWithProviders(<AppContent />, {
        reduxState: { clippings: clippingsSimple },
    });
    await userEvent.click(screen.getByText(/import/i));
    await userEvent.click(screen.getByText('Download backup'));
    const content = await readBlob(backup);
    expect(JSON.parse(content)).toEqual({ clippings: clippingsSimple });

    await userEvent.click(screen.getByText(/Delete everything/i));
    await userEvent.click(
        screen.getByRole('button', { name: /^Delete \d+ highlights?$/ }),
    );
    expect(screen.queryByText('Mitologia')).not.toBeInTheDocument();

    await userEvent.upload(
        container.querySelector<HTMLInputElement>('#my_file')!,
        new File([content], 'backup.txt', { type: 'text/plain' }),
    );
    await waitFor(() => {
        expect(screen.getByText('Mitologia')).toBeInTheDocument();
    });
});
