import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://kaviyarsan2004.github.io',
  output: 'static',
  trailingSlash: 'always',
  devToolbar: { enabled: false },
  redirects: {
    '/mywork': '/work/',
    '/mywriting': '/certifications/',
    '/projects/clean-energy-siting': '/research/clean-energy-siting/',
    '/projects/crm': '/work/',
  },
});
