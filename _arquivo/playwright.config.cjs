const { defineConfig } = require("@playwright/test");
module.exports = defineConfig({
  testDir: "./e2e",
  timeout: 30000,
  workers: 1,
  use: { baseURL: "http://127.0.0.1:8765", reducedMotion: "reduce", trace: "retain-on-failure" },
  webServer: { command: "python -m http.server 8765 --bind 127.0.0.1", url: "http://127.0.0.1:8765", reuseExistingServer: !process.env.CI },
  projects: ["chromium","firefox","webkit"].map(browserName => ({name:browserName,use:{browserName}}))
});
