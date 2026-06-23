import { Page, expect } from '@playwright/test';

export class InventoryPage {
  readonly page: Page;
  readonly inventoryItemPrice = '[data-test="inventory-item-price"]';
  readonly inventoryItemName = '.inventory_item_name';
  readonly sortDropdown = '[data-test="product-sort-container"]';
  readonly addToCartButtons = '[data-test^="add-to-cart"]';

  constructor(page: Page) {
    this.page = page;
  }

  async getFirstProductPrice(): Promise<string> {
    const price = this.page.locator(this.inventoryItemPrice).first();
    await expect(price).toBeVisible();
    return await price.innerText();
  }

  async getAllProductNames(): Promise<string[]> {
    const names = this.page.locator(this.inventoryItemName);
    await expect(names.first()).toBeVisible();
    return await names.allInnerTexts();
  }

  async getAllProductPrices(): Promise<number[]> {
    const prices = await this.page.locator(this.inventoryItemPrice).allInnerTexts();
    return prices.map(p => parseFloat(p.replace('$', '')));
  }

  async clickFirstProduct() {
    await this.page.locator(this.inventoryItemName).first().click();
  }

  async clickProductByIndex(index: number) {
    await this.page.locator(this.inventoryItemName).nth(index).click();
  }

  async addProductToCartByIndex(index: number) {
    await this.page.locator(this.addToCartButtons).nth(index).click();
  }

  async sortBy(option: 'az' | 'za' | 'lohi' | 'hilo') {
    await this.page.locator(this.sortDropdown).selectOption(option);
  }
}
