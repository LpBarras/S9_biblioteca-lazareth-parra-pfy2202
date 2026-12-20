import { defineConfig } from 'cypress';
import registrarCobertura from '@cypress/code-coverage/task.js';

export default defineConfig({
  video: false,
  e2e: {
    baseUrl: 'http://127.0.0.1:5173',
    specPattern: 'cypress/e2e/**/*.cy.js',
    setupNodeEvents(on, config) {
      registrarCobertura(on, config);
      return config;
    },
  },
});
