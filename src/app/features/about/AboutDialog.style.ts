import styled from 'styled-components';

import Colors from '../../layout/colors';

export const Dialog = styled.dialog`
    /* the content fills the dialog, so a click on the dialog itself is a click
       on the backdrop */
    padding: 0;
    border: 0;
    border-radius: 8px;
    width: 380px;
    max-width: calc(100vw - 32px);
    color: ${Colors.text};
    box-shadow: 0 8px 40px 0 rgb(34 36 38 / 25%);

    &::backdrop {
        background: rgb(37 56 52 / 45%);
    }
`;

export const Content = styled.div`
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 16px;
    padding: 32px 32px 24px;
    text-align: center;

    p {
        margin: 0;
    }
`;

export const AppName = styled.h2`
    &&& {
        margin: 0;
        font-family: 'Inter', sans-serif;
        font-size: 20px;
    }
`;

const PlainButton = styled.button`
    display: inline-flex;
    align-items: center;
    gap: 8px;
    border: 0;
    border-radius: 8px;
    background: none;
    color: ${Colors.textLighter};
    font-family: inherit;
    cursor: pointer;

    &:hover {
        background: #f1f6f7;
        color: ${Colors.text};
    }

    &:focus-visible {
        outline: 2px solid #3e5e57;
    }
`;

export const CloseButton = styled(PlainButton)`
    position: absolute;
    top: 12px;
    right: 12px;
    padding: 6px;
`;

export const VersionButton = styled(PlainButton)`
    margin-top: -12px;
    padding: 4px 8px;
    font-size: 14px;
`;

export const Links = styled.div`
    display: flex;
    gap: 24px;

    a {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        color: #3e5e57;
        font-weight: 500;
    }

    a:hover {
        text-decoration: underline;
    }
`;

export const Legal = styled.div`
    width: 100%;
    padding-top: 16px;
    border-top: 1px solid rgba(34, 36, 38, 0.15);
    color: ${Colors.textLighter};
    font-size: 12px;
`;
