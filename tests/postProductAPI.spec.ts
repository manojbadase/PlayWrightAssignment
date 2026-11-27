import playwright = require('@playwright/test');
const { test, expect } = playwright;

test('Search product API - Blue Top', async ({ request }) => {

  const response = await request.post(
    'https://automationexercise.com/api/searchProduct',
    {
      form: {
        search_product: 'Blue Top'
      }
    }
  );

  expect(response.status()).toBe(200);

  const data = JSON.parse(await response.text());

  expect(data.responseCode).toBe(200);
  expect(data.products.length).toBeGreaterThan(0);

  const searchedProduct = data.products.find(
    (product: any) => product.name === 'Blue Top'
  );

  expect(searchedProduct).toBeDefined();

  console.log(searchedProduct);
});