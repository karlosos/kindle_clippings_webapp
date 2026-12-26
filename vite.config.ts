import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
    // relative paths, because the app is served from a GitHub Pages subfolder
    base: './',
    plugins: [react()],
    // semantic-ui-css has a few invalid selectors. Browsers ignore them, so the
    // minifier should skip them too instead of failing the build.
    css: { lightningcss: { errorRecovery: true } },
    server: { port: 3000 },
    test: {
        environment: 'jsdom',
        globals: true,
        setupFiles: './src/setupTests.js',
        coverage: { include: ['src/**/*.{js,jsx}'] },
    },
});
