import styled from 'styled-components';

import Colors from './colors';

/** Content of a page with text and settings. */
export const Page = styled.div`
    padding: 22px 16px 32px 0;
    color: ${Colors.text};
`;

export const PageTitle = styled.h1`
    &&& {
        margin: 5px 0 16px;
        color: ${Colors.text};
        font-size: 22px;
    }
`;

/** Text on the left and its buttons on the right, stacked when space is tight. */
export const Row = styled.div`
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 16px 32px;
`;

export const RowText = styled.div`
    flex: 1 1 280px;
    max-width: 640px;
`;

export const Section = styled.section`
    margin-top: 32px;
    padding-top: 24px;
    border-top: 1px solid #e5e5e5;
`;

export const SectionTitle = styled.h2`
    &&& {
        margin: 0 0 4px;
        color: ${Colors.text};
        font-family: 'Inter', sans-serif;
        font-size: 16px;
    }
`;

export const Description = styled.p`
    &&& {
        margin: 0;
        color: ${Colors.textLighter};
    }
`;

export const Buttons = styled.div`
    display: flex;
    flex-wrap: wrap;
    gap: 8px;

    && > .button {
        margin: 0;
    }
`;
