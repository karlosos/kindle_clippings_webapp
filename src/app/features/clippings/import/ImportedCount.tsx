import { CircleCheckIcon } from 'lucide-react';
import React from 'react';

import { ImportedCountWrapper } from './ImportedCount.style';

export interface HighlightsStatistics {
    numHighlights: number;
    numBooks: number;
}

interface ImportedCountProps {
    highlightsStatistics: HighlightsStatistics;
}

const withUnit = (count: number, unit: string) =>
    `${count} ${unit}${count === 1 ? '' : 's'}`;

const ImportedCount = ({
    highlightsStatistics: { numHighlights, numBooks },
}: ImportedCountProps) => {
    return (
        <ImportedCountWrapper>
            <CircleCheckIcon size={16} />
            <span>
                You have imported{' '}
                <strong>{withUnit(numHighlights, 'highlight')}</strong> from{' '}
                <strong>{withUnit(numBooks, 'book')}</strong>
            </span>
        </ImportedCountWrapper>
    );
};

export default ImportedCount;
