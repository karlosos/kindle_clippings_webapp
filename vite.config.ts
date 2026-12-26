import react from '@vitejs/plugin-react';
import { defineConfig, lazyPlugins } from 'vite-plus';

import { getAppVersion } from './appVersion.ts';

export default defineConfig({
    staged: {
        '*': 'vp check --fix',
    },
    lint: {
        plugins: [
            'eslint',
            'typescript',
            'unicorn',
            'oxc',
            'import',
            'react',
            'jsx-a11y',
            'vitest',
        ],
        jsPlugins: [
            { name: 'vite-plus', specifier: 'vite-plus/oxlint-plugin' },
        ],
        options: { typeAware: true, typeCheck: true },
        categories: { correctness: 'error' },
        env: { browser: true, es2024: true, 'vitest/globals': true },
        ignorePatterns: ['dist/**', 'build/**', 'coverage/**'],
        rules: {
            'typescript/no-explicit-any': 'error',
            'react/rules-of-hooks': 'error',
            'react/exhaustive-deps': 'error',
            'react/refs': 'error',
            'react/set-state-in-effect': 'error',
            'react/static-components': 'error',
            'vite-plus/prefer-vite-plus-imports': 'error',
            'vite-plus/vitest-matcher-types': 'error',
        },
    },
    fmt: {
        printWidth: 80,
        tabWidth: 4,
        trailingComma: 'all',
        singleQuote: true,
        semi: true,
        sortPackageJson: false,
        // No 'style' group: stylesheets must stay in place, because moving them
        // changes which rules win (semantic-ui-css has to load before ours).
        sortImports: {
            groups: [
                ['builtin', 'external', 'internal', 'subpath'],
                ['parent', 'sibling', 'index', 'unknown'],
            ],
        },
        ignorePatterns: ['dist/**', 'build/**', 'coverage/**', '.github/**'],
    },
    // relative paths, because the app is served from a GitHub Pages subfolder
    base: './',
    plugins: lazyPlugins(() => [react()]),
    // semantic-ui-css has a few invalid selectors. Browsers ignore them, so the
    // minifier should skip them too instead of failing the build.
    css: { lightningcss: { errorRecovery: true } },
    define: {
        __APP_VERSION__: JSON.stringify(getAppVersion()),
        __BUILD_YEAR__: new Date().getFullYear(),
    },
    server: { port: 3000 },
    test: {
        environment: 'jsdom',
        globals: true,
        setupFiles: './src/setupTests.ts',
        coverage: {
            include: ['src/**/*.{ts,tsx}'],
            reporter: ['text', 'html', 'lcov'],
        },
    },
});
