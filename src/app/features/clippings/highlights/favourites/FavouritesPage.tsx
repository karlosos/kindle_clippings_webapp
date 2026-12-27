import { BookmarkIcon } from 'lucide-react';
import React from 'react';

import { useAppSelector } from '../../../../hooks';
import { selectIsLibraryEmpty } from '../../clippingsSlice';
import EmptyLibrary from '../../empty-state/EmptyLibrary';
import EmptyState from '../../empty-state/EmptyState';
import EmptyStateLink from '../../empty-state/EmptyStateLink';
import HighlightsList from '../HighlightsList';

const FavouritesPage = () => {
    const highlightsEntries = useAppSelector((state) => state.clippings.quotes);

    // TODO: memoize selector
    const filteredHighlightsEntries = Object.entries(highlightsEntries).filter(
        (q) => q[1].favourite === true && q[1].deleted === false,
    );

    const highlights = filteredHighlightsEntries.reverse().map((q) => ({
        id: q[0],
        book: q[1].book,
        author: q[1].author,
        quote: q[1].quote,
        time: q[1].time,
        location: q[1].location,
        favourite: q[1].favourite,
        deleted: q[1].deleted,
    }));

    const isLibraryEmpty = useAppSelector(selectIsLibraryEmpty);

    return (
        <HighlightsList
            title="Favourites"
            highlights={highlights}
            bookInfoVisible
            emptyState={
                isLibraryEmpty ? (
                    <EmptyLibrary
                        icon={BookmarkIcon}
                        title="No favourites yet"
                    />
                ) : (
                    <EmptyState
                        icon={BookmarkIcon}
                        title="No favourites yet"
                        description="Press Like on a highlight you want to come back to, and it will show up here."
                    >
                        <EmptyStateLink
                            to="/highlights"
                            sidebarItem="allhighlights"
                        >
                            Browse highlights
                        </EmptyStateLink>
                    </EmptyState>
                )
            }
        />
    );
};

export default FavouritesPage;
