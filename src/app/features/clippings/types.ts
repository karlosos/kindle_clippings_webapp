/** A highlight as it is saved in localStorage and in backup files. */
export interface Quote {
    raw: string;
    book: string;
    author: string;
    quote: string;
    location: string;
    time: string;
    favourite: boolean;
    deleted: boolean;
}

/** Saved highlights by their id. */
export type Quotes = Record<string, Quote>;

/** A highlight as it is shown in lists. */
export type Highlight = Omit<Quote, 'raw'> & { id: string };

export interface Book {
    id: number;
    title: string;
    author: string;
    lastHighlights: string;
    numHighlights: number;
}
