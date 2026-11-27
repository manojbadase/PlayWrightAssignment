import playwright = require('@playwright/test');
const { test, expect } = playwright;

test('Negative - Search product with empty value', async ({ request }) => {

  const response = await request.post(
    'https://automationexercise.com/api/searchProduct',
    {
      form: {
        search_product: ''
      }
    }
  );

  expect(response.status()).toBe(200);

  const responseBody = JSON.parse(await response.text());

  console.log(responseBody);

  // Adjust expected assertions based on actual API response
  expect(responseBody.responseCode).toBeDefined();
});