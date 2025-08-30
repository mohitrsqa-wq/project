export const config = {
  dev: {
    baseURL: 'https://www.saucedemo.com/v1/',
    timeout: 30000,
    retries: 1,
    workers: 2
  },
  staging: {
    baseURL: 'https://staging.saucedemo.com/v1/',
    timeout: 45000,
    retries: 2,
    workers: 3
  },
  prod: {
    baseURL: 'https://www.saucedemo.com/v1/',
    timeout: 60000,
    retries: 3,
    workers: 1
  }
};