import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import React from 'react';

import { AppContent } from '../../../App';
import type { RootState } from '../../../rootReducer';
import { clippingsSimple } from '../../../tests_utils/fixtures/clippings-simple';
import renderWithProviders from '../../../tests_utils/storeTestProvider';
import { booksListFromQuotes } from '../clippingsSlice';
import type { Quote } from '../types';

const withQuotes = (changes: Partial<Quote>): Partial<RootState> => {
    const quotes = Object.fromEntries(
        Object.entries(clippingsSimple.quotes).map(([id, quote]) => [
            id,
            { ...quote, ...changes },
        ]),
    );
    return { clippings: { quotes, books: booksListFromQuotes(quotes) } };
};

const openPage = async (name: string) => {
    await userEvent.click(
        within(screen.getByRole('menu')).getByText(name, { exact: false }),
    );
};

const expectActiveSidebarItem = (name: string) => {
    expect(
        // eslint-disable-next-line testing-library/no-node-access
        screen.getByRole('menu').querySelector('.active.item'),
    ).toHaveTextContent(name);
};

describe('WHEN nothing is imported', () => {
    test.each([
        ['Books', 'No books yet'],
        ['All Highlights', 'No highlights yet'],
        ['Favorites', 'No favourites yet'],
        ['Deleted', 'Nothing deleted'],
    ])('THEN %s page leads to import', async (page, title) => {
        renderWithProviders(<AppContent />, {});
        await openPage(page);

        expect(screen.getByRole('heading', { name: title })).toBeVisible();
        expect(
            screen.queryByRole('navigation', { name: /pagination/i }),
        ).not.toBeInTheDocument();

        await userEvent.click(
            screen.getByRole('link', { name: 'Import clippings' }),
        );
        expect(screen.getByText(/Drop My Clippings.txt here/)).toBeVisible();
        expectActiveSidebarItem('Import');
    });

    test('THEN demo data can be loaded', async () => {
        renderWithProviders(<AppContent />, {});
        await openPage('Favorites');

        await userEvent.click(
            screen.getByRole('button', { name: 'Load demo data' }),
        );

        expect(screen.getByTestId('books-list')).toBeVisible();
        expectActiveSidebarItem('Books');
    });
});

describe('WHEN there are highlights', () => {
    test.each([
        ['Favorites', 'No favourites yet'],
        ['Deleted', 'Nothing deleted'],
    ])('THEN empty %s page leads to highlights', async (page, title) => {
        renderWithProviders(<AppContent />, {
            reduxState: withQuotes({ favourite: false, deleted: false }),
        });
        await openPage(page);

        expect(screen.getByRole('heading', { name: title })).toBeVisible();
        await userEvent.click(
            screen.getByRole('link', { name: 'Browse highlights' }),
        );

        expect(
            screen.getByRole('heading', { name: 'All highlights' }),
        ).toBeVisible();
        expectActiveSidebarItem('All Highlights');
    });
});

describe('WHEN all highlights are deleted', () => {
    test.each(['All Highlights', 'Mitologia'])(
        'THEN %s page leads to deleted highlights',
        async (page) => {
            renderWithProviders(<AppContent />, {
                reduxState: withQuotes({ deleted: true }),
            });
            await openPage(page);

            expect(
                screen.getByRole('heading', { name: 'No highlights left' }),
            ).toBeVisible();
            await userEvent.click(
                screen.getByRole('link', { name: 'View deleted highlights' }),
            );

            expect(screen.getAllByText('Restore')).not.toHaveLength(0);
            expectActiveSidebarItem('Deleted');
        },
    );
});
