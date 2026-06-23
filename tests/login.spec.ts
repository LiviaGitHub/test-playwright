import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { users } from '../test-data/users';

test.describe('Login', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('valid credentials redirect to inventory', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.login(users.validUser.username, users.validUser.password);
    await expect(page).toHaveURL(/inventory.html/);
  });

  test('invalid credentials show error message', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.login(users.invalidUser.username, users.invalidUser.password);
    const error = await loginPage.getErrorMessage();
    expect(error).toContain('Username and password do not match');
  });

  test('locked out user sees locked out error', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.login(users.lockedOutUser.username, users.lockedOutUser.password);
    const error = await loginPage.getErrorMessage();
    expect(error).toContain('Sorry, this user has been locked out');
  });

  test('problem user can log in and lands on inventory', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.login(users.problemUser.username, users.problemUser.password);
    await expect(page).toHaveURL(/inventory.html/);
  });

  test('empty credentials show required error', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.login('', '');
    const error = await loginPage.getErrorMessage();
    expect(error).toContain('Username is required');
  });

  test('logout returns to login page', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.login(users.validUser.username, users.validUser.password);
    await page.locator('#react-burger-menu-btn').click();
    await page.locator('[data-test="logout-sidebar-link"]').click();
    await expect(page).toHaveURL('/');
    await expect(page.locator('[data-test="login-button"]')).toBeVisible();
  });
});
