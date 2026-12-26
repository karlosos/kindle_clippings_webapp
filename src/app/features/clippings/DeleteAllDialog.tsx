import React, { useRef } from 'react';
import { Button } from 'semantic-ui-react';

import { useAppSelector } from '../../hooks';
import ModalDialog from '../../layout/dialog/ModalDialog';
import { Description, SectionTitle } from '../../layout/Page.style';
import { Content, DialogButtons } from './DeleteAllDialog.style';

interface DeleteAllDialogProps {
    onConfirm: () => void;
    onClose: () => void;
}

const DeleteAllDialog = ({ onConfirm, onClose }: DeleteAllDialogProps) => {
    const dialogRef = useRef<HTMLDialogElement>(null);
    const count = useAppSelector(
        (state) => Object.keys(state.clippings.quotes).length,
    );

    // Closing through the element lets the browser give focus back to the
    // button that opened the dialog. It then fires onClose, as Escape does.
    const close = () => dialogRef.current?.close();

    return (
        <ModalDialog
            dialogRef={dialogRef}
            role="alertdialog"
            aria-labelledby="delete-all-title"
            aria-describedby="delete-all-description"
            onClose={onClose}
        >
            <Content>
                <SectionTitle id="delete-all-title">
                    Delete all your data?
                </SectionTitle>
                <Description id="delete-all-description">
                    All your books, highlights and favourites will be removed
                    from this browser. If you might need them again, download a
                    backup on the Import page first.
                </Description>
                {/* Cancel comes first, so it gets the focus on open */}
                <DialogButtons>
                    <Button onClick={close}>Cancel</Button>
                    <Button
                        negative
                        onClick={() => {
                            close();
                            onConfirm();
                        }}
                    >
                        Delete {count}{' '}
                        {count === 1 ? 'highlight' : 'highlights'}
                    </Button>
                </DialogButtons>
            </Content>
        </ModalDialog>
    );
};

export default DeleteAllDialog;
