import { defineConfig } from "@playwright/test";
export default defineConfig({
  testDir: "tests/e2e",
  snapshotPathTemplate: "{testDir}/references/{arg}{ext}",
  workers: process.env.CI ? 2 : 4,
  projects: [
    {
      name: "chromium",
      use: {
        browserName: "chromium",
        channel: process.env.PLAYWRIGHT_CHANNEL || undefined,
      },
    },
    ...(["firefox", "webkit"] as const).map((browserName) => ({
      name: browserName,
      testMatch:
        /(branch-return|home-journal|locales|menu(?:-reveal)?|journal)\.spec\.ts/,
      use: { browserName },
    })),
  ],
  use: { baseURL: "http://127.0.0.1:3017", trace: "retain-on-failure" },
  reporter: [["list"], ["html", { open: "never" }]],
  webServer: {
    command: "pnpm exec next start -H 127.0.0.1 -p 3017",
    url: "http://127.0.0.1:3017/ru",
    reuseExistingServer: false,
  },
});
