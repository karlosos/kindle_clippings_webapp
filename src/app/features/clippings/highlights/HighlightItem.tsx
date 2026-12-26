/* eslint-disable react/no-unstable-nested-components */
import copy from 'clipboard-copy';
import {
    BookmarkMinusIcon,
    BookmarkPlusIcon,
    CalendarClockIcon,
    CopyCheckIcon,
    CopyIcon,
    NavigationIcon,
    RotateCwIcon,
    Trash2Icon,
} from 'lucide-react';
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { toast, type ToastContentProps } from 'react-toastify';

import { useAppDispatch } from '../../../hooks';
import bookPath from '../bookPath';
import { toggleDeleted, toggleFavourite } from '../clippingsSlice';
import type { Highlight } from '../types';
import {
    ActionIcon,
    Author,
    BookInfo,
    BookTitle,
    Copy,
    Date,
    Delete,
    Favourite,
    HighlightInfo,
    Item,
    Location,
    Quote,
    UndoLink,
} from './HighlightItem.style';

interface UndoProps extends Partial<Pick<ToastContentProps, 'closeToast'>> {
    action: string;
    onUndo: () => void;
}

// closeToast is passed in by react-toastify
const Undo = ({ action, onUndo, closeToast }: UndoProps) => {
    const handleClick = () => {
        onUndo();
        closeToast?.();
    };

    return (
        <div>
            <h3>
                Highlight {action}{' '}
                <UndoLink onClick={handleClick}>UNDO</UndoLink>
            </h3>
        </div>
    );
};

interface HighlightItemProps {
    highlightInfo: Highlight;
    isBookInfoVisible?: boolean;
}

const HighlightItem = ({
    highlightInfo,
    isBookInfoVisible = false,
}: HighlightItemProps) => {
    const [copied, setCopied] = useState(false);
    const dispatch = useAppDispatch();
    const onCopyClick = () => {
        void copy(highlightInfo.quote);
        setCopied(true);
    };

    useEffect(() => {
        const timer = setTimeout(() => {
            setCopied(false);
        }, 500);
        return () => clearTimeout(timer);
    }, [copied]);

    const onLikeClick = () => {
        dispatch(toggleFavourite(highlightInfo.id));
    };

    const onDeleteClick = () => {
        dispatch(toggleDeleted(highlightInfo.id));
        if (highlightInfo.deleted) {
            toast(<Undo action="Restored" onUndo={onUndoDeleteClick} />);
        } else {
            toast(<Undo action="Deleted" onUndo={onUndoDeleteClick} />);
        }
    };

    const onUndoDeleteClick = () => {
        dispatch(toggleDeleted(highlightInfo.id));
    };

    return (
        <Item>
            {isBookInfoVisible && (
                <BookInfo>
                    <Link to={bookPath(highlightInfo.book)}>
                        <BookTitle>{highlightInfo.book}</BookTitle>
                    </Link>
                    <Author>{highlightInfo.author}</Author>
                </BookInfo>
            )}
            <Quote>{highlightInfo.quote}</Quote>
            <HighlightInfo>
                <Favourite onClick={onLikeClick}>
                    {highlightInfo.favourite === false ? (
                        <>
                            <ActionIcon>
                                <BookmarkPlusIcon size={16} />
                            </ActionIcon>
                            Like
                        </>
                    ) : (
                        <>
                            <ActionIcon>
                                <BookmarkMinusIcon size={16} />
                            </ActionIcon>
                            Unlike
                        </>
                    )}
                </Favourite>
                <Delete onClick={onDeleteClick}>
                    {highlightInfo.deleted === false ? (
                        <>
                            <ActionIcon>
                                <Trash2Icon size={16} />
                            </ActionIcon>
                            Delete
                        </>
                    ) : (
                        <>
                            <ActionIcon>
                                <RotateCwIcon size={16} name="redo" />
                            </ActionIcon>
                            Restore
                        </>
                    )}
                </Delete>
                <Date>
                    <ActionIcon>
                        <CalendarClockIcon size={16} />
                    </ActionIcon>
                    {highlightInfo.time}
                </Date>
                {/* // TODO: remove this check and fix location on new kindle */}
                {highlightInfo.location !== 'location' && (
                    <Location>
                        <ActionIcon>
                            <NavigationIcon size={16} />
                        </ActionIcon>
                        {highlightInfo.location}
                    </Location>
                )}
                <Copy onClick={onCopyClick}>
                    <ActionIcon>
                        {copied ? (
                            <CopyCheckIcon size={16} />
                        ) : (
                            <CopyIcon size={16} />
                        )}
                    </ActionIcon>
                    {copied ? 'Copied!' : 'Copy'}
                </Copy>
            </HighlightInfo>
        </Item>
    );
};

export default HighlightItem;
