const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
    testDir: './tests',
    use: {
        baseURL: 'http://localhost:8500',
        viewport: { width: 1280, height: 800 },
    },
    // Levanta el sitio estático; si ya hay un servidor en el 8500, lo reutiliza
    webServer: {
        command: 'python -m http.server 8500',
        url: 'http://localhost:8500',
        reuseExistingServer: true,
    },
});
