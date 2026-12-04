# syntax=docker/dockerfile:1
#
# UUstreak scanner image — runs the Playwright+AXE scan engine inside Kubernetes.
# Built for linux/arm64 on Oracle A1 (see turbolego/uustreak-platform).
#
# The image bakes the repo (specs generator, playwright config, projects.json, js/).
# Runtime entrypoint:
#   1. python3 generate_specs.py          -> tests/*.spec.ts from projects.json
#   2. npx playwright test                -> writes accessibility-reports/*.json
#   3. node js/k8s-sink.js                -> POSTs results to the platform API
#
# Chromium args already include --no-sandbox (playwright.config.ts), so the pod
# can run as a non-root user.

FROM --platform=$TARGETPLATFORM node:20-slim

# System deps for headless Chromium (arm64) on Debian slim.
RUN apt-get update && apt-get install -y --no-install-recommends \
      ca-certificates \
      fonts-liberation \
      libasound2 \
      libatk-bridge2.0-0 \
      libatk1.0-0 \
      libcairo2 \
      libcups2 \
      libdbus-1-3 \
      libdrm2 \
      libgbm1 \
      libglib2.0-0 \
      libnspr4 \
      libnss3 \
      libpango-1.0-0 \
      libx11-6 \
      libxcb1 \
      libxcomposite1 \
      libxdamage1 \
      libxext6 \
      libxfixes3 \
      libxkbcommon0 \
      libxrandr2 \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /app

# Bake the repo. projects.json pins the scan list; the engine reads it at runtime.
COPY package.json package-lock.json tsconfig.json playwright.config.ts generate_specs.py projects.json ./
COPY js/ js/

RUN npm ci
# Install Chromium for the target platform (arm64 in production).
RUN npx playwright install --with-deps chromium

# Non-root user; Chromium + playwright need a writable HOME for its cache.
RUN useradd -m -u 10001 scanner \
    && mkdir -p /app/accessibility-reports \
    && chown -R scanner:scanner /app
USER scanner
ENV HOME=/home/scanner

# WORKERS bounds parallel Chromium instances (default 4 on a 6GB node).
ENV WORKERS=4 CI=1

# set -e: a broken spec generation must fail the Job.
# Playwright "failures" (violations found) are expected — do not fail the pod on them.
# k8s-sink.js MUST run and MUST succeed: a lost scan is a real incident.
CMD ["/bin/bash", "-lc", "set -e; python3 generate_specs.py; npx playwright test --workers \"${WORKERS:-4}\" || echo 'scan completed with violations'; node js/k8s-sink.js"]
