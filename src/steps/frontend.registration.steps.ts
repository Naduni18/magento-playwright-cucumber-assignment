import { Given, When, Then } from "@cucumber/cucumber";
import { CustomWorld } from "../support/world";
import { HomePage } from "../pages/HomePage";
import { RegisterPage } from "../pages/RegisterPage";
import { LoginPage } from "../pages/LoginPage";
import { AccountPage } from "../pages/AccountPage";
import { testData, generateDynamicEmail } from "../support/testData";
import { Logger } from "../support/logger";

Given("I open the Magento frontend", async function (this: CustomWorld) {
  const homePage = new HomePage(this.page);
  await homePage.open();
});

When("I register a new user", async function (this: CustomWorld) {
  const homePage = new HomePage(this.page);
  const registerPage = new RegisterPage(this.page);

  const email = generateDynamicEmail();
  this.testContext ||= {};
  this.testContext.user = {
    firstName: testData.users.firstName,
    lastName: testData.users.lastName,
    email,
    password: testData.users.password
  };

  Logger.info(`Registering user: ${email}`);

  await homePage.goToRegistration();
  await registerPage.registerUser(this.testContext.user);
});

Then("I should see registration success", async function (this: CustomWorld) {
  const registerPage = new RegisterPage(this.page);
  await registerPage.validateSuccess();
});

When("I logout from the frontend", async function (this: CustomWorld) {
  const homePage = new HomePage(this.page);
  await homePage.logout();
});

When("I login again with the registered user", async function (this: CustomWorld) {
  const homePage = new HomePage(this.page);
  const loginPage = new LoginPage(this.page);

  await homePage.goToLogin();
  await loginPage.login(
    this.testContext.user.email,
    this.testContext.user.password
  );
});

Then("I should see the customer dashboard", async function (this: CustomWorld) {
  const accountPage = new AccountPage(this.page);
  await accountPage.validateDashboardLoaded();
});