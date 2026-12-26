import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Relative base so the built site works from a GitHub Pages sub-path
// such as /EMI-Real-Cost-Calculator/ without any server rewrites.
export default defineConfig({
  plugins: [react()],
  base: './',
});
