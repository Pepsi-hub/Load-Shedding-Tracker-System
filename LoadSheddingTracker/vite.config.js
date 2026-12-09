import { defineConfig } from 'vite';
import plugin from '@vitejs/plugin-react';

export default defineConfig({
    base: './',
    plugins: [plugin()],
    server: {
        port: 64573,
    }
})