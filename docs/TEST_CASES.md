# Test Cases — ShopSmart AI

Record the actual result and date after executing each test. These are planned test cases, not pre-claimed test results.

| ID | Module | Test scenario | Expected result |
|---|---|---|---|
| TC-01 | API | Open `/api/health` | API returns status `ok` |
| TC-02 | Auth | Register with valid details | Account created and token returned |
| TC-03 | Auth | Register an existing email | Conflict message displayed |
| TC-04 | Auth | Login with correct credentials | User is authenticated |
| TC-05 | Auth | Login with incorrect password | Login rejected |
| TC-06 | Catalogue | Load products | Product cards are displayed |
| TC-07 | Search | Search a known product keyword | Matching products are shown |
| TC-08 | Filter | Select a category | Only that category is shown |
| TC-09 | Sort | Sort by low price | Products are ordered ascending |
| TC-10 | Product | Open a product detail | Correct product information appears |
| TC-11 | Cart | Add an item | Cart count and cart line update |
| TC-12 | Cart | Increase/decrease quantity | Quantity and subtotal update |
| TC-13 | Checkout | Submit while signed out | User is asked to sign in |
| TC-14 | Checkout | Submit valid shipping details | Demo order is created |
| TC-15 | Orders | View order history | Current user's orders appear |
| TC-16 | Admin | Customer calls admin API | Request is rejected |
| TC-17 | Admin | Admin adds a product | Product appears in catalogue |
| TC-18 | Admin | Admin updates order status | New status is saved |
| TC-19 | AI | Ask for a category/budget | Relevant catalogue suggestions are returned |
| TC-20 | Responsive | Open at mobile width | Layout adapts without horizontal overflow |

## Execution record
| Test ID | Actual result | Pass/Fail | Evidence / screenshot |
|---|---|---|---|
| TC-01 | [Fill after test] | [ ] | [Filename] |
| TC-02 | [Fill after test] | [ ] | [Filename] |
| TC-03 | [Fill after test] | [ ] | [Filename] |
| TC-04 | [Fill after test] | [ ] | [Filename] |
| TC-05 | [Fill after test] | [ ] | [Filename] |
| TC-06 | [Fill after test] | [ ] | [Filename] |
| TC-07 | [Fill after test] | [ ] | [Filename] |
| TC-08 | [Fill after test] | [ ] | [Filename] |
| TC-09 | [Fill after test] | [ ] | [Filename] |
| TC-10 | [Fill after test] | [ ] | [Filename] |
| TC-11 | [Fill after test] | [ ] | [Filename] |
| TC-12 | [Fill after test] | [ ] | [Filename] |
| TC-13 | [Fill after test] | [ ] | [Filename] |
| TC-14 | [Fill after test] | [ ] | [Filename] |
| TC-15 | [Fill after test] | [ ] | [Filename] |
| TC-16 | [Fill after test] | [ ] | [Filename] |
| TC-17 | [Fill after test] | [ ] | [Filename] |
| TC-18 | [Fill after test] | [ ] | [Filename] |
| TC-19 | [Fill after test] | [ ] | [Filename] |
| TC-20 | [Fill after test] | [ ] | [Filename] |
