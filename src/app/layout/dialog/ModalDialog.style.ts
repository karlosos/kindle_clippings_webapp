import styled from 'styled-components';

import Colors from '../colors';

export const Dialog = styled.dialog`
    /* the content fills the dialog, so a click on the dialog itself is a click
       on the backdrop */
    padding: 0;
    border: 0;
    border-radius: 8px;
    width: 380px;
    max-width: calc(100vw - 32px);
    color: ${Colors.text};
    box-shadow: 0 8px 40px 0 rgb(34 36 38 / 25%);

    &::backdrop {
        background: rgb(37 56 52 / 45%);
    }
`;
