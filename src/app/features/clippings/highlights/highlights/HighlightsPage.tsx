import { BookIcon, HighlighterIcon } from 'lucide-react';
import React, { useMemo } from 'react';
import { useParams } from 'react-router-dom';

import { useAppSelector } from '../../../../hooks';
import { selectIsLibraryEmpty } from '../../clippingsSlice';
import EmptyLibrary from '../../empty-state/EmptyLibrary';
import EmptyState from '../../empty-state/EmptyState';
import EmptyStateLink from '../../empty-state/EmptyStateLink';
import HighlightsList from '../HighlightsList';

interface NoHighlightsProps {
    bookTitle?: string;
}

const NoHighlights = ({ bookTitle }: NoHighlightsProps) => {
    const isLibraryEmpty = useAppSelector(selectIsLibraryEmpty);
    const books = useAppSelector((state) => state.clippings.books);

    if (isLibraryEmpty) {
        return (
            <EmptyLibrary icon={HighlighterIcon} title="No highlights yet" />
        );
    }

    const isKnownBook = books.some(
        (book) => book.title.trim() === bookTitle?.trim(),
    );
    if (bookTitle && !isKnownBook) {
        return (
            <EmptyState
                icon={BookIcon}
                title="Book not found"
                description="There are no highlights from this book in your library."
            >
                <EmptyStateLink to="/" sidebarItem="dashboard">
                    Browse books
                </EmptyStateLink>
            </EmptyState>
        );
    }

    return (
        <EmptyState
            icon={HighlighterIcon}
            title="No highlights left"
            description={
                bookTitle
                    ? 'You deleted all highlights from this book. You can still restore them.'
                    : 'You deleted all your highlights. You can still restore them.'
            }
        >
            <EmptyStateLink to="/deleted" sidebarItem="deleted">
                View deleted highlights
            </EmptyStateLink>
        </EmptyState>
    );
};

const HighlightsPage = () => {
    const { bookTitle } = useParams();
    // TODO: memoize selector
    const highlightsEntries = useAppSelector((state) => state.clippings.quotes);
    const highlights = useMemo(() => {
        const filteredHighlightsEntries = Object.entries(
            highlightsEntries,
        ).filter((q) => {
            const deletedFilter = q[1].deleted === false;
            const titleFilter = bookTitle
                ? q[1].book.trim() === bookTitle.trim()
                : true;
            return deletedFilter && titleFilter;
        });
        const filteredHighlights = filteredHighlightsEntries
            .reverse()
            .map((q) => ({
                id: q[0],
                book: q[1].book,
                author: q[1].author,
                quote: q[1].quote,
                time: q[1].time,
                location: q[1].location,
                favourite: q[1].favourite,
                deleted: q[1].deleted,
            }));

        return bookTitle ? filteredHighlights.reverse() : filteredHighlights;
    }, [highlightsEntries, bookTitle]);

    return (
        <HighlightsList
            title={bookTitle ?? 'All highlights'}
            highlights={highlights}
            bookInfoVisible={!bookTitle}
            emptyState={<NoHighlights bookTitle={bookTitle} />}
        />
    );
};

export default HighlightsPage;
