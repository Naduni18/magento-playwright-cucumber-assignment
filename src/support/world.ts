import {
  IWorldOptions,
  setWorldConstructor,
  World
} from "@cucumber/cucumber";
import { Browser, BrowserContext, Page, APIRequestContext } from "@playwright/test";

export interface TestUser {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
}

export interface TestContext {
  user?: TestUser;
}

export class CustomWorld extends World {
  browser!: Browser;
  context!: BrowserContext;
  page!: Page;
  request!: APIRequestContext;
  testContext: Record<string, any> = {};

  constructor(options: IWorldOptions) {
    super(options);
    this.testContext = {};
  }
}

setWorldConstructor(CustomWorld);