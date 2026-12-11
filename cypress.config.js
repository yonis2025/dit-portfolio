import { defineConfig } from 'cypress'

export default defineConfig({
  video: true,
  videoCompression: 20,
  screenshotOnRunFailure: true,
  viewportWidth: 1440,
  viewportHeight: 900,
  e2e: {
    baseUrl: 'http://localhost:5173',
    supportFile: false,
    defaultCommandTimeout: 15000,
    requestTimeout: 60000,
    responseTimeout: 60000
  }
})
