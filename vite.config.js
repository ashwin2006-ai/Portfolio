import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig, loadEnv } from 'vite';
import contactHandler from './api/contact.js';
import { validateServerEnv } from './server/contactService.js';

function syncServerEnv(mode) {
  const loaded = loadEnv(mode, process.cwd(), '');
  for (const key of ['RESEND_API_KEY', 'CONTACT_EMAIL', 'FROM_EMAIL']) {
    if (loaded[key]) {
      process.env[key] = loaded[key];
    }
  }
}

function localContactApiPlugin(mode) {
  const logEnvStatus = () => {
    syncServerEnv(mode);
    const check = validateServerEnv(process.env);
    if (!check.valid) {
      console.warn(
        `[contact-api] Server email delivery unconfigured (missing: ${check.missing.join(', ')}). Copy .env.example to .env with real Resend credentials.`
      );
    }
  };

  const attachMiddleware = (middlewares) => {
    middlewares.use('/api/contact', async (req, res) => {
      syncServerEnv(mode);
      await contactHandler(req, res);
    });
  };

  return {
    name: 'local-contact-api',
    configureServer(server) {
      logEnvStatus();
      attachMiddleware(server.middlewares);
    },
    configurePreviewServer(server) {
      logEnvStatus();
      attachMiddleware(server.middlewares);
    },
  };
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => ({
  plugins: [react(), tailwindcss(), localContactApiPlugin(mode)],
  server: {
    host: true,
    port: 5173,
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/framer-motion')) {
            return 'vendor-motion';
          }
          if (
            id.includes('node_modules/react-router') ||
            id.includes('node_modules/react-dom') ||
            id.includes('node_modules/react/')
          ) {
            return 'vendor-react';
          }
          if (id.includes('node_modules/lucide-react')) {
            return 'vendor-icons';
          }
          return undefined;
        },
      },
    },
  },
}));
