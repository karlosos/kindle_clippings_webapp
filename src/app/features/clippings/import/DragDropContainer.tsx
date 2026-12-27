/* eslint-disable react/jsx-props-no-spreading */
import { FileUpIcon } from 'lucide-react';
import React from 'react';
import type { DropzoneState } from 'react-dropzone';

import { DropZone, DropZoneHint, DropZoneTitle } from './ImportPage.style';

type DragDropContainerProps = Pick<
    DropzoneState,
    | 'getRootProps'
    | 'getInputProps'
    | 'isDragActive'
    | 'isDragAccept'
    | 'isDragReject'
>;

const DragDropContainer = ({
    getRootProps,
    getInputProps,
    isDragActive,
    isDragAccept,
    isDragReject,
}: DragDropContainerProps) => {
    return (
        <DropZone
            $isDragActive={isDragActive}
            $isDragAccept={isDragAccept}
            $isDragReject={isDragReject}
            {...getRootProps()}
        >
            <input {...getInputProps()} />
            <FileUpIcon size={32} strokeWidth={1.5} />
            <DropZoneTitle>
                Drop My Clippings.txt here, or click to choose it
            </DropZoneTitle>
            <DropZoneHint>
                The file is in the documents folder on your Kindle.
            </DropZoneHint>
        </DropZone>
    );
};

export default DragDropContainer;
