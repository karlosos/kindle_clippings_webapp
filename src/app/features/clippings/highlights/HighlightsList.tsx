import { CalendarClock, ChevronLeft, Highlighter, Timer } from 'lucide-react';
import React, { type ReactNode, useMemo, useRef } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Pagination, type PaginationProps } from 'semantic-ui-react';

import type { Highlight } from '../types';
import HighlightItem from './HighlightItem';
import {
    AdditionalButtons,
    BackButton,
    Content,
    Footer,
    MainHeader,
    Pill,
    PillSeparator,
    Title,
    Wrapper,
} from './HighlightsList.style';
import { highlightsStats } from './highlightsStats';

interface HighlightsListProps {
    title: string;
    highlights: Highlight[];
    bookInfoVisible: boolean;
    /** Shown in place of the list when there are no highlights. */
    emptyState: ReactNode;
}

const HighlightsList = ({
    title,
    highlights,
    bookInfoVisible,
    emptyState,
}: HighlightsListProps) => {
    const navigate = useNavigate();
    const [searchParams, setSearchParams] = useSearchParams();
    const page = Number(searchParams.get('page') ?? 1);
    const booksListPage = searchParams.get('booksListPage');
    const wrapperRef = useRef<HTMLDivElement>(null);
    const stats = useMemo(() => highlightsStats(highlights), [highlights]);

    const itemsPerPage = 20;
    const numPages = Math.ceil(highlights.length / itemsPerPage);
    // Why highglights.reverse(). is not working here?
    // Pagination works flawlessly but not reverse
    const highlightsFiltered = highlights.slice(
        (page - 1) * itemsPerPage,
        page * itemsPerPage,
    );

    const handlePaginationChange = (
        _event: unknown,
        { activePage }: PaginationProps,
    ) => {
        // Set search params
        const params: Record<string, string> = { page: String(activePage) };
        if (booksListPage) {
            params.booksListPage = booksListPage;
        }
        setSearchParams(params);

        wrapperRef.current?.scrollTo(0, 0);
    };

    return (
        <Wrapper ref={wrapperRef}>
            <MainHeader>
                <AdditionalButtons>
                    {booksListPage && (
                        <BackButton
                            onClick={() => navigate(`/?page=${booksListPage}`)}
                        >
                            <ChevronLeft size={16} />
                            Go back
                        </BackButton>
                    )}
                    {stats && (
                        <>
                            <Pill>
                                <CalendarClock size={16} />
                                {stats.firstDate}
                                <PillSeparator />
                                {stats.lastDate}
                            </Pill>
                            <Pill>
                                <Highlighter size={16} />
                                {stats.highlightsCount} highlights
                            </Pill>
                            <Pill>
                                <Timer size={16} />
                                {stats.readingTime}
                            </Pill>
                        </>
                    )}
                </AdditionalButtons>
                <Title as="h1">{title}</Title>
            </MainHeader>
            {highlights.length === 0 ? (
                <Content>{emptyState}</Content>
            ) : (
                <>
                    <Content>
                        {highlightsFiltered.map((highlightInfo) => (
                            <HighlightItem
                                key={highlightInfo.id}
                                highlightInfo={highlightInfo}
                                isBookInfoVisible={bookInfoVisible}
                            />
                        ))}
                    </Content>
                    <Footer>
                        <Pagination
                            activePage={page}
                            onPageChange={handlePaginationChange}
                            totalPages={numPages}
                        />
                    </Footer>
                </>
            )}
        </Wrapper>
    );
};

export default HighlightsList;
