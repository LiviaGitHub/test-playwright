import { Page } from '@playwright/test';

export class InventoryItemPage {
  readonly page: Page;
  readonly addToCartButton = '[data-test="add-to-cart"]';
  readonly removeButton = '[data-test="remove"]';
  readonly itemPrice = '[data-test="inventory-item-price"]';
  readonly itemName = '[data-test="inventory-item-name"]';
  readonly backButton = '[data-test="back-to-products"]';

  constructor(page: Page) {
    this.page = page;
  }

  async addToCart() {
    await this.page.locator(this.addToCartButton).click();
  }

  async removeFromCart() {
    await this.page.locator(this.removeButton).click();
  }

  async getPrice(): Promise<string> {
    return await this.page.locator(this.itemPrice).innerText();
  }

  async goBack() {
    await this.page.locator(this.backButton).click();
  }
}
