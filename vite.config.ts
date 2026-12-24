import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
    plugins: [react()],
    base: '/zod-issue-1/',
    resolve: {
        tsconfigPaths: true,
    },
    server: {
        host: '0.0.0.0',
    },
});
