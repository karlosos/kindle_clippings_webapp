import styled from 'styled-components';

import Colors from '../../../layout/colors';

interface DropZoneProps {
    $isDragActive: boolean;
    $isDragAccept: boolean;
    $isDragReject: boolean;
}

const getColorDropZoneBorderColor = (props: DropZoneProps) => {
    if (props.$isDragAccept) {
        return '#00e676';
    }
    if (props.$isDragReject) {
        return '#ff1744';
    }
    if (props.$isDragActive) {
        return '#2196f3';
    }
    return '#d0d9db';
};

export const DropZone = styled.div<DropZoneProps>`
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 32px 20px;
    border: 2px dashed ${(props) => getColorDropZoneBorderColor(props)};
    border-radius: 8px;
    background-color: #fafafa;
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
