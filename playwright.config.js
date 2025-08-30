import { defineConfig, devices } from '@playwright/test';
import { config } from './config/environments.js';
import dotenv from 'dotenv';

dotenv.config();

const testEnv = process.env.TEST_ENV || 'dev';
const envConfig = config[testEnv];

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  timeout: 30000,
  expect: {
    timeout: 10000
  },
  reporter: process.env.CI 
    ? [
        ['line'],
        ['allure-playwright', { outputFolder: 'allure-results' }],
        ['json', { outputFile: 'test-results/results.json' }]
      ]
    : [
        ['html', { outputFolder: 'playwright-report' }],
        ['allure-playwright', { outputFolder: 'allure-results' }]
      ],
  use: {
    baseURL: envConfig.baseURL,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    headless: process.env.HEADED !== 'true',
    viewport: { width: 1280, height: 720 },
    ignoreHTTPSErrors: true,
    actionTimeout: 15000,
    navigationTimeout: 30000
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
      dependencies: ['setup']
    },
    {
      name: 'setup',
      testMatch: /.*\.setup\.js/,
      teardown: 'cleanup'
    },
    
  /** 
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
      dependencies: ['setup']
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
      dependencies: ['setup']
    },
    {
      name: 'mobile-chrome',
      use: { ...devices['Pixel 5'] },
      dependencies: ['setup']
    },

    */
    {
      name: 'cleanup',
      testMatch: /.*\.teardown\.js/
    }
  ],
  testDir: './tests/',
  outputDir: 'test-results/',
  globalSetup: './utils/global-setup.js',
  globalTeardown: './utils/global-teardown.js'
});