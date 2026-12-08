import {defineConfig} from '@playwright/test';
export default defineConfig({
  testDir:'./tests/cloud',
  use:{baseURL:'http://127.0.0.1:4180',viewport:{width:840,height:880}},
  webServer:{command:'npx vite preview --host 127.0.0.1 --port 4180 --strictPort',url:'http://127.0.0.1:4180'}
});
