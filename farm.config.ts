import { existsSync } from 'node:fs';
import { type DevServerMiddleware, type JsPlugin, defineConfig } from '@farmfe/core';
import { GET as getQuote } from './api/quote';

// Vercel serves api/ in production. This runs the same handler for `bun start`.
const api: DevServerMiddleware = () => {
  if (existsSync('.env')) process.loadEnvFile('.env');

  return async (req, res, next) => {
    if (req.url !== '/api/quote') return next();
    const response = await getQuote();
    res.writeHead(response.status, Object.fromEntries(response.headers));
    res.end(await response.text());
  };
};

// Farm's dev server hands out any file in this folder, .env included, and listens
// on the whole network even when server.host is set. This keeps it on localhost.
const localOnly: JsPlugin = {
  name: 'local-only',
  configResolved({ server }) {
    if (server) server.hostname = { name: 'localhost', host: 'localhost' };
  }
};

export default defineConfig({
  plugins: ['@farmfe/plugin-react', localOnly],
  // Farm copies every env var with this prefix into the public bundle, whether
  // or not any code uses it. The default would also match FARM_ and VITE_.
  envPrefix: 'PUBLIC_',
  server: { middlewares: [api] }
});
