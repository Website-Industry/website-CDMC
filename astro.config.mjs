import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

// https://astro.build/config
export default defineConfig({
  integrations: [tailwind()],
  output: 'static', // Site 100 % statique (formulaire Notion retiré, contact via WhatsApp)
  site: 'https://cdmc-toulouse.fr',
});

