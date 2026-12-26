import styled from 'styled-components';

import Colors from '../../../layout/colors';

export const Wrapper = styled.section`
    box-sizing: border-box;
    min-height: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 32px 16px;
    text-align: center;
`;

export const IconCircle = styled.div`
    display: flex;
    align-items: center;
    justify-content: center;
    width: 72px;
    height: 72px;
    margin-bottom: 20px;
    border-radius: 50%;
    background: #f1f6f7;
    color: #3e5e57;
`;

export const Title = styled.h2`
    &&& {
        margin: 0 0 8px;
        color: ${Colors.text};
        font-family: 'Inter', sans-serif;
        font-size: 20px;
    }
`;

export const Description = styled.p`
    max-width: 420px;
    margin: 0;
    color: ${Colors.textLighter};

    /* keeps file names on one line */
    strong {
        white-space: nowrap;
    }
`;

export const Actions = styled.div`
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 8px;
    margin-top: 24px;

    && > .button {
        margin: 0;
    }
`;
