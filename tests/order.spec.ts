import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/Inventory';
import { InventoryItemPage } from '../pages/InventoryItem';
import { HeaderPage } from '../pages/Header';
import { CartPage } from '../pages/Cart';
import { users } from '../test-data/users';

test.describe('Order management tests', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    const loginPage = new LoginPage(page);
    await loginPage.login(users.validUser.username, users.validUser.password);
  });

  test('Successful login with valid credentials', async ({ page }) => {
    const inventory = new InventoryPage(page);
    const inventoryItem = new InventoryItemPage(page);
    const header = new HeaderPage(page);
    const cart = new CartPage(page);

    // Assert redirect to inventory
    await expect(page).toHaveURL(/inventory.html/);
    await expect(page.locator(inventory.inventoryItemName).first()).toBeVisible();

    // Get price from list, click first product
    const priceOnList = await inventory.getFirstProductPrice();
    await inventory.clickFirstProduct();

    // Assert on item detail page
    await expect(page).toHaveURL(/inventory-item.html/);

    // Assert price matches list price
    const priceOnDetail = await inventoryItem.getPrice();
    expect(priceOnDetail).toBe(priceOnList);

    // Assert remove button not visible before adding
    await expect(page.locator(inventoryItem.removeButton)).not.toBeVisible();

    // Add to cart
    await inventoryItem.addToCart();

    // Assert buttons swap
    await expect(page.locator(inventoryItem.removeButton)).toBeVisible();
    await expect(page.locator(inventoryItem.addToCartButton)).not.toBeVisible();

    // Go to cart
    await header.goToCart();
    await expect(page).toHaveURL('/cart.html');

    // Proceed to checkout
    await cart.checkout();
    await expect(page).toHaveURL('/checkout-step-one.html');
  });
});