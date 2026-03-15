import { When, Then } from "@cucumber/cucumber";
import { CustomWorld } from "../support/world";
import { HomePage } from "../pages/HomePage";
import { ProductPage } from "../pages/ProductPage";
import { CartPage } from "../pages/CartPage";
import { testData } from "../support/testData";

When("I search for a product", async function (this: CustomWorld) {
  const homePage = new HomePage(this.page);
  await homePage.searchProduct(testData.products.searchKeyword);
});

When("I add the product to the cart", async function (this: CustomWorld) {
  const productPage = new ProductPage(this.page);
  await productPage.addFirstSearchResultToCart();
});

Then("I should see the cart updated", async function (this: CustomWorld) {
  const productPage = new ProductPage(this.page);
  await productPage.validateAddedToCart();
});

When("I open the cart page", async function (this: CustomWorld) {
  const productPage = new ProductPage(this.page);
  await productPage.openCart();
});

Then("I should see the cart item", async function (this: CustomWorld) {
  const cartPage = new CartPage(this.page);
  await cartPage.validateCartHasItems();
});

When("I update the cart quantity", async function (this: CustomWorld) {
  const cartPage = new CartPage(this.page);
  await cartPage.updateQuantity(testData.products.updatedQty);
});

Then("I should see the updated quantity", async function (this: CustomWorld) {
  const cartPage = new CartPage(this.page);
  await cartPage.validateUpdateQuantity(testData.products.updatedQty);
});

When("I remove the item from cart", async function (this: CustomWorld) {
  const cartPage = new CartPage(this.page);
  const screenshot = await this.page.screenshot({ fullPage: true });
  await this.attach(screenshot, "image/png");
  await cartPage.removeItem();
});

Then("I should see the cart is empty", async function (this: CustomWorld) {
  const screenshot = await this.page.screenshot({ fullPage: true });
  await this.attach(screenshot, "image/png");
  const cartPage = new CartPage(this.page);
  await cartPage.validateCartIsEmpty();
});