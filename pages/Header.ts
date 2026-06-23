import { Page } from '@playwright/test';

export class HeaderPage {
  readonly page: Page;
  readonly shoppingCartLink = '[data-test="shopping-cart-link"]';
  readonly cartBadge = '[data-test="shopping-cart-badge"]';
  readonly menuButton = '#react-burger-menu-btn';
  readonly logoutLink = '[data-test="logout-sidebar-link"]';

  constructor(page: Page) {
    this.page = page;
  }

  async goToCart() {
    await this.page.locator(this.shoppingCartLink).click();
  }

  async getCartBadgeCount(): Promise<string> {
    const badge = this.page.locator(this.cartBadge);
    if (await badge.isVisible()) return await badge.innerText();
    return '0';
  }

  async logout() {
    await this.page.locator(this.menuButton).click();
    await this.page.locator(this.logoutLink).click();
  }
}
