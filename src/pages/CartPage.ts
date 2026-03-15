import { Locator, Page, expect } from "@playwright/test";
import { BasePage } from "./BasePage";

export class CartPage extends BasePage {
  readonly cartTable: Locator;
  readonly qtyInput: Locator;
  readonly updateButton: Locator;
  readonly removeButton: Locator;
  readonly emptyCartMessage: Locator;

  constructor(page: Page) {
    super(page);
    this.cartTable = page.locator(".cart.table");
    this.qtyInput = page.locator("input[title*='Qty']").first();
    this.updateButton = page.getByRole("button", { name: /update shopping cart|update/i });
    this.removeButton = page.locator("a[title='Remove item']").first();
    this.emptyCartMessage = page.locator(".cart-empty, .message-info");
  }

  async validateCartHasItems(): Promise<void> {
    await this.expectVisible(this.cartTable);
  }

  async updateQuantity(qty: number): Promise<void> {
    await this.fill(this.qtyInput, qty.toString());
    await this.click(this.updateButton);
  // await this.qtyInput.press('Enter');
  }

  async validateUpdateQuantity(qty: number): Promise<void> {
    await expect(this.qtyInput).toHaveValue(qty.toString(), { timeout: 100000 });
  }

  async removeItem(): Promise<void> {
    await this.removeButton.scrollIntoViewIfNeeded();
  await expect(this.removeButton).toBeVisible({ timeout: 15000 });

  console.log("Remove button visible:", await this.removeButton.isVisible());

  const row = this.page.locator("tbody.cart.item").first();

  await this.removeButton.click();

 // await this.page.waitForLoadState('networkidle', { timeout: 50000 });

  await row.waitFor({ state: "detached", timeout: 20000 });

  console.log("Item removed from cart");
  }

  async validateCartIsEmpty(): Promise<void> {
    await this.expectVisible(this.emptyCartMessage);
  }
}