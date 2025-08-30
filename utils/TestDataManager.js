import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export class TestDataManager {
  constructor() {
    this.testDataPath = path.join(__dirname, '../config/test-data.json');
    this.testData = this.loadTestData();
  }

  loadTestData() {
    try {
      const data = fs.readFileSync(this.testDataPath, 'utf8');
      return JSON.parse(data);
    } catch (error) {
      console.error('Error loading test data:', error);
      return {};
    }
  }

  getUser(userType) {
    return this.testData.users[userType] || null;
  }

  getProduct(productType) {
    return this.testData.products[productType] || null;
  }

  getCheckoutData(customerType) {
    return this.testData.checkout[customerType] || null;
  }

  getAllUsers() {
    return this.testData.users;
  }

  getAllProducts() {
    return this.testData.products;
  }

  getRandomUser() {
    const userTypes = Object.keys(this.testData.users);
    const randomType = userTypes[Math.floor(Math.random() * userTypes.length)];
    return {
      type: randomType,
      ...this.testData.users[randomType]
    };
  }

  getRandomProduct() {
    const productTypes = Object.keys(this.testData.products);
    const randomType = productTypes[Math.floor(Math.random() * productTypes.length)];
    return {
      type: randomType,
      ...this.testData.products[randomType]
    };
  }

  generateTestData(template, customData = {}) {
    return {
      ...template,
      ...customData,
      timestamp: new Date().toISOString()
    };
  }
}