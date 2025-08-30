export default {
  reportDir: 'allure-report',
  resultsDir: 'allure-results',
  historyTrend: true,
  categories: [
    {
      name: 'Authentication Issues',
      matchedStatuses: ['failed'],
      messageRegex: '.*(login|authentication|credential).*'
    },
    {
      name: 'Cart Issues',
      matchedStatuses: ['failed'],
      messageRegex: '.*(cart|shopping|item).*'
    },
    {
      name: 'Checkout Issues',
      matchedStatuses: ['failed'],
      messageRegex: '.*(checkout|payment|order).*'
    },
    {
      name: 'UI Issues',
      matchedStatuses: ['failed'],
      messageRegex: '.*(selector|element|visible).*'
    },
    {
      name: 'Performance Issues',
      matchedStatuses: ['failed'],
      messageRegex: '.*(timeout|slow|performance).*'
    }
  ],
  environment: {
    'Test Environment': process.env.TEST_ENV || 'dev',
    'Browser': 'Chrome, Firefox, Safari',
    'Node Version': process.version,
    'Platform': process.platform
  }
};