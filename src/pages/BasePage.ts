import { expect, Locator, Page } from "@playwright/test";

//this is a comment
export class BasePage {
  constructor(protected page: Page) {}

  async visit(url: string): Promise<void> {
    await this.page.goto(url, { waitUntil: "domcontentloaded" });
  }

  async click(element: Locator): Promise<void> {
    await element.waitFor({ state: "visible" });
    await element.click();
  }

  async fill(element: Locator, value: string): Promise<void> {
    await element.waitFor({ state: "visible" });
    await element.fill(value);
  }

  async getText(element: Locator): Promise<string> {
    await element.waitFor({ state: "visible" });
    return (await element.textContent())?.trim() || "";
  }

  async expectVisible(element: Locator): Promise<void> {
    await expect(element).toBeVisible({ timeout: 100000 });
  }

  async expectTextContains(element: Locator, expected: string): Promise<void> {
    await expect(element).toContainText(expected);
  }
}