import { EmailReporter } from './EmailReporter.js';
import fs from 'fs';
import path from 'path';

export default async function globalTeardown() {
  console.log('🧹 Starting global teardown...');
  
  try {
    // Check if test results exist
    const resultsPath = path.join(process.cwd(), 'test-results', 'results.json');
    
    if (fs.existsSync(resultsPath)) {
      const resultsData = fs.readFileSync(resultsPath, 'utf8');
      const testResults = JSON.parse(resultsData);
      
      // Send email report if configured
      if (process.env.SEND_EMAIL_REPORTS === 'true') {
        const emailReporter = new EmailReporter();
        await emailReporter.sendTestReport(testResults);
      }
      
      // Log summary
      console.log('\n📊 Test Execution Summary:');
      console.log(`Total Tests: ${testResults.stats?.total || 0}`);
      console.log(`Passed: ${testResults.stats?.passed || 0}`);
      console.log(`Failed: ${testResults.stats?.failed || 0}`);
      console.log(`Skipped: ${testResults.stats?.skipped || 0}`);
    }
    
    console.log('✅ Global teardown completed');
  } catch (error) {
    console.error('❌ Error during global teardown:', error);
  }
}