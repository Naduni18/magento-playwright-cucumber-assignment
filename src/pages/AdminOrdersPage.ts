import { Locator, Page ,expect} from "@playwright/test";
import { BasePage } from "./BasePage";

export class AdminOrdersPage extends BasePage {
  readonly salesMenu: Locator;
  readonly ordersMenu: Locator;
  readonly ordersGrid: Locator;

  constructor(page: Page) {
    super(page);
    this.salesMenu = page.locator("#menu-magento-sales-sales");
    this.ordersMenu = page.locator("[data-ui-id='menu-magento-sales-sales-order']");
    this.ordersGrid = page.locator(".data-row").first();
  }

  async navigateToOrders(): Promise<void> {
    await this.click(this.salesMenu);
    await this.click(this.ordersMenu);
  }

  async validateOrdersGridLoads(): Promise<void> {
    await expect(this.page.locator('[data-component="sales_order_grid.sales_order_grid.sales_order_columns"] ')).toBeHidden();

   // await this.page.waitForLoadState('networkidle');
    await this.expectVisible(this.ordersGrid);
  }
}