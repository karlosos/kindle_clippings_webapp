import React from 'react';

import { ToastContainerStyled } from './Toasts.style';

/** Short messages about what has just happened. Shown with `toast()`. */
const Toasts = () => (
    // The messages have their own close button
    <ToastContainerStyled position="bottom-right" closeButton={false} />
);

export default Toasts;
