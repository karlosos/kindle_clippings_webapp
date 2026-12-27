import { LibraryBigIcon } from 'lucide-react';
import React, { useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Pagination, type PaginationProps } from 'semantic-ui-react';

import { useAppSelector } from '../../../hooks';
import EmptyLibrary from '../empty-state/EmptyLibrary';
import BookItem from './BookItem';
import { BooksContainer, PaginationWrapper, Wrapper } from './BooksList.style';

const BooksList = () => {
    const wrapperRef = useRef<HTMLDivElement>(null);

    const books = useAppSelector((state) => state.clippings.books);

    const [searchParams, setSearchParams] = useSearchParams();
    const page = Number(searchParams.get('page') ?? 1);

    const itemsPerPage = 20;
    const numPages = Math.ceil(books.length / itemsPerPage);
    const booksFiltered = books.slice(
        (page - 1) * itemsPerPage,
        page * itemsPerPage,
    );

    const handlePaginationChange = (
        _event: unknown,
        { activePage }: PaginationProps,
    ) => {
        setSearchParams({
            page: String(activePage),
        });
        wrapperRef.current?.scrollTo(0, 0);
    };

    if (books.length === 0) {
        return <EmptyLibrary icon={LibraryBigIcon} title="No books yet" />;
    }

    return (
        <Wrapper ref={wrapperRef}>
            <BooksContainer data-testid="books-list">
                {booksFiltered.map((book) => (
                    <BookItem key={book.id} book={book} page={page} />
                ))}
            </BooksContainer>
            <PaginationWrapper>
                <Pagination
                    activePage={page}
                    onPageChange={handlePaginationChange}
                    totalPages={numPages}
                />
            </PaginationWrapper>
        </Wrapper>
    );
};

export default BooksList;
