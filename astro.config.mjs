import { defineConfig } from 'astro/config';
// Preview defaults remain safe; production values are set through deployment variables.
export default defineConfig({site:process.env.SITE_URL || 'https://jenniferleelowry.github.io',base:process.env.BASE_PATH || '/worththemesskitchen',trailingSlash:'always',output:'static'});
