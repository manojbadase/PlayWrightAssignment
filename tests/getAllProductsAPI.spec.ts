import playwright = require('@playwright/test');
const { test, expect } = playwright;

test('Validate all products from products list API', async ({ request }) => {
  const response = await request.get(
    'https://automationexercise.com/api/productsList'
  );

  expect(response.status()).toBe(200);

  const data = JSON.parse(await response.text());

  expect(data.responseCode).toBe(200);
  expect(data.products.length).toBeGreaterThan(0);

  for (const product of data.products) {
    expect(product.id).toBeTruthy();
    expect(product.name).toBeTruthy();
    expect(product.price).toBeTruthy();
    expect(product.brand).toBeTruthy();

    console.log(
      `${product.id} - ${product.name} - ${product.price}`
    );
  }
});