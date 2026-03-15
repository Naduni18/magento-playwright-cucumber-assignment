import { Locator, Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class ProductPage extends BasePage {
  readonly firstProductCard: Locator;
  readonly addToCartButton: Locator;
  readonly successMessage: Locator;
  readonly cartLink: Locator;
  readonly productInfoCard: Locator;
  readonly productOptions: Locator;
  readonly productSizeOption: Locator;
  readonly productColorOption: Locator;
  readonly viewCartLink: Locator;
  readonly miniCart: Locator;

  constructor(page: Page) {
    super(page);
    this.firstProductCard = page.locator(".product-item").first();
    this.productInfoCard = this.firstProductCard.locator(".product-item-info");
    this.addToCartButton = page.locator("#product-addtocart-button");
    this.successMessage = page.locator(".messages div[role='alert'] div div");
    this.cartLink = page.locator("a.showcart");
    this.productOptions = page.locator(".product-add-form #product-options-wrapper");
    this.productSizeOption = page.locator("#product-options-wrapper .size div div").first(); 
    this.productColorOption = page.locator("#product-options-wrapper .color div div").first();
    this.viewCartLink = page.locator(".viewcart");
    this.miniCart = page.locator(".block-minicart");
  }

  async addFirstSearchResultToCart(): Promise<void> {
    await this.expectVisible(this.firstProductCard);
    await this.click(this.productInfoCard);
    await this.expectVisible(this.productOptions);
    await this.click(this.productSizeOption);
    await this.click(this.productColorOption);
    await this.click(this.addToCartButton);
  }

  async validateAddedToCart(): Promise<void> {
    await this.expectTextContains(this.successMessage, "added");
  }

  async openCart(): Promise<void> {
    await this.click(this.cartLink);
    await this.expectVisible(this.miniCart);
    await this.click(this.viewCartLink);
  }
}