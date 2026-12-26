/* eslint-disable react/jsx-props-no-spreading */
import React from 'react';
import type { DropzoneState } from 'react-dropzone';

import { DropZone } from './ImportPage.style';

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
            <p>Upload MyClippings.txt file</p>
        </DropZone>
    );
};

export default DragDropContainer;
