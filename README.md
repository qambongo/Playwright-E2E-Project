# Playwright E2E Project

End-to-end UI tests for the [Rahul Shetty Academy demo e-commerce store](https://rahulshettyacademy.com/client/), written with [Playwright](https://playwright.dev/) and the **Page Object Model (POM)** pattern.

The tests cover the full purchase flow: log in, add a product to the cart, check out, place the order, and look up the order in the order history.

## Project structure

```
.
├── .github/workflows/playwright.yml   # CI: runs the tests on push / pull request
├── playwright.config.js               # Playwright settings (browser, timeouts, reporting)
└── tests/POM/
    ├── Pages/                         # Page Objects: locators + actions for each page
    │   ├── loginPage.js
    │   ├── productsPage.js
    │   ├── checkoutPage.js
    │   ├── thankYouPage.js
    │   ├── orderPage.js
    │   └── orderSummaryPage.js
    ├── Test-Data/                     # Test input as JSON
    │   ├── loginData.json             # login email and password
    │   ├── productsPageData.json      # product to add to the cart
    │   └── checkoutPageData.json      # text typed into the country search box
    └── Tests/                         # Test specs
        ├── loginPage.spec.js
        ├── productsPage.spec.js
        ├── checkOutPage.spec.js
        ├── thankYouPage.spec.js
        ├── orderPage.spec.js
        └── orderSummaryPage.spec.js
```

### How it fits together

- **Page Objects** (`tests/POM/Pages`) each wrap one page of the site. They hold that page's locators and expose actions such as `validLogin()` or `searchProductAddToCart()`, so specs don't deal with selectors directly. If the site's markup changes, only the Page Object needs updating.
- **Test data** (`tests/POM/Test-Data`) is kept in JSON so you can change the user, product or country without editing code.
- **Specs** (`tests/POM/Tests`) chain Page Object actions into a flow. Each spec goes one step further than the one before it:

| Spec | What it does |
| --- | --- |
| `loginPage.spec.js` | Logs in |
| `productsPage.spec.js` | Logs in, adds a product to the cart, goes to checkout |
| `checkOutPage.spec.js` | ...selects a country and places the order |
| `thankYouPage.spec.js` | ...opens the order history from the thank-you page |
| `orderPage.spec.js` | ...finds the new order in the history and opens it |
| `orderSummaryPage.spec.js` | ...checks that the order summary page is shown |

## Prerequisites

- [Node.js](https://nodejs.org/) 18 or later
- An account on the demo store. Put its email and password in `tests/POM/Test-Data/loginData.json`.

## Setup

```bash
npm ci
npx playwright install --with-deps
```

## Running the tests

```bash
# Run all tests (headless Chromium)
npx playwright test

# Run a single spec
npx playwright test tests/POM/Tests/loginPage.spec.js

# Watch the browser while the tests run
npx playwright test --headed

# Step through tests in the Playwright UI
npx playwright test --ui

# Open the HTML report from the last run
npx playwright show-report
```

## Configuration

Main settings in `playwright.config.js`:

- **Browser:** Chromium only, headless. Firefox, WebKit and mobile projects are included but commented out.
- **Workers:** `1`. Tests run one at a time because they all log in as the same user and place orders.
- **Debugging output:** traces, screenshots and videos are kept only for failed tests.
- **Report:** HTML, written to `playwright-report/`.

## Continuous integration

`.github/workflows/playwright.yml` runs the suite on GitHub Actions (Windows, Node 18) on every push and pull request to `main`/`master`.
