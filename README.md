# Restful-Booker API Automation

Playwright + TypeScript test suite covering the full booking lifecycle against [Restful-Booker](https://restful-booker.herokuapp.com).

## Project Structure

```
restful-booker-tests/
├── tests/
├── Api/
├── UI/
├── playwright.config.ts
└── package.json
```

## Test Scenarios

| # | Test | Endpoint | Notes |
|---|------|----------|-------|
| 1 | Authentication | `POST /auth` | Extracts `token` for auth'd requests |
| 2 | Create Booking | `POST /booking` | Extracts `bookingid` for chaining |
| 3 | Read Booking | `GET /booking/:id` | Validates response matches created data |
| 4 | Update Booking | `PUT /booking/:id` | Updates checkout date, requires token |
| 5 | Delete + Confirm | `DELETE /booking/:id` → `GET /booking/:id` | Asserts 201 then 404 |

## Setup & Run

```bash
npm install
npx playwright install          # installs browser binaries (needed even for API tests)
npm test                        # run all tests
```
