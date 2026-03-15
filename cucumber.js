module.exports = {
  default: {
    require: [
      "src/hooks/**/*.ts",
      "src/steps/**/*.ts"
    ],
    requireModule: ["ts-node/register"],
    format: [
      "progress",
      "json:reports/cucumber-report.json"
    ],
    paths: ["features/**/*.feature"],
    publishQuiet: true
  }
};