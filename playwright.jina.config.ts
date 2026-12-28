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
        viewport: { width: 1920, height: 1080 }
    },
    reporter: [
        ['list'],
        ['json', { outputFile: 'test-results-jina.json' }]
    ]
});