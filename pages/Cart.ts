import { Page } from '@playwright/test';

export class CartPage {
  readonly page: Page;
  readonly checkoutButton = '[data-test="checkout"]';
  readonly cartItems = '[data-test="inventory-item"]';
  readonly removeButton = '[data-test^="remove"]';
  readonly continueShoppingButton = '[data-test="continue-shopping"]';
  readonly cartItemNames = '[data-test="inventory-item-name"]';
  readonly cartItemPrices = '[data-test="inventory-item-price"]';

  constructor(page: Page) {
    this.page = page;
  }

  async checkout() {
    await this.page.locator(this.checkoutButton).click();
  }

  async removeItemByIndex(index = 0) {
    await this.page.locator(this.removeButton).nth(index).click();
  }

  async continueShopping() {
    await this.page.locator(this.continueShoppingButton).click();
  }

  async getCartItemCount(): Promise<number> {
    return await this.page.locator(this.cartItems).count();
  }

  async getCartItemNames(): Promise<string[]> {
    return await this.page.locator(this.cartItemNames).allInnerTexts();
  }

  async getCartItemPrices(): Promise<number[]> {
    const prices = await this.page.locator(this.cartItemPrices).allInnerTexts();
    return prices.map(p => parseFloat(p.replace('$', '')));
  }
}
