import { RotateCwIcon, Trash2Icon, XIcon } from 'lucide-react';
import React from 'react';
import type { ToastContentProps } from 'react-toastify';

import { CloseButton, Message, UndoButton, Wrapper } from './UndoToast.style';

interface UndoToastProps extends Partial<
    Pick<ToastContentProps, 'closeToast'>
> {
    action: 'deleted' | 'restored';
    onUndo: () => void;
}

/** closeToast is passed in by react-toastify. */
const UndoToast = ({ action, onUndo, closeToast }: UndoToastProps) => {
    const Icon = action === 'deleted' ? Trash2Icon : RotateCwIcon;

    const handleUndoClick = () => {
        onUndo();
        closeToast?.();
    };

    return (
        <Wrapper>
            <Icon size={16} aria-hidden />
            <Message>Highlight {action}</Message>
            <UndoButton type="button" onClick={handleUndoClick}>
                Undo
            </UndoButton>
            <CloseButton
                type="button"
                aria-label="Close"
                onClick={() => closeToast?.()}
            >
                <XIcon size={16} />
            </CloseButton>
        </Wrapper>
    );
};

export default UndoToast;
