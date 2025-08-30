import fs from 'fs';

export default async function globalSetup() {
  console.log('🚀 Starting global setup...');
  
  // Create necessary directories
  const dirs = [
    'test-results',
    'screenshots',
    'allure-results',
    'playwright-report',
    'playwright/.auth'
  ];
  
  dirs.forEach(dir => {
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
  });
  
  // Clean up previous test artifacts
  const cleanupDirs = ['allure-results', 'test-results'];
  cleanupDirs.forEach(dir => {
    if (fs.existsSync(dir)) {
      fs.rmSync(dir, { recursive: true, force: true });
      fs.mkdirSync(dir, { recursive: true });
    }
  });
  
  console.log('✅ Global setup completed');
}