import copy from 'clipboard-copy';
import {
    BugIcon,
    CodeIcon,
    CopyCheckIcon,
    CopyIcon,
    XIcon,
} from 'lucide-react';
import React, { useEffect, useRef, useState } from 'react';

import {
    AppName,
    CloseButton,
    Content,
    Dialog,
    Legal,
    Links,
    VersionButton,
} from './AboutDialog.style';

const REPOSITORY_URL = 'https://github.com/karlosos/kindle_clippings_webapp';

interface AboutDialogProps {
    onClose: () => void;
}

const AboutDialog = ({ onClose }: AboutDialogProps) => {
    const dialogRef = useRef<HTMLDialogElement>(null);
    const [copied, setCopied] = useState(false);

    useEffect(() => {
        dialogRef.current?.showModal();
    }, []);

    // Closing through the element lets the browser give focus back to the
    // button that opened the dialog. It then fires onClose, as Escape does.
    const close = () => dialogRef.current?.close();

    const handleCopyVersion = async () => {
        await copy(__APP_VERSION__);
        setCopied(true);
    };

    return (
        <Dialog
            ref={dialogRef}
            aria-labelledby="about-title"
            onClose={onClose}
            onClick={(e) => {
                if (e.target === e.currentTarget) {
                    close();
                }
            }}
        >
            <Content>
                <CloseButton type="button" aria-label="Close" onClick={close}>
                    <XIcon size={18} />
                </CloseButton>
                <img src="./favicon.svg" width="72" height="72" alt="" />
                <AppName id="about-title">Kindle Clippings Manager</AppName>
                <VersionButton
                    type="button"
                    title="Copy version"
                    onClick={() => void handleCopyVersion()}
                >
                    Version {__APP_VERSION__}
                    {copied ? (
                        <CopyCheckIcon size={14} aria-label="Copied" />
                    ) : (
                        <CopyIcon size={14} aria-hidden />
                    )}
                </VersionButton>
                <p>
                    Browse your Kindle clippings without hassle. No account
                    needed: your highlights stay in this browser.
                </p>
                <Links>
                    <a href={REPOSITORY_URL} target="_blank" rel="noreferrer">
                        <CodeIcon size={16} /> Source code
                    </a>
                    <a
                        href={`${REPOSITORY_URL}/issues`}
                        target="_blank"
                        rel="noreferrer"
                    >
                        <BugIcon size={16} /> Report an issue
                    </a>
                </Links>
                <Legal>
                    <p>© 2021–{__BUILD_YEAR__} Karol Dzialowski</p>
                    <p>
                        Kindle is a trademark of Amazon.com, Inc. This app is
                        not affiliated with Amazon.
                    </p>
                </Legal>
            </Content>
        </Dialog>
    );
};

export default AboutDialog;
