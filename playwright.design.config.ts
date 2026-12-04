import base from "./playwright.config";
import { defineConfig } from "@playwright/test";

export default defineConfig({
  ...base,
  testDir: "./e2e/design",
  globalSetup: "./e2e/design/setup.ts",
  fullyParallel: false,
  workers: 1,
  timeout: 90_000,
  webServer: { ...(base.webServer as object), reuseExistingServer: false } as never,
});
