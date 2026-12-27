import type { LucideIcon } from 'lucide-react';
import React, { type ReactNode } from 'react';

import {
    Actions,
    Description,
    IconCircle,
    Title,
    Wrapper,
} from './EmptyState.style';

interface EmptyStateProps {
    icon: LucideIcon;
    title: string;
    description: ReactNode;
    /** Buttons and links that lead out of the empty state. */
    children: ReactNode;
}

const EmptyState = ({
    icon: Icon,
    title,
    description,
    children,
}: EmptyStateProps) => {
    return (
        <Wrapper>
            <IconCircle>
                <Icon size={32} strokeWidth={1.5} />
            </IconCircle>
            <Title>{title}</Title>
            <Description>{description}</Description>
            <Actions>{children}</Actions>
        </Wrapper>
    );
};

export default EmptyState;
