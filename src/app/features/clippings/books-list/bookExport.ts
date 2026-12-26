import type { Quote } from '../types';

type QuoteEntry = [id: string, quote: Quote];

const bookExport = (quotes: QuoteEntry[]) => {
    const element = document.createElement('a');
    const file = new Blob([QuotesString(quotes)], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = `${quotes[0][1].book}_highlights.txt`;
    document.body.appendChild(element); // Required for this to work in FireFox
    element.click();
};

function QuotesString(quotes: QuoteEntry[]) {
    let s = '';
    for (const [, { quote }] of quotes) {
        s += `${quote}\n \n`;
        s += '***\n \n';
    }

    return s;
}

export default bookExport;
