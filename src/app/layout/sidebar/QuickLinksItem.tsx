import React, { type ReactNode } from 'react';
import { Menu, type MenuItemProps } from 'semantic-ui-react';

import { BookLinkItemStyled, QuickLinksItemStyled } from './Sidebar.style';

interface MenuLinkProps {
    name: string | number;
    handleItemClick: MenuItemProps['onClick'];
    activeItem: string;
    children: ReactNode;
}

export const QuickLinksItem = ({
    name,
    handleItemClick,
    activeItem,
    children,
}: MenuLinkProps) => {
    return (
        <Menu.Item
            name={name.toString()}
            active={activeItem === name.toString()}
            onClick={handleItemClick}
            as="div"
        >
            <QuickLinksItemStyled>{children}</QuickLinksItemStyled>
        </Menu.Item>
    );
};

export const BookLinkItem = ({
    name,
    handleItemClick,
    activeItem,
    children,
}: MenuLinkProps) => {
    return (
        <Menu.Item
            name={name.toString()}
            active={activeItem === name.toString()}
            onClick={handleItemClick}
            as="div"
        >
            <BookLinkItemStyled>{children}</BookLinkItemStyled>
        </Menu.Item>
    );
};
