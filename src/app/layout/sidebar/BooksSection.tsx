import Fuse from 'fuse.js';
import { throttle } from 'lodash';
import { BookIcon } from 'lucide-react';
import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Input, Menu, type MenuItemProps } from 'semantic-ui-react';

import type { Book } from '../../features/clippings/types';
import { useAppSelector } from '../../hooks';
import { BookLinkItem } from './QuickLinksItem';
import {
    BooksList,
    BooksSectionMenu,
    BooksSectionWrapper,
} from './Sidebar.style';

interface SearchItem {
    item: Book;
}

const initialData = (books: Book[]): SearchItem[] =>
    books.slice(0, 5).map((book) => ({ item: book }));

interface BooksSectionProps {
    handleItemClick: MenuItemProps['onClick'];
    activeItem: string;
}

const BooksSection = ({ handleItemClick, activeItem }: BooksSectionProps) => {
    const books = useAppSelector((state) => state.clippings.books);

    const [query, setQuery] = useState('');
    const throttledSetQuery = useMemo(() => throttle(setQuery, 300), []);

    const fuse = useMemo(
        () =>
            new Fuse(books, { includeScore: true, keys: ['title', 'author'] }),
        [books],
    );
    const searchData = useMemo(
        () => (query ? fuse.search(query) : initialData(books)),
        [query, fuse, books],
    );

    return (
        <BooksSectionWrapper>
            <BooksSectionMenu>
                <Menu.Item key="searchInput" className="search">
                    <Input
                        icon={{ name: 'search', circular: true, link: true }}
                        placeholder="Search book"
                        onChange={(e) => throttledSetQuery(e.target.value)}
                    />
                </Menu.Item>
                <BooksList>
                    {searchData.map((searchItem) => {
                        const book = searchItem.item;

                        return (
                            <Link
                                to={`/highlights/${book.title}`}
                                key={book.id}
                            >
                                <BookLinkItem
                                    name={book.id}
                                    handleItemClick={handleItemClick}
                                    activeItem={activeItem}
                                >
                                    <div>
                                        <BookIcon size={14} />
                                    </div>
                                    {book.title}
                                </BookLinkItem>
                            </Link>
                        );
                    })}
                </BooksList>
            </BooksSectionMenu>
        </BooksSectionWrapper>
    );
};

export default BooksSection;
