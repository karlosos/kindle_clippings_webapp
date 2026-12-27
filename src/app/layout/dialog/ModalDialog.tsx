import React, {
    type DialogHTMLAttributes,
    type ReactNode,
    type RefObject,
    useEffect,
} from 'react';

import { Dialog } from './ModalDialog.style';

interface ModalDialogProps extends Pick<
    DialogHTMLAttributes<HTMLDialogElement>,
    'role' | 'aria-labelledby' | 'aria-describedby'
> {
    /** Close the dialog with `dialogRef.current.close()`, so focus returns. */
    dialogRef: RefObject<HTMLDialogElement>;
    onClose: () => void;
    children: ReactNode;
}

/** A modal that is open while mounted. Escape and the backdrop close it. */
const ModalDialog = ({
    dialogRef,
    role,
    'aria-labelledby': labelledBy,
    'aria-describedby': describedBy,
    onClose,
    children,
}: ModalDialogProps) => {
    useEffect(() => {
        dialogRef.current?.showModal();
    }, [dialogRef]);

    return (
        <Dialog
            ref={dialogRef}
            role={role}
            aria-labelledby={labelledBy}
            aria-describedby={describedBy}
            onClose={onClose}
            onClick={(e) => {
                if (e.target === e.currentTarget) {
                    e.currentTarget.close();
                }
            }}
        >
            {children}
        </Dialog>
    );
};

export default ModalDialog;
