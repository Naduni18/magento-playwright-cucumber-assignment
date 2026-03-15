import { Before, After, AfterStep, Status, setDefaultTimeout  } from "@cucumber/cucumber";
import { chromium, firefox, webkit, request } from "@playwright/test";
import { CustomWorld } from "../support/world";
import { env } from "../config/env";

setDefaultTimeout(60000);

Before(async function (this: CustomWorld) {
  const browserType =
    env.browser === "firefox"
      ? firefox
      : env.browser === "webkit"
      ? webkit
      : chromium;

  this.browser = await browserType.launch({
    headless: env.headless
  });

  this.context = await this.browser.newContext();
  this.page = await this.context.newPage();

  this.request = await request.newContext({
    baseURL: env.baseUrl
  });
});

AfterStep(async function (this: CustomWorld, { result }) {
  if (result?.status === Status.FAILED) {
    const screenshot = await this.page.screenshot({ fullPage: true });
    await this.attach(screenshot, "image/png");
  }
});

After(async function (this: CustomWorld) {
  await this.request?.dispose();
  await this.page?.close();
  await this.context?.close();
  await this.browser?.close();
});