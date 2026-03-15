import { Locator, Page } from "@playwright/test";
import { BasePage } from "./BasePage";
import { env } from "../config/env";

export class AdminLoginPage extends BasePage {
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly signInButton: Locator;

  constructor(page: Page) {
    super(page);
    this.usernameInput = page.getByLabel(/username|user name/i);
    this.passwordInput = page.getByLabel(/password/i);
    this.signInButton = page.getByRole("button", { name: /sign in/i });
  }

  async open(): Promise<void> {
    await this.visit(env.adminUrl);
  }

  async login(): Promise<void> {
    await this.fill(this.usernameInput, env.adminUsername);
    await this.fill(this.passwordInput, env.adminPassword);
    await this.click(this.signInButton);
  }
}