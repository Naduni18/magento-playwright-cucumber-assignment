const report = require("multiple-cucumber-html-reporter");

report.generate({
  jsonDir: "reports",
  reportPath: "reports/html",
  metadata: {
    browser: {
      name: "chromium"
    },
    device: "Local machine",
    platform: {
      name: "Windows"
    }
  }
});