/* istanbul ignore file */
import React from 'react';
import { createRoot } from 'react-dom/client';
import 'semantic-ui-css/semantic.min.css';

import App from './app/App';
import './index.css';

const container = document.getElementById('root');
if (!container) {
    throw new Error('Missing #root element');
}
const root = createRoot(container);
root.render(
    <React.StrictMode>
        <App />
    </React.StrictMode>,
);
