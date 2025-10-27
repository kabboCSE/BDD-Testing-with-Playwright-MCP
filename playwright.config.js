const { defineConfig } = require("@playwright/test");

module.exports = defineConfig({
  projects: [
    {
      name: "chrome",
      use: { browserName: "chromium", channel: "chrome" },
    },
  ],
});
