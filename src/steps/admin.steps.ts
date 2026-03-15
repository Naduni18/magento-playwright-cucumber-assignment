import { Given, When, Then } from "@cucumber/cucumber";
import { CustomWorld } from "../support/world";
import { AdminLoginPage } from "../pages/AdminLoginPage";
import { AdminOrdersPage } from "../pages/AdminOrdersPage";
import { ApiClient } from "../support/apiClient";

Given("I open the Magento admin", async function (this: CustomWorld) {
  const adminLoginPage = new AdminLoginPage(this.page);
  await adminLoginPage.open();
});

When("I login as admin", async function (this: CustomWorld) {
  const adminLoginPage = new AdminLoginPage(this.page);
  await adminLoginPage.login();

  // Optional API check example
  const api = new ApiClient(this.request);
  await api.getHomePage();
});

When("I navigate to Orders page", async function (this: CustomWorld) {
  const ordersPage = new AdminOrdersPage(this.page);
  await ordersPage.navigateToOrders();
});

Then("I should see the orders grid", async function (this: CustomWorld) {
  const ordersPage = new AdminOrdersPage(this.page);
  await ordersPage.validateOrdersGridLoads();
});