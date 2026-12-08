import {defineConfig} from 'vite';
import react from '@vitejs/plugin-react';
import {cpSync} from 'node:fs';
import {basename} from 'node:path';

export default defineConfig({
  build:{copyPublicDir:false},
  plugins:[react(),{
    name:'miniverso-public-assets',
    writeBundle() {
      // Arquivo legado de um case removido. O pacote estático do Base44 tem limite de 50 MB.
      cpSync('public','dist',{recursive:true,filter:path=>basename(path)!=='video-techbiz.mp4'});
    }
  }]
});
