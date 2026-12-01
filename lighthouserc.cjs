module.exports = {
  ci: {
    collect: {
      url: ["https://127.0.0.1:3021/ru"],
      numberOfRuns: 3,
      startServerCommand: "node scripts/perf-server.mjs",
      startServerReadyPattern: "Ready for Lighthouse",
      settings: {
        onlyCategories: ["performance", "accessibility", "seo"],
        chromeFlags:
          "--allow-insecure-localhost --no-sandbox --disable-dev-shm-usage",
      },
    },
    assert: {
      assertions: {
        "categories:performance": [
          "error",
          { minScore: 0.9, aggregationMethod: "median" },
        ],
        "categories:accessibility": [
          "error",
          { minScore: 0.95, aggregationMethod: "median" },
        ],
        "categories:seo": [
          "error",
          { minScore: 0.95, aggregationMethod: "median" },
        ],
        "largest-contentful-paint": [
          "error",
          { maxNumericValue: 2500, aggregationMethod: "median" },
        ],
        "cumulative-layout-shift": [
          "error",
          { maxNumericValue: 0.1, aggregationMethod: "median" },
        ],
      },
    },
    upload: { target: "filesystem", outputDir: ".lighthouseci/reports" },
  },
};
