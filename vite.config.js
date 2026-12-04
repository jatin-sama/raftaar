import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './' lets the build run from any sub-folder or static host.
export default defineConfig({ base: './', plugins: [react()] });
