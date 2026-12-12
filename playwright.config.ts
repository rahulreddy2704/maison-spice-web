import { defineConfig, devices } from '@playwright/test';

// Dedicated port with --strictPort: tests must never run against some other server already on 4321.
const PORT = 4330;

export default defineConfig({
  testDir: './tests',
  use: { baseURL: `http://localhost:${PORT}` },
  webServer: {
    command: `npm run build && npm run preview -- --port ${PORT} --strictPort`,
    url: `http://localhost:${PORT}`,
    reuseExistingServer: false,
    timeout: 120_000,
  },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'] } },
    { name: 'mobile', use: { ...devices['Pixel 7'] } },
  ],
});
