import playwright = require('@playwright/test');
const { test, expect } = playwright;

test('Search product, add to cart and verify cart', async ({ page }) => {

  // Navigate to application
  await page.goto('https://www.automationexercise.com');

  // Verify home page loaded
  await expect(page).toHaveTitle(/Automation Exercise/i);

  // Navigate to Products page
  await page.getByRole('link', { name: /products/i }).click();

  // Verify products page
  await expect(page.locator('.features_items')).toBeVisible();

  // Search for product
  await page.locator('#search_product').fill('Blue Top');
  await page.locator('#submit_search').click();

  // Verify searched product appears
  await expect(page.locator('.productinfo p')).toContainText('Blue Top');

  // Hover over product card
  const productCard = page.locator('.product-image-wrapper').filter({
    hasText: 'Blue Top'
  });

  await productCard.hover();

  // Click Add to Cart
  await productCard.locator('a:has-text("Add to cart")').first().click();

  // Verify modal appears
  await expect(page.locator('#cartModal')).toBeVisible();

  // View Cart
  await page.getByRole('link', { name: /view cart/i }).click();

  // Cart Assertions

  // Product Name
  await expect(page.locator('.cart_description h4 a'))
    .toHaveText('Blue Top');

  // Quantity
  await expect(page.locator('.cart_quantity button'))
    .toHaveText('1');

  // Price
  await expect(page.locator('.cart_price p'))
    .toContainText('Rs.');

  // Total
  await expect(page.locator('.cart_total_price'))
    .toBeVisible();
});