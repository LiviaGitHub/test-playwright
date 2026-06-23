import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/Inventory';
import { users } from '../test-data/users';

test.describe('Product sorting', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    const loginPage = new LoginPage(page);
    await loginPage.login(users.validUser.username, users.validUser.password);
    await expect(page).toHaveURL(/inventory.html/);
  });

  test('sort A to Z (default)', async ({ page }) => {
    const inventory = new InventoryPage(page);
    await inventory.sortBy('az');
    const names = await inventory.getAllProductNames();
    expect(names).toEqual([...names].sort());
  });

  test('sort Z to A', async ({ page }) => {
    const inventory = new InventoryPage(page);
    await inventory.sortBy('za');
    const names = await inventory.getAllProductNames();
    expect(names).toEqual([...names].sort().reverse());
  });

  test('sort price low to high', async ({ page }) => {
    const inventory = new InventoryPage(page);
    await inventory.sortBy('lohi');
    const prices = await inventory.getAllProductPrices();
    expect(prices).toEqual([...prices].sort((a, b) => a - b));
  });

  test('sort price high to low', async ({ page }) => {
    const inventory = new InventoryPage(page);
    await inventory.sortBy('hilo');
    const prices = await inventory.getAllProductPrices();
    expect(prices).toEqual([...prices].sort((a, b) => b - a));
  });
});
