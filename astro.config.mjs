import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://www.1thing.org',
  // Keep the same URLs as the Framer site, e.g. /our-work_tracker (no trailing slash)
  trailingSlash: 'never',
  build: { format: 'file' },
});
