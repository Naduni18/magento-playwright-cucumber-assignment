import { Locator, Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class AccountPage extends BasePage {
  readonly dashboardHeader: Locator;

  constructor(page: Page) {
    super(page);
    this.dashboardHeader = page.getByRole("heading", { name: /my account|account dashboard/i });
  }

  async validateDashboardLoaded(): Promise<void> {
    await this.expectVisible(this.dashboardHeader);
  }
}