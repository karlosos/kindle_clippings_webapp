import { ToastContainer } from 'react-toastify';
import styled from 'styled-components';

import Colors from '../colors';

export const ToastContainerStyled = styled(ToastContainer)`
    &&& {
        --toastify-font-family: 'Inter', sans-serif;
        --toastify-color-light: ${Colors.text};
        --toastify-text-color-light: ${Colors.textOnDark};
        --toastify-color-progress-light: ${Colors.accentOnDark};
        --toastify-toast-min-height: 0;
        --toastify-toast-padding: 10px 10px 13px 16px;
        --toastify-toast-bd-radius: 8px;
        --toastify-toast-shadow: 0 8px 24px 0 rgb(34 36 38 / 25%);
        /* clears the pagination at the bottom of the lists */
        --toastify-toast-bottom: 80px;
        --toastify-toast-right: 28px;
    }

    && .Toastify__progress-bar--wrp {
        height: 3px;
    }
`;
