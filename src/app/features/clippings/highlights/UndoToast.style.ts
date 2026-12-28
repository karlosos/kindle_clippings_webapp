import styled from 'styled-components';

import Colors from '../../../layout/colors';

export const Wrapper = styled.div`
    display: flex;
    flex: 1;
    align-items: center;
    gap: 10px;
    font-size: 14px;
`;

export const Message = styled.span`
    flex: 1;
`;

const ToastButton = styled.button`
    display: flex;
    align-items: center;
    padding: 6px;
    border: 0;
    border-radius: 4px;
    background: none;
    color: ${Colors.textOnDark};
    font-family: inherit;
    cursor: pointer;

    &:hover {
        background: ${Colors.accent};
    }

    &:focus-visible {
        outline: 2px solid ${Colors.accentOnDark};
    }
`;

export const UndoButton = styled(ToastButton)`
    padding: 6px 10px;
    color: ${Colors.accentOnDark};
    font-weight: 600;
`;

export const CloseButton = styled(ToastButton)`
    margin-left: -6px;
`;
