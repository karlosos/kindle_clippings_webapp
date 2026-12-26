import Fuse from 'fuse.js';
import { throttle } from 'lodash';
import { BookIcon } from 'lucide-react';
import React, { useEffect, useMemo, useRef, useState } from 'react';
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

    const fuse = useRef(
        new Fuse(books, {
            includeScore: true,
            keys: ['title', 'author'],
        }),
    );

    const [searchData, setSearchData] = useState(initialData(books));

    useEffect(() => {
        setSearchData(initialData(books));
        fuse.current = new Fuse(books, {
            includeScore: true,
            keys: ['title', 'author'],
        });
    }, [books]);

    // eslint-disable-next-line no-shadow
    const searchBooks = (query: string, books: Book[]) => {
        // Books were old because we used Memo!
        // To have the most recent books props we need to pass them as an argument
        // or probably store them in ref
        if (!query) {
            setSearchData(initialData(books));
            return;
        }

        const result = fuse.current.search(query);
        setSearchData(result);
    };

    const throttledSearch = useMemo(() => throttle(searchBooks, 300), []);

    return (
        <BooksSectionWrapper>
            <BooksSectionMenu>
                <Menu.Item key="searchInput" className="search">
                    <Input
                        icon={{ name: 'search', circular: true, link: true }}
                        placeholder="Search book"
                        onChange={(e) => throttledSearch(e.target.value, books)}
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
