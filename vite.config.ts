import { defineConfig } from 'vite';

export default defineConfig({
  // Relative assets keep the built app usable inside Capacitor's WebView.
  base: './',
  server: {
    watch: {
      // Large audio files copied into src/assets can be momentarily locked on
      // Windows and crash Vite's watcher (EBUSY). They do not need HMR.
      ignored: ['**/src/assets/**/*.mp3'],
    },
  },
});
