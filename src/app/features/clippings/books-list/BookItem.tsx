import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';
import { ChevronsRightIcon } from 'lucide-react';
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, Statistic } from 'semantic-ui-react';

import { useAppDispatch, useAppStore } from '../../../hooks';
import { setActiveSidebarItem } from '../../../layout/sidebar/sidebarSlice';
import bookPath from '../bookPath';
import type { Book } from '../types';
import bookExport from './bookExport';
import {
    Author,
    BookIcon,
    BookInfo,
    Chevron,
    LastHighlight,
    NavigationButton,
    NumHighlights,
    Row,
    RowGroup,
    StatisticLabel,
    StatisticValue,
    Title,
} from './BookItem.style';

dayjs.extend(relativeTime);

interface BookItemProps {
    book: Book;
    page: number;
}

const BookItem = ({ book, page }: BookItemProps) => {
    const store = useAppStore();
    const dispatch = useAppDispatch();
    const navigate = useNavigate();

    const handleExportClick = () => {
        // TODO: change to useSelector to select all highlights for fiven book title
        const allQuotes = store.getState().clippings.quotes;
        const highlights = Object.entries(allQuotes).filter((q) => {
            const deletedFilter = q[1].deleted === false;
            const titleFilter = q[1].book === book.title;
            return deletedFilter && titleFilter;
        });
        bookExport(highlights);
    };

    const handleNavigateBook = () => {
        dispatch(setActiveSidebarItem(book.id.toString()));
        void navigate(`${bookPath(book.title)}?booksListPage=${page}`);
    };

    return (
        <Row>
            <RowGroup>
                <BookIcon src="./icons/book-large.svg" alt="book icon" />
                <BookInfo onClick={handleNavigateBook}>
                    <Title>{book.title}</Title>
                    <Author>{book.author}</Author>
                </BookInfo>
                <LastHighlight>
                    <Statistic size="mini">
                        <StatisticValue>
                            {dayjs(book.lastHighlights).fromNow()}
                        </StatisticValue>
                        <StatisticLabel>Last highlighted</StatisticLabel>
                    </Statistic>
                </LastHighlight>
                <NumHighlights>
                    <Statistic size="mini">
                        <StatisticValue>{book.numHighlights}</StatisticValue>
                        <StatisticLabel>Highlights</StatisticLabel>
                    </Statistic>
                </NumHighlights>
            </RowGroup>
            <RowGroup>
                <Button
                    style={{ marginRight: '32px' }}
                    onClick={handleExportClick}
                >
                    Export
                </Button>
                <NavigationButton onClick={handleNavigateBook} type="button">
                    <Chevron>
                        <ChevronsRightIcon />
                    </Chevron>
                </NavigationButton>
            </RowGroup>
        </Row>
    );
};

export default BookItem;
