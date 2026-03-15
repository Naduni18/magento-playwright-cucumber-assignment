import { Locator, Page } from "@playwright/test";
import { BasePage } from "./BasePage";
import { env } from "../config/env";

export class HomePage extends BasePage {
  readonly createAccountLink: Locator;
  readonly signInLink: Locator;
  readonly searchInput: Locator;
  readonly searchButton: Locator;
  readonly accountMenu: Locator;
  readonly logoutLink: Locator;

  constructor(page: Page) {
    super(page);
    this.createAccountLink = page.getByRole("link", { name: /create an account/i });
    this.signInLink = page.getByRole("link", { name: /sign in/i });
    this.searchInput = page.getByPlaceholder(/search/i);
    this.searchButton = page.getByRole("button", { name: /search/i });
    this.accountMenu = page.locator(".panel button.switch");
    this.logoutLink = page.getByRole("link", { name: /sign out|logout/i });
  }

  async open(): Promise<void> {
    await this.visit(env.baseUrl);
  }

  async goToRegistration(): Promise<void> {
    await this.click(this.createAccountLink);
  }

  async goToLogin(): Promise<void> {
    await this.click(this.signInLink);
  }

  async searchProduct(keyword: string): Promise<void> {
    await this.fill(this.searchInput, keyword);
    await this.click(this.searchButton);
  }

  async logout(): Promise<void> {
    await this.click(this.accountMenu);
    await this.click(this.logoutLink);
  }
}