import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// Unknown paths get the app's not-found view with a real 404 status:
// Cloudflare Pages and NGINX serve this copy of index.html for them.
const notFoundPage = () => ({
  enforce: 'post',
  generateBundle(_options, bundle) {
    const index = bundle['index.html'];
    if (index?.type !== 'asset') {
      return;
    }

    // eslint-disable-next-line unicorn/no-this-outside-of-class -- Rollup passes the plugin context as `this`
    this.emitFile({
      fileName: '404.html',
      source: String(index.source).replace(
        '<meta name="robots" content="index, follow" />',
        '<meta name="robots" content="noindex" />',
      ),
      type: 'asset',
    });
  },
  name: 'not-found-page',
});

export default function config() {
  return defineConfig({
    plugins: [react(), notFoundPage()],
  });
}
