import React, { useState } from 'react';
import { Button } from 'semantic-ui-react';

import { useAppDispatch, useAppSelector } from '../../hooks';
import {
    Buttons,
    Description,
    Row,
    RowText,
    Section,
    SectionTitle,
} from '../../layout/Page.style';
import { clear, selectIsLibraryEmpty } from './clippingsSlice';
import DeleteAllDialog from './DeleteAllDialog';

const DeleteAllData = () => {
    const dispatch = useAppDispatch();
    const isLibraryEmpty = useAppSelector(selectIsLibraryEmpty);
    const [isConfirmOpen, setIsConfirmOpen] = useState(false);

    return (
        <Section>
            <Row>
                <RowText>
                    <SectionTitle>Delete all data</SectionTitle>
                    <Description>
                        Removes all highlights and favourites from this browser.
                        You cannot undo this without a backup.
                    </Description>
                </RowText>
                <Buttons>
                    <Button
                        basic
                        negative
                        disabled={isLibraryEmpty}
                        onClick={() => setIsConfirmOpen(true)}
                    >
                        Delete everything
                    </Button>
                </Buttons>
            </Row>
            {isConfirmOpen && (
                <DeleteAllDialog
                    onConfirm={() => dispatch(clear())}
                    onClose={() => setIsConfirmOpen(false)}
                />
            )}
        </Section>
    );
};

export default DeleteAllData;
