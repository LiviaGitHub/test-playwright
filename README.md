# test-playwright

This project was created to test the **MCP (Model Context Protocol) integration with Claude Desktop**.

The goal was to explore how Claude can read, understand, and interact with a real codebase directly through MCP — suggesting improvements, refactoring code, creating new files, and setting up CI/CD, all from a conversation.

---

## About the project

An end-to-end test suite for [SauceDemo](https://www.saucedemo.com/), a demo e-commerce app commonly used for QA practice. Built with **Playwright** and **TypeScript**, following the **Page Object Model (POM)** pattern.

---

## Tech stack

- [Playwright](https://playwright.dev/)
- TypeScript
- GitHub Actions (CI/CD)

---

## Project structure

```
test-playwright/
├── pages/              # Page Object Model classes
│   ├── LoginPage.ts
│   ├── Inventory.ts
│   ├── InventoryItem.ts
│   ├── Cart.ts
│   ├── Header.ts
│   └── CheckoutPage.ts
├── tests/              # Test specs
│   ├── login.spec.ts
│   ├── sorting.spec.ts
│   ├── cart.spec.ts
│   ├── checkout.spec.ts
│   └── order.spec.ts
├── test-data/          # Reusable test data
│   ├── users.ts
│   └── checkout.ts
├── playwright.config.ts
└── .github/
    └── workflows/
        └── playwright.yml
```

---

## Test coverage

| Spec | Tests |
|---|---|
| `login.spec.ts` | Valid login, invalid credentials, locked out user, problem user, empty fields, logout |
| `sorting.spec.ts` | Sort A→Z, Z→A, price low→high, price high→low |
| `cart.spec.ts` | Add multiple items, badge count, remove one/all items, continue shopping |
| `checkout.spec.ts` | Full happy path, multi-item order, missing fields validation, cancel |
| `order.spec.ts` | Full order flow end-to-end |

---

## Running the tests

Install dependencies:

```bash
npm install
npx playwright install
```

Run all tests:

```bash
npx playwright test
```

Run a specific spec:

```bash
npx playwright test tests/login.spec.ts
```

Run on a specific browser:

```bash
npx playwright test --project=chromium
```

View the HTML report:

```bash
npx playwright show-report
```

---

## CI/CD

Tests run automatically on every push and pull request to `main`/`master` via GitHub Actions, across **Chromium**, **Firefox**, and **WebKit** in parallel. Reports are uploaded as artifacts and retained for 30 days.