import { defineConfig } from 'astro/config';
// No CNAME or production DNS change until migration review is complete.
export default defineConfig({site:process.env.SITE_URL || 'https://jenniferleelowry.github.io',base:process.env.BASE_PATH || '/worththemesskitchen',trailingSlash:'always',output:'static'});
