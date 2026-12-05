# SauceDemo Playwright UI Tests

[![Playwright UI Tests](https://github.com/AparnaKukkadapu/Playwright_MiniProject/actions/workflows/playwright.yml/badge.svg?branch=main)](https://github.com/AparnaKukkadapu/Playwright_MiniProject/actions/workflows/playwright.yml)

A Playwright and TypeScript test suite with 15 UI tests covering login, product sorting, cart behavior, and checkout.

## Run locally

```bash
npm ci
npx playwright install chromium
npm run test:web -- --project=chromium
```

## View the report

```bash
npx playwright show-report
```

GitHub Actions runs the Chromium suite on pull requests to `main`, pushes to `main`, and daily at 9:00 AM IST. Each run uploads the Playwright HTML report.
