import json
import os
import re

def create_spec_file(project_name, project_url, used_filenames=None):
    # Build a spec filename that is always a single path segment. Project
    # names are free text and may contain "/" ("Deanu Gielda / Tana kommune"),
    # which used to be written verbatim into tests/<name>.spec.ts and abort
    # generation with FileNotFoundError. De-duplicate so two names can't
    # overwrite each other's spec.
    raw_stem = project_name.replace(' ', '_')
    stem = re.sub(r'[/\<>:"|?*\x00-\x1f\\]', '_', raw_stem).strip('. ') or 'page'
    if stem != raw_stem:
        print(f"Note: sanitized filename for project {project_name!r} -> {stem!r}")
    escaped_safe_name = stem.replace('\\', '\\\\').replace("'", "\\'")
    filename = f"{stem}.spec.ts"
    if used_filenames is not None:
        suffix = 1
        while filename.lower() in used_filenames:
            suffix += 1
            filename = f"{stem}-{suffix}.spec.ts"
        used_filenames.add(filename.lower())
    
    # Escape single quotes and backslashes in project name for JavaScript strings
    escaped_project_name = project_name.replace('\\', '\\\\').replace("'", "\\'")

    # Create the test file content - using raw string (r) prefix to handle escape sequences
    content = rf'''import {{ test, chromium, firefox, webkit }} from '@playwright/test';
import {{ AxeBuilder }} from '@axe-core/playwright';
import * as fs from 'fs';
import * as path from 'path';
import {{ generateTagSummary }} from './tag-summary';

// Configure test for this specific project
test.use({{
    baseURL: '{project_url}',
}});

test('WCAG accessibility check for {escaped_project_name}', async ({{ page, browser }}) => {{
    test.setTimeout(300000); // 5 minutes for difficult sites
    const outputDir = path.resolve(process.cwd(), 'accessibility-reports');
    fs.mkdirSync(outputDir, {{ recursive: true }});

    let currentPage = page;
    let currentContext = null;
    let fallbackBrowser = null;
    let usingFallback = false;

    try {{
        console.log(`Starting accessibility test for {escaped_project_name}`);
        
        // Canonical URL first. Hash fallback is opt-in only.
        const baseUrl = '{project_url}'.replace(/\/#$/, '/').replace(/#$/, '');
        const hashUrl = baseUrl.endsWith('/') ? baseUrl + '#' : baseUrl + '/#';
        const allowHashFallback = process.env.ALLOW_HASH_FALLBACK === 'true';
        const urlCandidates = allowHashFallback
            ? [baseUrl, hashUrl]
            : [baseUrl];
            
        console.log(`Trying navigation strategies for URLs: ${{urlCandidates.join(', ')}}`);
        
        let navigationSuccess = false;
        let forbiddenAttempts = 0;
        let lastError = null;
        let browserUsed = 'chromium';
        let navigationStatus = null;
        
        // Enhanced fallback strategy with anti-bot detection measures
        const fallbackStrategies = [
            {{
                name: 'Chromium (Stealth Mode)',
                browser: 'chromium',
                timeout: 30000,
                waitUntil: 'domcontentloaded',
                extraArgs: [
                    '--disable-blink-features=AutomationControlled',
                    '--disable-features=IsolateOrigins,site-per-process',
                    '--flag-switches-begin',
                    '--disable-site-isolation-trials',
                    '--flag-switches-end'
                ],
                userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
                stealth: true
            }},
            {{
                name: 'Firefox (Stealth Mode)',
                browser: 'firefox',
                timeout: 40000,
                waitUntil: 'domcontentloaded',
                extraArgs: [],
                userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:121.0) Gecko/20100101 Firefox/121.0',
                stealth: true
            }},
            {{
                name: 'Chromium (Mobile Stealth)',
                browser: 'chromium',
                timeout: 35000,
                waitUntil: 'domcontentloaded',
                extraArgs: [
                    '--disable-blink-features=AutomationControlled',
                    '--user-agent=Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1'
                ],
                userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1',
                stealth: true
            }},
            {{
                name: 'WebKit (Safari Stealth)',
                browser: 'webkit',
                timeout: 40000,
                waitUntil: 'domcontentloaded',
                extraArgs: [],
                userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Safari/605.1.15',
                stealth: true
            }},
            {{
                name: 'Chromium (Extended Timeout)',
                browser: 'chromium',
                timeout: 45000,
                waitUntil: 'networkidle',
                extraArgs: [],
                userAgent: null,
                stealth: false
            }},
            {{
                name: 'Chromium (No-JS Fallback)',
                browser: 'chromium',
                timeout: 30000,
                waitUntil: 'domcontentloaded',
                extraArgs: ['--disable-javascript'],
                userAgent: null,
                stealth: false
            }}
        ];
        
        // Try each strategy with all URL candidates
                for (const [strategyIndex, strategy] of fallbackStrategies.entries()) {{
            // A 401/403 can be a WAF challenge for one engine and the real
            // document for another (Chromium gets "Vent litt", Firefox gets
            // the real page on norwegian.com), so try a few engines before
            // giving up. Cap it so a real 403 does not cost every engine.
            if (navigationSuccess && (navigationStatus !== 401 && navigationStatus !== 403 || forbiddenAttempts >= 3)) break;
            
            console.log(`🔄 Trying strategy ${{strategyIndex + 1}}/${{fallbackStrategies.length}}: ${{strategy.name}}`);
            
            try {{
                // Close existing page/context if switching browsers
                if (strategy.browser !== 'chromium' || fallbackBrowser) {{
                    try {{
                        if (currentPage && !currentPage.isClosed()) {{
                            await currentPage.close();
                        }}
                    }} catch (e) {{
                        console.log(`Warning: Error closing page: ${{e.message}}`);
                    }}
                    
                    try {{
                        if (currentContext) {{
                            await currentContext.close();
                            currentContext = null;
                        }}
                    }} catch (e) {{
                        console.log(`Warning: Error closing context: ${{e.message}}`);
                    }}
                    
                    try {{
                        if (fallbackBrowser) {{
                            await fallbackBrowser.close();
                            fallbackBrowser = null;
                        }}
                    }} catch (e) {{
                        console.log(`Warning: Error closing browser: ${{e.message}}`);
                    }}
                    
                    // Shorter delay for cleanup
                    await new Promise(resolve => setTimeout(resolve, 500));
                    
                    // Launch the appropriate browser with anti-detection measures
                    const launchOptions = {{
                        headless: test.info().project.use.headless ?? true,
                        channel: strategy.browser === 'chromium' ? 'chromium' : undefined,
                        args: [
                            '--no-sandbox', 
                            '--disable-setuid-sandbox',
                            '--disable-dev-shm-usage',
                            '--disable-accelerated-2d-canvas',
                            '--no-first-run',
                            '--no-zygote',
                            '--single-process', // For GitHub Actions
                            '--disable-gpu',
                            ...strategy.extraArgs
                        ]
                    }};

                                        const proxyServer = process.env.PLAYWRIGHT_PROXY;
                    if (proxyServer) {{
                        launchOptions.proxy = {{ server: proxyServer }};
                        console.log(`Using proxy: ${{proxyServer}}`);
                    }}

                    // Add executable path for self-hosted runners if specified
                    if (process.env.PLAYWRIGHT_BROWSERS_PATH) {{
                        console.log(`Using custom browser path: ${{process.env.PLAYWRIGHT_BROWSERS_PATH}}`);
                    }}
                    
                    if (strategy.browser === 'firefox') {{
                        fallbackBrowser = await firefox.launch(launchOptions);
                    }} else if (strategy.browser === 'webkit') {{
                        fallbackBrowser = await webkit.launch(launchOptions);
                    }} else {{
                        fallbackBrowser = await chromium.launch(launchOptions);
                    }}
                    
                    // Enhanced context options with stealth measures
                    const contextOptions = {{
                        ignoreHTTPSErrors: true,
                        viewport: {{ width: 1920, height: 1080 }}, // More realistic viewport
                        userAgent: strategy.userAgent,
                        javaScriptEnabled: !strategy.extraArgs.includes('--disable-javascript'),
                        // Stealth mode settings
                        locale: 'nb-NO',
                        timezoneId: 'Europe/Oslo',
                    }};
                    // Add mobile viewport for mobile user agent (only for Chromium-based browsers)
                    if (strategy.userAgent && strategy.userAgent.includes('iPhone') && strategy.browser === 'chromium') {{
                        contextOptions.viewport = {{ width: 390, height: 844 }}; // iPhone 14 Pro
                        contextOptions.isMobile = true;
                        contextOptions.hasTouch = true;
                        contextOptions.deviceScaleFactor = 3;
                    }}
                    
                    currentContext = await fallbackBrowser.newContext(contextOptions);
                    
                    // Add stealth mode scripts if enabled
                    if (strategy.stealth) {{
                        await currentContext.addInitScript(() => {{
                            // Override navigator.webdriver
                            Object.defineProperty(navigator, 'webdriver', {{
                                get: () => undefined
                            }});
                            
                            // Override navigator.plugins to look more realistic
                            Object.defineProperty(navigator, 'plugins', {{
                                get: () => [1, 2, 3, 4, 5]
                            }});
                            
                            // Override navigator.languages
                            Object.defineProperty(navigator, 'languages', {{
                                get: () => ['nb-NO', 'nb', 'no', 'nn', 'en-US', 'en']
                            }});
                            
                            // Remove automation indicators
                            window.chrome = {{
                                runtime: {{}},
                            }};
                            
                            // Override permissions API
                            const originalQuery = window.navigator.permissions.query;
                            window.navigator.permissions.query = (parameters) => (
                                parameters.name === 'notifications' ?
                                Promise.resolve({{ state: Notification.permission }}) :
                                originalQuery(parameters)
                            );
                        }});
                    }}
                    
                    currentPage = await currentContext.newPage();
                    usingFallback = true;
                    
                    // Add random delay to appear more human-like
                    await currentPage.waitForTimeout(Math.floor(Math.random() * 2000) + 1000);
                    
                    // Add request/response interceptors for problematic sites (skip for WebKit due to compatibility issues)
                    if (strategy.browser !== 'webkit') {{
                        try {{
                            await currentPage.route('**/*', async (route, request) => {{
                                // Block potentially problematic resources for faster loading
                                const resourceType = request.resourceType();
                                const url = request.url();
                                
                                // Block ads, analytics, and tracking that might slow down sites
                                if (
                                    resourceType === 'image' && url.includes('ad') ||
                                    url.includes('google-analytics') ||
                                    url.includes('googletagmanager') ||
                                    url.includes('facebook.net') ||
                                    url.includes('doubleclick')
                                ) {{
                                    await route.abort();
                                }} else {{
                                    // Continue without touching headers: rewriting Cache-Control on the
                                    // document request made Cloudflare challenge
                                    // norwegian.com with a "Just a moment" page.
                                    await route.continue();
                                }}
                            }});
                        }} catch (routeError) {{
                            console.log(`Warning: Could not set up request interception for ${{strategy.name}}: ${{routeError.message}}`);
                        }}
                    }}
                    
                    // Handle dialogs and popups that might interfere
                    currentPage.on('dialog', async dialog => {{
                        console.log(`Dialog appeared: ${{dialog.message()}}`);
                        try {{
                            await dialog.accept();
                        }} catch (dialogError) {{
                            console.log(`Warning: Could not handle dialog: ${{dialogError.message}}`);
                        }}
                    }});
                }}
                
                // Try both URL variants with current strategy
                for (const [index, candidateUrl] of urlCandidates.entries()) {{
                    try {{
                        console.log(`🔄 ${{strategy.name}} attempt ${{index + 1}}: ${{candidateUrl}}`);
                        
                        // Add random delay before navigation
                        await currentPage.waitForTimeout(Math.floor(Math.random() * 1000) + 500);
                        
                        const response = await currentPage.goto(candidateUrl, {{ 
                            waitUntil: strategy.waitUntil, 
                            timeout: strategy.timeout 
                        }});
                        navigationStatus = response ? response.status() : null;
                        
                        console.log(`✅ ${{strategy.name}} navigation successful`);
                        navigationSuccess = true;
                        browserUsed = strategy.browser;
                        if (navigationStatus === 401 || navigationStatus === 403) {{
                            forbiddenAttempts += 1;
                        }}
                        break;
                        
                    }} catch (attemptError) {{
                        console.log(`❌ ${{strategy.name}} attempt ${{index + 1}} failed: ${{attemptError.message}}`);
                        lastError = attemptError;
                        
                        // Check if we're being blocked
                        if (attemptError.message.includes('net::ERR_CONNECTION_TIMED_OUT') || 
                            attemptError.message.includes('net::ERR_CONNECTION_REFUSED') ||
                            attemptError.message.includes('net::ERR_ABORTED')) {{
                            console.log(`⚠️ Site appears to be blocking automated traffic from this IP`);
                        }}
                        
                        // Skip retry for connection timeout errors to save time
                        if (attemptError.message.includes('Timeout') && 
                            index === 0 && 
                            !attemptError.message.includes('net::ERR_CONNECTION_TIMED_OUT') &&
                            !attemptError.message.includes('Target page, context or browser has been closed')) {{
                            try {{
                                console.log(`🔄 ${{strategy.name}} quick retry: ${{candidateUrl}}`);
                                const retryResponse = await currentPage.goto(candidateUrl, {{ 
                                    waitUntil: 'load', 
                                    timeout: Math.min(strategy.timeout, 45000)
                                }});
                                navigationStatus = retryResponse ? retryResponse.status() : null;
                                console.log(`✅ ${{strategy.name}} navigation successful (retry)`);
                                navigationSuccess = true;
                                browserUsed = strategy.browser;
                                break;
                            }} catch (retryError) {{
                                console.log(`❌ ${{strategy.name}} retry failed: ${{retryError.message}}`);
                                lastError = retryError;
                            }}
                        }}
                    }}
                }}
                
            }} catch (strategyError) {{
                console.log(`❌ Strategy ${{strategy.name}} setup failed: ${{strategyError.message}}`);
                lastError = strategyError;
                
                // Continue to next strategy instead of breaking
                continue;
            }}
        }}
        
        if (!navigationSuccess) {{
            console.log('🚨 All navigation strategies failed - site may be blocking automated traffic');

            let challengeDetected = false;
            try {{
                if (currentPage && !currentPage.isClosed()) {{
                    const challengeTitle = (await currentPage.title().catch(() => '')).toLowerCase();
                    const challengeBody = (await currentPage.textContent('body').catch(() => '')).toLowerCase();
                    const challengeMarkers = ['just a moment', 'attention required', 'cf-chl', 'captcha', 'cf-browser-verification', 'access denied', 'forbidden'];
                    challengeDetected = challengeMarkers.some((marker) =>
                        challengeTitle.includes(marker) ||
                        (challengeBody.length < 3000 && challengeBody.includes(marker))
                    );
                }}
            }} catch (challengeError) {{
                console.log(`Could not inspect final page for challenge: ${{challengeError.message}}`);
            }}

            // Create a comprehensive failure report for blocked sites
            const timestamp = new Date().toISOString()
                .replace(/:/g, '-')
                .replace(/\./g, '_');

            const failureReport = {{
                project: '{escaped_project_name}',
                timestamp: new Date().toISOString(),
                url: '{project_url}',
                total_violations: -1,
                violations: [],
                browser_used: 'none_successful',
                fallback_used: true,
                attempted_strategies: fallbackStrategies.map(s => s.name).join(', '),
                attempted_urls: urlCandidates,
                navigation_failure: true,
                blocked_by_bot_protection: true,
                blocked_by_challenge: challengeDetected,
                error: {{
                    message: challengeDetected
                        ? `Site is presenting a bot/challenge document; a proxy or self-hosted runner may be required.`
                        : `Site appears to be blocking automated traffic. Consider using a self-hosted runner or proxy.`,
                    last_error: lastError?.message || 'Unknown error',
                    details: 'The site may be using WAF/Cloudflare/bot protection that blocks datacenter IPs. All ${{fallbackStrategies.length}} strategies failed.',
                    recommendation: 'Use a self-hosted GitHub runner or residential proxy to bypass IP-based blocking.'
                }}
            }};

            const failureReportPath = path.join(
                outputDir,
                `violations-{escaped_safe_name}-${{timestamp}}-FAILED.json`
            );

            fs.writeFileSync(failureReportPath, JSON.stringify(failureReport, null, 2));
            console.log(`Failure report saved to ${{failureReportPath}}`);
            
            // Don't throw error - just save the failure report
            console.log(`⚠️ Test marked as completed with failure report for {escaped_project_name}`);
            return; // Exit gracefully instead of throwing
        }}
        
        // Wait for page to stabilize. The old fixed 5s sleep was the largest
        // single cost in the run (~8s/page of pure waiting), so use a short
        // bounded settle and let the loading pass below do the real work.
        console.log('Page loaded, waiting for stabilization...');
        await currentPage.waitForTimeout(2000);
        
        console.log(`Final URL: ${{currentPage.url()}}`);
        console.log(`Page title: ${{await currentPage.title()}}`);
        console.log(`Browser used: ${{browserUsed}}`);

        // Classify by status semantics + document content, not a per-page
        // list: 404/410/405 is an error document by definition, 429/5xx is
        // transient (retry once), and 401/403 may still carry the real app
        // document (norwegian.com answers 403 with the homepage HTML).
        // Skip outage/error pages so they do not affect score or streak.
        let pageStatus = typeof navigationStatus === 'number' ? navigationStatus : null;
        const errorDocumentMarkers = [
            'just a moment', 'attention required', 'captcha', 'cf-chl',
            'access denied', 'forbidden', 'page not found', 'not found',
            'method not allowed', 'too many requests', 'something went wrong',
            'server error', 'bad gateway', 'gateway timeout', 'error 403',
            'error 404', 'error 405', 'error 429', 'error 500', 'error 503'
        ];
        // Challenge titles are the reliable signal: the real norwegian.com
        // page contains cf-chl / "enable javascript" strings in its scripts,
        // so matching those in the body would reject a valid page.
        const challengeTitleMarkers = [
            'just a moment', 'attention required', 'cf-chl', 'captcha',
            'cf-browser-verification'
        ];
        const originalStatus = pageStatus;
        const isTransient = originalStatus === 429 || (originalStatus !== null && originalStatus >= 500);
        if (isTransient) {{
            // Rate limit / server error: back off and retry once; a 2xx on
            // the retry is audited like any other page.
            console.log(`HTTP ${{pageStatus}} - retrying once after backoff...`);
            await currentPage.waitForTimeout(8000);
            const retry = await currentPage.reload({{ waitUntil: 'domcontentloaded', timeout: 45000 }}).catch(() => null);
            if (retry) {{
                pageStatus = retry.status();
                navigationStatus = retry.status();
            }}
            await currentPage.waitForTimeout(2000);
        }}
        const status = navigationStatus;
        const isPermanentError = status === 404 || status === 410 || status === 405;
        const stillForbidden = status === 401 || status === 403;
        const stillTransient = status === 429 || (status !== null && status >= 500);

        // A 403 can answer with a JS-required interstitial or challenge
        // before the real document arrives (norwegian.com: 403 + a 2.8k
        // shell, real 17k page after ~4s). Give forbidden pages a bounded
        // moment to settle, then judge.
        let errorPageReal = false;
        if (stillForbidden) {{
            const settle = async () => {{
                const waitStart = Date.now();
                while (Date.now() - waitStart < 10000) {{
                    const maybeTitle = ((await currentPage.title().catch(() => '')) || '').toLowerCase();
                    const maybeBody = ((await currentPage.textContent('body')) || '').toLowerCase();
                    const settled = maybeTitle.trim()
                        && !challengeTitleMarkers.some((marker) => maybeTitle.includes(marker))
                        && maybeBody.length >= 8000;
                    if (settled) return true;
                    await currentPage.waitForTimeout(300);
                }}
                return false;
            }};
            errorPageReal = await settle();
            if (!errorPageReal) {{
                // One reload: a WAF challenge or slow document can clear.
                console.log('403 document not settled - reloading once...');
                const reload = await currentPage.reload({{ waitUntil: 'domcontentloaded', timeout: 45000 }}).catch(() => null);
                if (reload) {{
                    pageStatus = reload.status();
                    navigationStatus = reload.status();
                }}
                await currentPage.waitForTimeout(2000);
                errorPageReal = await settle();
            }}
        }}
        const pageTitle = ((await currentPage.title().catch(() => '')) || '').toLowerCase();
        const bodyText = ((await currentPage.textContent('body')) || '').toLowerCase();
        const looksLikeErrorDocument = errorDocumentMarkers.some((marker) => pageTitle.includes(marker))
            || bodyText.length < 1500
            || (status !== null && status >= 400 && !errorPageReal);
        // 404/410/405 skip outright (resource does not exist); 429/5xx skip
        // when still transient after the retry; 401/403 skip only when the
        // document is a challenge/error rather than the real app page.
        const statusBasedSkip = isPermanentError || stillTransient || (stillForbidden && looksLikeErrorDocument);
        const outageMarkers = [
            'maintenance',
            'under maintenance',
            'site maintenance',
            'scheduled maintenance',
            'planned maintenance',
            'system maintenance',
            'maintenance mode',
            'temporarily down',
            'down for maintenance',
            'site is down',
            'temporarily unavailable',
            'service unavailable',
            'we are currently performing maintenance',
            'we\'ll be right back',
            'we will be right back',
            'be right back',
            'coming back soon',
            'coming soon',
            'under construction',
            '5xx level errors page',
            '4xx level errors page',
            'offline_outer',
            'error 500',
            'error 503',
            'bad gateway',
            'gateway timeout',
            'origin is unreachable',
            'web server is down',
            'ddos protection',
            'request blocked',
            'site is temporarily unavailable',
            'website parked',
            'domain parked',
            'this domain is parked',
            'parked domain',
            'domain for sale',
            'this domain may be for sale',
            'buy this domain',
            'parked free'
        ];
        // Outage pages are small and/or say so in the <title>. Matching the
        // whole body was wrong: full-size pages mention "maintenance" or
        // "temporarily unavailable" in footers/widgets, which skipped 34
        // healthy pages in the 2026-12-28 run (plantasjen.no among them).
        const titleMarker = outageMarkers.some((marker) => pageTitle.includes(marker));
        const bodyMarker = outageMarkers.some((marker) => bodyText.includes(marker));
        const markerBasedSkip = titleMarker || (bodyMarker && bodyText.length < 1500);

        if (statusBasedSkip || markerBasedSkip) {{
            const timestamp = new Date().toISOString()
                .replace(/:/g, '-')
                .replace(/\./g, '_');
            const skipReason = statusBasedSkip
                ? `HTTP status ${{navigationStatus}}`
                : titleMarker
                  ? 'Outage/error marker in page title'
                  : 'Outage/error marker in short page body';
            const skippedReportPath = path.join(
                outputDir,
                `violations-{escaped_safe_name}-${{timestamp}}-SKIPPED.json`
            );

            const skippedReport = {{
                project: '{escaped_project_name}',
                timestamp: new Date().toISOString(),
                url: currentPage.url(),
                total_violations: null,
                skipped: true,
                skip_scoring: true,
                skip_streak: true,
                skip_reason: skipReason,
                http_status: navigationStatus,
                browser_used: browserUsed,
                fallback_used: usingFallback,
                violations: []
            }};

            fs.writeFileSync(skippedReportPath, JSON.stringify(skippedReport, null, 2));
            console.log(`⚠️ Skipped outage/error page for {escaped_project_name}: ${{skipReason}}`);
            console.log(`Skipped report saved to ${{skippedReportPath}}`);
            return;
        }}
        
        // Additional stability checks for problematic sites
        try {{
            // Check if page is responsive
            await currentPage.evaluate(() => document.readyState);
            
            // Wait for potential lazy-loaded content. Bounded: each probe gets
            // 2s and the whole pass is capped at 6s, so a spinner that never
            // hides cannot stall the suite (~40s/page before this change).
            await currentPage.waitForTimeout(1000);
            
            // Check for common loading indicators and wait for them to disappear
            const loadingSelectors = [
                '[class*="loading"]',
                '[class*="spinner"]', 
                '[id*="loading"]',
                '.loader'
            ];
            
            const loadingDeadline = Date.now() + 6000;
            for (const selector of loadingSelectors) {{
                const remaining = loadingDeadline - Date.now();
                if (remaining <= 0) break;
                try {{
                    await currentPage.waitForSelector(selector, {{ state: 'hidden', timeout: Math.min(2000, remaining) }});
                    console.log(`Waited for loading indicator: ${{selector}}`);
                }} catch {{
                    // Ignore if selector not found or still visible
                }}
            }}
            
        }} catch (stabilityError) {{
            console.log(`Page stability check warning: ${{stabilityError.message}}`);
        }}

        // Check for redirect loops (like nille.no json=true issue)
        const finalUrl = currentPage.url();
        const urlParams = new URL(finalUrl).searchParams;
        const jsonParams = urlParams.getAll('json');
        
        if (jsonParams.length > 5) {{
            throw new Error(`Detected redirect loop with ${{jsonParams.length}} json parameters - site may have issues with automation`);
        }}

        // Run accessibility scan with retry logic
        let retryCount = 0;
        const maxRetries = 3;
        let accessibilityResults;

        while (retryCount < maxRetries) {{
            try {{
                console.log(`Running accessibility analysis (attempt ${{retryCount + 1}}/${{maxRetries}})...`);
                
                if (currentPage.isClosed()) {{
                    throw new Error('Page was closed unexpectedly');
                }}

                const builder = new AxeBuilder({{ page: currentPage }})
                    .options({{
                        frameWaitTime: 5000,
                        // The report only contains violations. axe still runs
                        // every rule, but skipping the pass/incomplete node
                        // trees cuts ~30% off the analysis time.
                        resultTypes: ['violations']
                    }});

                accessibilityResults = await builder.analyze();
                console.log('Accessibility analysis completed successfully');
                break;
            }} catch (axeError) {{
                retryCount++;
                const errorMessage = axeError instanceof Error ? axeError.message : String(axeError);
                console.log(`Accessibility analysis attempt ${{retryCount}} failed: ${{errorMessage}}`);

                if (retryCount === maxRetries) {{
                    throw new Error(`Accessibility analysis failed after ${{maxRetries}} attempts: ${{errorMessage}}`);
                }}

                await currentPage.waitForTimeout(5000);
            }}
        }}

        const timestamp = new Date().toISOString()
            .replace(/:/g, '-')
            .replace(/\./g, '_');

        if (!accessibilityResults) {{
            throw new Error('Accessibility analysis failed to produce results');
        }}

        const filePath = path.join(
            outputDir,
            `violations-{escaped_safe_name}-${{timestamp}}-count-${{accessibilityResults.violations.length}}.json`
        );

        const report = {{
            project: '{escaped_project_name}',
            timestamp: new Date().toISOString(),
            url: currentPage.url(),
            total_violations: accessibilityResults.violations.length,
            browser_used: browserUsed,
            fallback_used: usingFallback,
            http_status: pageStatus,
            violations: accessibilityResults.violations.map(violation => ({{
                id: violation.id,
                impact: violation.impact,
                description: violation.description,
                help: violation.help,
                helpUrl: violation.helpUrl,
                tags: violation.tags || [],
                violation_count: violation.nodes.length,
                nodes: violation.nodes.map(node => ({{
                    html: node.html,
                    target: node.target,
                    failureSummary: node.failureSummary
                }}))
            }}))
        }};

        fs.writeFileSync(filePath, JSON.stringify(report, null, 2));
        console.log(`Accessibility report saved to ${{filePath}}`);

        // Generate tag summary using the JavaScript module
        try {{
            generateTagSummary(filePath);
            console.log(`Updated tag summary with data from ${{filePath}}`);
        }} catch (summaryError) {{
            const errorMessage = summaryError instanceof Error ? summaryError.message : String(summaryError);
            console.error(`Failed to update tag summary: ${{errorMessage}}`);
        }}

        console.log(`✅ Found ${{accessibilityResults.violations.length}} accessibility violations (using ${{browserUsed}})`);

    }} catch (error) {{
        console.error(`Error in accessibility test for {escaped_project_name}:`, error);

        const timestamp = new Date().toISOString()
            .replace(/:/g, '-')
            .replace(/\./g, '_');

        const fallbackReportPath = path.join(
            outputDir,
            `violations-{escaped_safe_name}-${{timestamp}}-FAILED.json`
        );

        const fallbackReport = {{
            project: '{escaped_project_name}',
            timestamp: new Date().toISOString(),
            url: currentPage && !currentPage.isClosed() ? currentPage.url() : 'Page Closed or Never Loaded',
            total_violations: -1,
            violations: [],
            browser_used: browserUsed || 'unknown',
            fallback_used: usingFallback,
            attempted_strategies: 'chromium,firefox,webkit',
            error: error instanceof Error ? {{
                message: error.message,
                stack: error.stack,
                cause: error.cause
            }} : 'Unknown error'
        }};

        fs.writeFileSync(fallbackReportPath, JSON.stringify(fallbackReport, null, 2));
        // Don't re-throw error to allow workflow to continue
        console.log(`⚠️ Test completed with error report for {escaped_project_name}`);
    }} finally {{
        // Clean up Firefox browser if we used it
        if (fallbackBrowser) {{
            await fallbackBrowser.close().catch(() => {{}});
        }}
    }}
}});'''

    return filename, content

def main():
    # Create tests directory if it doesn't exist
    tests_dir = 'tests'
    if not os.path.exists(tests_dir):
        os.makedirs(tests_dir)

    # Read projects from JSON file
    with open('projects.json', 'r', encoding='utf-8') as f:
        projects = json.load(f)

    # Generate spec files for each project
    used_filenames = set()
    for project in projects:
        filename, content = create_spec_file(project['name'], project['baseURL'], used_filenames)
        file_path = os.path.join(tests_dir, filename)

        with open(file_path, 'w', encoding='utf-8') as f:
            f.write(content)

        print(f"Created spec file: {file_path}")

if __name__ == "__main__":
    main()