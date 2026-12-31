import { defineConfig } from 'cf/config';

export default defineConfig({
  worker: {
    name: 'know-your-cs',
    compatibilityDate: '2026-12-30',
    assets: {
      notFoundHandling: '404-page',
      htmlHandling: 'auto-trailing-slash'
    }
  }
});
