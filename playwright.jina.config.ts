import { defineConfig } from '@playwright/test';

export default defineConfig({
    testDir: './tests-jina',
    fullyParallel: false,
    retries: 0,
    workers: 3,
    timeout: 120000,
    use: {
        browserName: 'chromium',
        headless: true,
        viewport: { width: 1920, height: 1080 },
        userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        locale: 'nb-NO',
        timezoneId: 'Europe/Oslo',
        geolocation: { latitude: 59.9139, longitude: 10.7522 },
        permissions: ['geolocation'],
        launchOptions: {
            args: [
                '--no-sandbox',
                '--disable-setuid-sandbox',
                '--disable-dev-shm-usage',
                '--disable-blink-features=AutomationControlled',
                '--disable-site-isolation-trials',
                '--no-first-run',
                '--disable-gpu'
            ]
        }
    },
    reporter: [
        ['list'],
        ['json', { outputFile: 'test-results-jina.json' }]
    ]
});