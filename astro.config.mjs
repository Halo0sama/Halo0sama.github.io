import { defineConfig } from 'astro/config'

export default defineConfig({
  site: 'https://halo0sama.github.io',
  devToolbar: { enabled: false },
  build: { inlineStylesheets: 'never' },
})
