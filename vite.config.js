import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    // Bind mounts from Windows/macOS into Docker do not emit file events.
    watch: { usePolling: process.env.WATCH_POLLING === 'true' },
  },
});
