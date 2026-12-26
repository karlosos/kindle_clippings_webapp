import dayjs from 'dayjs';
import React, { useEffect, useRef } from 'react';
import { useDropzone } from 'react-dropzone';
import { Button } from 'semantic-ui-react';

import { useAppDispatch, useAppSelector } from '../../../hooks';
import { loadState, type SavedState } from '../../../localStorage';
import { clear, concat, loadBackup } from '../clippingsSlice';
import type { Quotes } from '../types';
import DragDropContainer from './DragDropContainer';
import ImportedCount, { type HighlightsStatistics } from './ImportedCount';
import { HeaderStyled, Wrapper } from './ImportPage.style';
import { parseFile } from './parseClippings';

const quoteStatistics = (quotes: Quotes): HighlightsStatistics => {
    const quotesEntries = Object.entries(quotes);
    const books = [...new Set(quotesEntries.map((quote) => quote[1].book))];

    return {
        numHighlights: quotesEntries.length,
        numBooks: books.length,
    };
};

const ImportPage = () => {
    const {
        acceptedFiles,
        getRootProps,
        getInputProps,
        isDragActive,
        isDragAccept,
        isDragReject,
    } = useDropzone({ maxFiles: 1 });

    const quotes = useAppSelector((state) => state.clippings.quotes);
    const dispatch = useAppDispatch();
    // eslint-disable-next-line no-shadow
    const setQuotes = (quotes: Quotes | undefined) => {
        dispatch(concat(quotes));
    };

    const backupImportInput = useRef<HTMLInputElement>(null);

    useEffect(() => {
        if (acceptedFiles.length > 0) {
            const file = acceptedFiles[0];
            parseFile(file, setQuotes);
        }
    }, [acceptedFiles]);

    const onClearButtonClick = () => {
        dispatch(clear());
    };

    const onBackupButtonClick = () => {
        const appState = loadState();

        const element = document.createElement('a');
        const file = new Blob([JSON.stringify(appState)], {
            type: 'text/plain',
        });
        element.href = URL.createObjectURL(file);
        element.download = `clippings_backup_${dayjs().format(
            'YYYY-MM-DDTHH:mm:ss',
        )}.txt`;
        document.body.appendChild(element); // Required for this to work in FireFox
        element.click();
    };

    const onBackupImportClick = () => {
        backupImportInput.current?.click();
    };

    const onBackupFileChange = () => {
        const input = backupImportInput.current;
        const file = input?.files?.[0];
        if (!file) {
            return;
        }

        const reader = new FileReader();
        reader.onload = () => {
            // readAsText always gives a string
            const obj = JSON.parse(reader.result as string) as SavedState;
            // eslint-disable-next-line
            const quotes = obj.clippings.quotes;
            dispatch(loadBackup(quotes));
            input.value = '';
        };
        reader.readAsText(file);
    };

    return (
        <Wrapper>
            <HeaderStyled as="h1">Import</HeaderStyled>
            <DragDropContainer
                getRootProps={getRootProps}
                getInputProps={getInputProps}
                isDragActive={isDragActive}
                isDragAccept={isDragAccept}
                isDragReject={isDragReject}
            />
            {quotes !== undefined && (
                <ImportedCount highlightsStatistics={quoteStatistics(quotes)} />
            )}
            <HeaderStyled as="h1">Backup</HeaderStyled>
            <p>If you want to backup/export all data to .json file.</p>
            <Button positive onClick={onBackupButtonClick}>
                Backup
            </Button>
            <Button onClick={onBackupImportClick}>Import backup</Button>
            <input
                ref={backupImportInput}
                onChange={onBackupFileChange}
                style={{ display: 'none' }}
                type="file"
                id="my_file"
            />

            <HeaderStyled as="h1">Delete all data</HeaderStyled>
            <p>
                If you want to delete all local data. This will remove all
                highlights, favourites, etc. There is no going back if you do
                not have a backup.
            </p>
            <Button negative onClick={onClearButtonClick}>
                Delete everything
            </Button>
        </Wrapper>
    );
};

export default ImportPage;
