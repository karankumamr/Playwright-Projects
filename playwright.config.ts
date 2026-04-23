import { defineConfig, devices } from '@playwright/test';

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
// import dotenv from 'dotenv';
// import path from 'path';
// dotenv.config({ path: path.resolve(__dirname, '.env') });

/**
 * See https://playwright.dev/docs/test-configuration.
 */


export default defineConfig({
  testDir: './tests',

  // ... other config
 reporter: [['html', { open: 'always' ,'outputfolder':'html-report'}],
 ['list'],
['line'],], 

  retries: 3,
  fullyParallel: true,
  workers: 3,
  use: {

   // baseURL: 'https://tutorialsninja.com/demo/',
    headless: true,
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'on',
   
  },

  projects: [
    {
      name: 'chromium',
      use: {
        browserName: 'chromium',
        baseURL: 'https://tutorialsninja.com/demo/', // ✅ REQUIRED

      },
    },
    /*{
      name: 'firefox',
      use: {
        ...devices['Desktop Firefox'],
        baseURL: 'https://tutorialsninja.com/demo/', // ✅ REQUIRED
      },
    },
    {
      name: 'webkit',
      use: {
        ...devices['Desktop Safari'],
        baseURL: 'https://tutorialsninja.com/demo/', // ✅ REQUIRED
      },
    },*/
  ],
});
