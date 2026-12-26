import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import React from 'react';

import { AppContent } from '../../App';
import renderWithProviders from '../../tests_utils/storeTestProvider';

const QUOTE = 'A quote from the book';

const renderBook = (title: string) =>
    renderWithProviders(<AppContent />, {
        reduxState: {
            clippings: {
                quotes: {
                    'quote-id': {
                        raw: title,
                        book: `${title} `,
                        author: 'Author',
                        quote: QUOTE,
                        location: '1-2',
                        time: 'Sunday, September 06, 2015, 08:47 PM',
                        favourite: false,
                        deleted: false,
                    },
                },
                books: [
                    {
                        id: 1,
                        title: `${title} `,
                        author: 'Author',
                        lastHighlights: 'Sunday, September 06, 2015, 08:47 PM',
                        numHighlights: 1,
                    },
                ],
            },
        },
    });

describe.each([
    'Who Moved My Cheese?',
    'C# in Depth',
    'Either/Or',
    '100% Wolf',
    '\uFEFFThe Way of the Superior Man',
])('Links to the book "%s"', (fullTitle) => {
    // The byte order mark is trimmed from the text that queries match
    const title = fullTitle.trim();

    test('from the books list', async () => {
        renderBook(fullTitle);
        const menu = screen.getByRole('menu');
        const listTitle = screen
            .getAllByText(title)
            .find((element) => !menu.contains(element));

        await userEvent.click(listTitle!);

        expect(
            screen.getByRole('heading', { name: title }),
        ).toBeInTheDocument();
        expect(screen.getByText(QUOTE)).toBeInTheDocument();
    });

    test('from the sidebar', async () => {
        renderBook(fullTitle);

        await userEvent.click(
            within(screen.getByRole('menu')).getByText(title),
        );

        expect(
            screen.getByRole('heading', { name: title }),
        ).toBeInTheDocument();
        expect(screen.getByText(QUOTE)).toBeInTheDocument();
    });

    test('from a highlight', async () => {
        renderBook(fullTitle);
        await userEvent.click(screen.getByText(/All highlights/i));
        const menu = screen.getByRole('menu');
        const highlightLink = screen
            .getAllByRole('link', { name: title })
            .find((element) => !menu.contains(element));

        await userEvent.click(highlightLink!);

        expect(
            screen.getByRole('heading', { name: title }),
        ).toBeInTheDocument();
        expect(screen.getByText(QUOTE)).toBeInTheDocument();
    });
});
