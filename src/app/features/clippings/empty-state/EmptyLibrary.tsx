import type { LucideIcon } from 'lucide-react';
import React from 'react';
import { Button } from 'semantic-ui-react';

import useLoadDemo from '../../demo/useLoadDemo';
import EmptyState from './EmptyState';
import EmptyStateLink from './EmptyStateLink';

interface EmptyLibraryProps {
    icon: LucideIcon;
    title: string;
}

/** Shown when nothing has been imported yet. */
const EmptyLibrary = ({ icon, title }: EmptyLibraryProps) => {
    const loadDemo = useLoadDemo();

    return (
        <EmptyState
            icon={icon}
            title={title}
            description={
                <>
                    Connect your Kindle to your computer and import the{' '}
                    <strong>My Clippings.txt</strong> file from its{' '}
                    <strong>documents</strong> folder. Or look around with demo
                    data first.
                </>
            }
        >
            <EmptyStateLink to="/import" sidebarItem="import">
                Import clippings
            </EmptyStateLink>
            <Button onClick={loadDemo}>Load demo data</Button>
        </EmptyState>
    );
};

export default EmptyLibrary;
