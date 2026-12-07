# SauceDemo Playwright Framework Interview Guide

This project is a browser-based UI automation framework for SauceDemo. It uses Playwright Test and TypeScript to cover login, product inventory, cart actions, and checkout. The ten SauceDemo cases passed locally in Chromium, and the first GitHub Actions run succeeded. [Verified GitHub Actions run](https://github.com/AparnaKukkadapu/Playwright_MiniProject/actions/runs/47385811773)

## A 60-second interview answer

> I built a Playwright and TypeScript UI automation framework for SauceDemo. I used the Page Object Model to keep selectors and page actions in one place, with assertions in the specs. For product, cart, and checkout tests, I created a test-scoped login fixture that signs in before the scenario starts. The login specs use Playwright’s regular page fixture so they can test valid, invalid, and locked-out logins directly.
>
> I kept the demo inputs in JSON and exposed them through a shared module. The application URL comes from an environment setting with a SauceDemo fallback. I can run all ten UI cases with one npm command. GitHub Actions runs that same suite in Chromium, uploads the HTML report, and is scheduled for 9 AM India Standard Time every day.

## Project structure

| Location | Responsibility |
|---|---|
| `tests/web/` | Four SauceDemo specs and a Playwright starter example. The `@web` filter selects the ten SauceDemo cases. |
| `pages/` | `LoginPage`, `ProductsPage`, `CartPage`, `CheckoutPage`, and `CheckoutOverviewPage` group locators and actions by screen. |
| `fixtures/sauceDemo.fixture.ts` | Extends Playwright’s test with `loggedInPage` for scenarios that require an authenticated user. |
| `testData/` and `utils/loginData.ts` | Store three JSON credential sets and expose named imports to the login spec and fixture. |
| `playwright.config.ts` | Defines browser projects, test discovery, the base URL, retries, traces, and HTML reporting. |
| `tsconfig.json` | Enables strict type checking and JSON imports. Covers the config, pages, fixtures, utilities, and tests. |
| `.env`, `.env.example`, and `.gitignore` | Keep local environment settings out of Git and provide a template for setup. |
| `.github/workflows/playwright.yml` | Installs dependencies and Chromium, runs the suite, and publishes the report as a CI artifact. |

## How a test runs from start to finish

1. **Select the suite.** `npm run test:web -- --project=chromium` invokes Playwright with `--grep @web` and selects the Chromium browser project.
2. **Resolve the environment.** The config loads the project-root `.env` file when present. `WEB_APP_URL` sets `baseURL`, with `https://www.saucedemo.com` as the fallback. `LoginPage.goto()` calls `page.goto('/')`, which resolves against that URL.
3. **Prepare the browser page.** Playwright provides a page in an isolated browser context for each test. A test requesting `loggedInPage` gets that page after the fixture signs in using the valid demo credentials and verifies the inventory URL. `await use(page)` hands it to the test. Login specs start with the regular `page` so the test controls the credentials and sign-in steps.
4. **Exercise the scenario.** The spec creates page objects with the page supplied by the fixture. Page-object methods fill fields or click controls. The spec uses `expect` to check the resulting UI state. Locator assertions such as `toHaveText()` retry until they pass or time out.
5. **Read the result.** Named `test.step` blocks appear in the HTML report. Open a test to see its setup and actions and, on failure, find the failing step. The config collects a trace on the first retry. CI allows two retries, and local runs default to zero.

### Example to walk through in an interview

Use **TC10, verify order confirmation**. It requests `loggedInPage`, checks the inventory, adds two products and checks the cart badge, removes one product, submits the checkout details, and clicks Finish. The final assertion checks that the heading **Thank you for your order!** is visible. This demonstrates how the fixture, page objects, assertions, and report work together in a single case. [TC10 source](tests/web/CheckoutTest.spec.ts#L141)

## What the suite covers

| Cases | Scenario |
|---|---|
| TC01–TC03 | Valid login reaches inventory. Invalid and locked-out logins show an error. |
| TC04–TC06 | Six product names and prices are visible. The add-to-cart cases cover one and multiple items, with badge counts checked in TC06. |
| TC07 | Adds two items, removes one, and proceeds to checkout. |
| TC08–TC10 | Checks an error when checkout details are blank, submits valid details, and verifies the final order confirmation. |

## Commands to demonstrate

```powershell
npm ci
npx playwright install chromium
npm run test:web -- --project=chromium
npm run test:web -- --project=chromium --list
npx playwright show-report
```

`--list` is a discovery check. The full test command opens a browser engine and exercises SauceDemo. The config also defines Firefox and WebKit, while the verified local baseline and CI job use Chromium.

## How GitHub Actions runs it

The workflow runs on pushes to `main`, pull requests targeting `main`, manual dispatch, and a daily schedule at **9:00 AM IST** using `Asia/Kolkata`. The Ubuntu runner sets up Node.js 24, installs the locked npm dependencies with `npm ci`, and installs Chromium with its system dependencies. It then runs the same command as the local Chromium suite. The config uses one worker on CI and permits two retries.

The final step uploads `playwright-report/` as an artifact for 14 days and attempts the upload even if tests fail. In GitHub, open the workflow run to see the job log and the report artifact. The initial push-triggered run is verified. The schedule was added in a later commit. [Workflow file](https://github.com/AparnaKukkadapu/Playwright_MiniProject/blob/main/.github/workflows/playwright.yml) · [Configuration of daily schedule](https://github.com/AparnaKukkadapu/Playwright_MiniProject/commit/90e7176)

## Interview follow-up questions

### Revision note on environment files

- **`.env`** is the local file Playwright reads. In this project it contains `WEB_APP_URL`. It stays on your computer because environment files can contain private settings or credentials. The project lists `.env` in `.gitignore`.
- **`.env.example`** is the template that goes on GitHub. It shows which settings someone can put in their own `.env`. Use placeholders for anything sensitive. The SauceDemo URL is public, so the template can show it directly.
- **In GitHub Actions**, the project runs with the default SauceDemo URL from `playwright.config.ts` when `WEB_APP_URL` is unset.

**Practice question:** Which file goes on GitHub, and how can someone use it to set up their own local environment?

**Why use page objects?**  
They keep locators and browser actions together. If the login submit selector changes, I update `LoginPage`, and the login specs and fixture keep calling the same method. Assertions stay near the scenario that explains what should happen.

**Why use a fixture for login?**  
Product and checkout tests need login as setup. The fixture performs it on demand with a fresh context for each test, so a checkout test can run on its own. The login specs use the regular page fixture because they test the sign-in behavior itself.

**How do you manage data and environment settings?**  
The demo credential files supply scenario inputs through one shared module. The environment file supplies the target URL. The example environment file is tracked, and the actual environment file stays local. The login cases remain three separately written tests with JSON inputs.

**How would you investigate a CI failure?**  
I’d open the failed run, check its job log, and open the HTML report artifact. I’d identify the failing `test.step` and inspect the retry trace if one was recorded. Then I’d rerun the same case locally in Chromium to check whether the failure is reproducible.

**What would you improve next?**  
I’d make the assertions more specific. TC05 checks cart-link visibility, so I’d check that the cart badge equals one. TC07 clicks Remove, so I’d assert which product remains. TC09 submits valid details, so I’d assert that the checkout overview opened. I’d also select products by name or stable test ID. The current second-item helper uses an index in a list of Add to cart buttons that changes after the first click.
