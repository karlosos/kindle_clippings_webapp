import styled from 'styled-components';

import Colors from '../../../layout/colors';

interface DropZoneProps {
    $isDragActive: boolean;
    $isDragReject: boolean;
}

const getColorDropZoneBorderColor = (props: DropZoneProps) => {
    if (props.$isDragReject) {
        return Colors.danger;
    }
    if (props.$isDragActive) {
        return Colors.accent;
    }
    return Colors.border;
};

export const DropZone = styled.div<DropZoneProps>`
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 32px 20px;
    border: 2px dashed ${(props) => getColorDropZoneBorderColor(props)};
    border-radius: 8px;
    background-color: ${(props) =>
        props.$isDragActive ? Colors.backgroundTinted : '#fafafa'};
    color: #3e5e57;
    text-align: center;
    cursor: pointer;
    transition:
        border-color 0.24s ease-in-out,
        background-color 0.24s ease-in-out;

    &:hover {
        ${(props) => !props.$isDragActive && 'border-color: #3e5e57;'}
        background-color: #f1f6f7;
    }

    &:focus-visible {
        outline: 2px solid #3e5e57;
        outline-offset: 2px;
    }
`;

export const DropZoneTitle = styled.div`
    margin-top: 12px;
    color: ${Colors.text};
    font-size: 16px;
    font-weight: 600;
`;

export const DropZoneHint = styled.div`
    margin-top: 4px;
    color: ${Colors.textLighter};
`;
