import { defineConfig, devices } from "@playwright/test";

const PORT = 4173;

export default defineConfig({
    testDir: "tests/e2e",
    // *.e2e.js instead of *.spec.js so Vitest (which picks up *.spec.js / *.test.js) ignores these
    testMatch: "**/*.e2e.js",
    forbidOnly: !!process.env.CI,
    retries: process.env.CI ? 1 : 0,
    reporter: process.env.CI ? "github" : "list",
    use: {
        baseURL: `http://127.0.0.1:${PORT}`,
        trace: "retain-on-failure"
    },
    projects: [
        {
            name: "chromium",
            use: {
                ...devices["Desktop Chrome"],
                // Locally you can use the system browser instead of downloading one:
                // CHROMIUM_PATH=/usr/bin/chromium npm run test:e2e
                launchOptions: { executablePath: process.env.CHROMIUM_PATH || undefined }
            }
        }
    ],
    // ES modules do not load from file://, so the page is served over HTTP.
    webServer: {
        command: `python3 -m http.server ${PORT} --bind 127.0.0.1`,
        url: `http://127.0.0.1:${PORT}/index.html`,
        reuseExistingServer: !process.env.CI,
        stderr: "ignore" // python logs every request to stderr
    }
});
