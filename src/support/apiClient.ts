import { APIRequestContext, expect } from "@playwright/test";

export class ApiClient {
  constructor(private request: APIRequestContext) {}

  async getHomePage(): Promise<void> {
    const response = await this.request.get("/");
    expect(response.ok()).toBeTruthy();
  }
}