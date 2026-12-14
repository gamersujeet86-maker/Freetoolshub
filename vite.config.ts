import fs from 'fs';
import path from 'path';
import {defineConfig, type Plugin} from 'vite';

const STATIC_DIRS = ['assets', 'tools', 'guides', 'pages'];
const STATIC_FILES = ['404.html', 'robots.txt', 'sitemap.xml', 'manifest.json', 'ads.txt', 'favicon.svg'];

function staticMultiPagePlugin(): Plugin {
  return {
    name: 'freetoolshub-static-mpa',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const rawUrl = req.url || '/';
        const pathname = rawUrl.split('?')[0];

        if (pathname.startsWith('/@') || pathname.startsWith('/__')) {
          return next();
        }

        const safePath = path.normalize(pathname).replace(/^(\.\.[/\\])+/, '');
        const absPath = path.join(__dirname, safePath);

        if (fs.existsSync(absPath) && fs.statSync(absPath).isDirectory()) {
          const idx = path.join(absPath, 'index.html');
          if (fs.existsSync(idx)) {
            res.setHeader('Content-Type', 'text/html; charset=utf-8');
            res.end(fs.readFileSync(idx, 'utf-8'));
            return;
          }
        }

        if (fs.existsSync(absPath) && fs.statSync(absPath).isFile()) {
          return next();
        }

        const notFoundPage = path.join(__dirname, '404.html');
        if (fs.existsSync(notFoundPage)) {
          res.statusCode = 404;
          res.setHeader('Content-Type', 'text/html; charset=utf-8');
          res.end(fs.readFileSync(notFoundPage, 'utf-8'));
          return;
        }
        next();
      });
    },
    closeBundle(error?: Error): void {
      if (error) return;
      const distDir = path.resolve(__dirname, 'dist');
      if (!fs.existsSync(distDir)) return;

      for (const dir of STATIC_DIRS) {
        const src = path.resolve(__dirname, dir);
        const dest = path.resolve(distDir, dir);
        if (fs.existsSync(src)) {
          fs.cpSync(src, dest, {recursive: true, force: true});
        }
      }

      for (const file of STATIC_FILES) {
        const src = path.resolve(__dirname, file);
        const dest = path.resolve(distDir, file);
        if (fs.existsSync(src)) {
          fs.copyFileSync(src, dest);
        }
      }
    },
  };
}

export default defineConfig(() => ({
  base: './',
  appType: 'mpa' as const,
  plugins: [staticMultiPagePlugin()],
  build: {
    rollupOptions: {
      input: {
        main: path.resolve(__dirname, 'index.html'),
      },
    },
  },
  server: {
    hmr: process.env.DISABLE_HMR !== 'true',
    watch: process.env.DISABLE_HMR === 'true' ? null : {},
  },
}));
