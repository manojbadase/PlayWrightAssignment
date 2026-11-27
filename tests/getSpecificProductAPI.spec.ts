//import { test, expect } from '@playwright/test';
import playwright = require('@playwright/test');
const { test, expect } = playwright;

test('Verify Products List API', async ({ request }) => {

    // Send GET request
  const response = await request.get(
    'https://automationexercise.com/api/productsList'
  );

  // Verify status code
  expect(response.status()).toBe(200);

  // Get response text
  const responseBody = await response.text();

  // Parse JSON
  const data = JSON.parse(responseBody);

  // Validate API response structure
  expect(data).toHaveProperty('responseCode');
  expect(data.responseCode).toBe(200);

  expect(data).toHaveProperty('products');
  expect(Array.isArray(data.products)).toBeTruthy();
  expect(data.products.length).toBeGreaterThan(0);

  // Validate first product
  const firstProduct = data.products[0];

  expect(firstProduct).toHaveProperty('id');
  expect(firstProduct).toHaveProperty('name');
  expect(firstProduct).toHaveProperty('price');
  expect(firstProduct).toHaveProperty('brand');
  expect(firstProduct).toHaveProperty('category');

  // Log sample product
  console.log('First Product:', firstProduct);
});