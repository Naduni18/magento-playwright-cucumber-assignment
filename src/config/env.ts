import dotenv from "dotenv";

dotenv.config();

export const env = {
  baseUrl: process.env.BASE_URL || "",
  adminUrl: process.env.ADMIN_URL || "",
  adminUsername: process.env.ADMIN_USERNAME || "",
  adminPassword: process.env.ADMIN_PASSWORD || "",
  browser: process.env.BROWSER || "chromium",
  headless: process.env.HEADLESS !== "false"
};