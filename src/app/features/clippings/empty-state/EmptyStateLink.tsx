import React, { type ReactNode } from 'react';
import { Link } from 'react-router-dom';

import { useAppDispatch } from '../../../hooks';
import { setActiveSidebarItem } from '../../../layout/sidebar/sidebarSlice';

interface EmptyStateLinkProps {
    to: string;
    /** Name of the sidebar item that belongs to the linked page. */
    sidebarItem: string;
    children: ReactNode;
}

/** A link to another page that looks like the primary button. */
const EmptyStateLink = ({ to, sidebarItem, children }: EmptyStateLinkProps) => {
    const dispatch = useAppDispatch();

    return (
        <Link
            to={to}
            className="ui positive button"
            onClick={() => dispatch(setActiveSidebarItem(sidebarItem))}
        >
            {children}
        </Link>
    );
};

export default EmptyStateLink;
