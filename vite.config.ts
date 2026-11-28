import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// The same setup Appsolvo builds the site with.
export default defineConfig({
  plugins: [react(), tailwindcss()],
});
