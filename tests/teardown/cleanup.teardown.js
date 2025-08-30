import { test as teardown } from '@playwright/test';
import fs from 'fs';

teardown('cleanup', async ({ }) => {
  console.log('🧹 Running cleanup...');
  
  // Clean up auth files
  const authFile = 'playwright/.auth/user.json';
  if (fs.existsSync(authFile)) {
    fs.unlinkSync(authFile);
  }
  
  // Clean up temporary files if any
  const tempDirs = ['temp', '.tmp'];
  tempDirs.forEach(dir => {
    if (fs.existsSync(dir)) {
      fs.rmSync(dir, { recursive: true, force: true });
    }
  });
  
  console.log('✅ Cleanup completed');
});