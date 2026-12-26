import { TrashIcon } from 'lucide-react';
import React from 'react';

import { useAppSelector } from '../../../../hooks';
import { selectIsLibraryEmpty } from '../../clippingsSlice';
import EmptyLibrary from '../../empty-state/EmptyLibrary';
import EmptyState from '../../empty-state/EmptyState';
import EmptyStateLink from '../../empty-state/EmptyStateLink';
import HighlightsList from '../HighlightsList';

const DeletedPage = () => {
    const highlightsEntries = useAppSelector((state) => state.clippings.quotes);

    // TODO: memoize selector
    const filteredHighglightsEntries = Object.entries(highlightsEntries).filter(
        (q) => q[1].deleted === true,
    );

    const highlights = filteredHighglightsEntries.reverse().map((q) => ({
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
            title="Deleted"
            highlights={highlights}
            bookInfoVisible
            emptyState={
                isLibraryEmpty ? (
                    <EmptyLibrary icon={TrashIcon} title="Nothing deleted" />
                ) : (
                    <EmptyState
                        icon={TrashIcon}
                        title="Nothing deleted"
                        description="Highlights you delete are kept here, so you can restore them if you change your mind."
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

export default DeletedPage;
