import dayjs from 'dayjs';
import React, { useRef } from 'react';
import { useDropzone } from 'react-dropzone';
import { Button } from 'semantic-ui-react';

import { useAppDispatch, useAppSelector } from '../../../hooks';
import {
    Buttons,
    Description,
    Page,
    PageTitle,
    Row,
    RowText,
    Section,
    SectionTitle,
} from '../../../layout/Page.style';
import { loadState, type SavedState } from '../../../localStorage';
import { concat, loadBackup, selectIsLibraryEmpty } from '../clippingsSlice';
import DeleteAllData from '../DeleteAllData';
import type { Quotes } from '../types';
import DragDropContainer from './DragDropContainer';
import ImportedCount, { type HighlightsStatistics } from './ImportedCount';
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
    const quotes = useAppSelector((state) => state.clippings.quotes);
    const isLibraryEmpty = useAppSelector(selectIsLibraryEmpty);
    const dispatch = useAppDispatch();
    // eslint-disable-next-line no-shadow
    const setQuotes = (quotes: Quotes | undefined) => {
        dispatch(concat(quotes));
    };

    const {
        getRootProps,
        getInputProps,
        isDragActive,
        isDragAccept,
        isDragReject,
    } = useDropzone({
        maxFiles: 1,
        onDropAccepted: ([file]) => parseFile(file, setQuotes),
    });

    const backupImportInput = useRef<HTMLInputElement>(null);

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
        <Page>
            <PageTitle>Import</PageTitle>
            <DragDropContainer
                getRootProps={getRootProps}
                getInputProps={getInputProps}
                isDragActive={isDragActive}
                isDragAccept={isDragAccept}
                isDragReject={isDragReject}
            />
            {!isLibraryEmpty && (
                <ImportedCount highlightsStatistics={quoteStatistics(quotes)} />
            )}
            <Section>
                <Row>
                    <RowText>
                        <SectionTitle>Backup</SectionTitle>
                        <Description>
                            Save all your highlights and favourites to a file,
                            or restore them from one. Restoring replaces
                            everything you have now.
                        </Description>
                    </RowText>
                    <Buttons>
                        <Button
                            positive
                            disabled={isLibraryEmpty}
                            onClick={onBackupButtonClick}
                        >
                            Download backup
                        </Button>
                        <Button onClick={onBackupImportClick}>
                            Restore from backup
                        </Button>
                    </Buttons>
                </Row>
                <input
                    ref={backupImportInput}
                    onChange={onBackupFileChange}
                    style={{ display: 'none' }}
                    type="file"
                    id="my_file"
                />
            </Section>

            <DeleteAllData />
        </Page>
    );
};

export default ImportPage;
