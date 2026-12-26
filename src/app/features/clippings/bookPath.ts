/** Path to the highlights of a book. Titles can contain `?`, `#`, `/` or `%`. */
const bookPath = (title: string) => `/highlights/${encodeURIComponent(title)}`;

export default bookPath;
