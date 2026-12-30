# Money Lens — API Design

**Status:** Proposed design, not an implemented API.  
**Related:** [System design](SYSTEM_DESIGN.md) · [MVP scope](MVP_SCOPE.md) · [Feature matrix](FEATURE_MATRIX.md)

This document describes how the mobile app asks the Node.js backend for data or requests a change. It is a starting contract for developers; exact fields and validation must be finalized before implementation. **MVP** endpoints are required for the first release. **Later** endpoints are proposals and should not be presented as available until their features are built and approved.

## 1. How to read this document

An API endpoint is an address for a particular action. For example, `GET /assets` asks for a list of investments or other assets.

| Method | Meaning |
|---|---|
| `GET` | Read information. |
| `POST` | Create something or request a calculation/action. |
| `PATCH` | Change selected fields of an existing item. |
| `DELETE` | Delete an item or revoke access. |

All paths below start with `/api/v1`. The app connects over HTTPS. Financial data belongs to the signed-in user; the backend determines the owner from the verified session, not a user ID supplied by the app.

## 2. Common rules

- **Authentication:** Except for public content or explicitly marked provider callbacks, send `Authorization: Bearer <access-token>`. The backend verifies the token with the managed identity provider and checks permission for each requested record. An ID belonging to someone else returns `404` without revealing whether it exists.
- **Sign-in:** Email/mobile verification, Google/Apple sign-in, token refresh and password recovery use the chosen identity provider's SDK and endpoints. The backend does not accept or store provider passwords. Biometric unlock happens on the device.
- **Dates:** Use `YYYY-MM-DD` for a calendar date and ISO 8601 UTC timestamps for moments. Calendar events also include an IANA time zone such as `Asia/Kolkata`.
- **Money:** Send amounts as decimal strings with a currency, for example `{ "amount": "12500.50", "currency": "INR" }`. Validate supported precision and currency on the server; never convert financial values to ordinary floating-point numbers for calculations. Store using the approach in the [system design](SYSTEM_DESIGN.md).
- **Partial updates:** `PATCH` changes only supplied fields. Required fields cannot be cleared. Resource IDs are opaque strings.
- **Lists:** Use `?limit=20&cursor=...` with a server-set maximum of 100. A response contains `items` and `nextCursor` (`null` at the end). Endpoints may add documented filters and sorting; a cursor must not expose sensitive data.
- **Retries:** Send an `Idempotency-Key` header on create, import commit and other actions marked as retryable. The server binds the key to the user, route and request payload, returns the original result for a repeat, and returns `409` if reused with different data. Set a documented expiry before launch.
- **Sensitive actions:** Export, account deletion and connection changes require recent reauthentication. Never put tokens, financial values or statement contents in logs or notifications.
- **Calculations:** Return assumptions, calculation version, as-of date, data gaps and warnings when applicable. Missing information is `null` or an explicit unavailable status, never an invented zero.
- **Deletion:** Delete endpoints return `204` only after the relevant record is deleted. Account deletion is an asynchronous request with its own status and retention policy. Related records and linked resources must be handled explicitly rather than silently orphaned.

### Responses and errors

Successful single-resource responses use `{ "data": { ... } }`; lists use `{ "data": { "items": [], "nextCursor": null } }`. Action responses specify a status and result where relevant. `204` responses have no body.

| HTTP status | Meaning |
|---|---|
| `200` / `201` / `202` / `204` | Success / created / accepted for background work / completed with no body. |
| `400` / `422` | Malformed request / valid JSON with invalid fields. |
| `401` / `403` | Sign-in required / authenticated but action is not permitted. |
| `404` | Item unavailable to the caller. |
| `409` | Conflict, such as an already completed import or a reused idempotency key. |
| `413` / `415` | File too large / file type unsupported. |
| `429` | Too many requests or quota reached; include `Retry-After` when applicable. |
| `500` / `503` | Unexpected error / temporarily unavailable service. |

Example error, with no sensitive details:

```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Please check the entered amount.",
    "fields": { "amount": "Must be greater than zero." },
    "requestId": "req_123"
  }
}
```

## 3. MVP endpoints

### Account and preferences

| Method and path | Purpose |
|---|---|
| `GET /me` | Get the signed-in user's account and profile. Create the local profile on first verified sign-in if it does not yet exist. |
| `PATCH /me/profile` | Update optional name, date of birth, retirement age, preferred currency and onboarding progress. No PAN required. |
| `GET /me/preferences` | Get privacy, notification and display preferences. |
| `PATCH /me/preferences` | Update selected preferences and notification time zone. |
| `GET /me/sessions` | List the user's recognized sessions or devices, subject to identity-provider support. |
| `DELETE /me/sessions/{sessionId}` | Revoke an owned session through the identity provider. |
| `POST /me/exports` | Request a machine-readable export; returns `202` and a job ID. Requires recent reauthentication. |
| `GET /me/exports/{exportId}` | Check export status and obtain a short-lived download link when ready. |
| `POST /me/deletion-requests` | Request account deletion after recent reauthentication; return `202`, status and relevant retention information. |
| `GET /me/deletion-requests/{requestId}` | Check deletion status while the session remains valid; provide an accessible completion/status channel after sessions are revoked. |

The selected identity provider may perform some session operations directly; confirm its capabilities rather than exposing unsupported actions.

### Dashboard and calculations

| Method and path | Purpose |
|---|---|
| `GET /dashboard?asOf=YYYY-MM-DD` | Return assets, liabilities, net worth, cash flow, upcoming events, data freshness and missing-data indicators. Default to today. |
| `GET /dashboard/health-score` | Return score or insufficient-data status, components, coverage, weights and explanation. |
| `POST /calculations/retirement` | Calculate a basic retirement estimate from supplied inputs; does not save a goal or change the ledger. |
| `POST /calculations/loan-schedule` | Calculate an EMI and principal/interest schedule from supplied inputs; does not save a loan. |

An input-based calculation uses `POST` because it has a request body. It is read-only and can be safely repeated. Show assumptions and limitations with results.

### Assets and transactions

An asset can be an investment, bank balance, property or another supported type. Type-specific fields are validated on the server.

| Method and path | Purpose |
|---|---|
| `GET /assets?type=...` | List owned assets with optional type filter. |
| `POST /assets` | Create a manual asset; retryable with an idempotency key. |
| `GET /assets/{assetId}` | Read an owned asset, its latest valuation and source. |
| `PATCH /assets/{assetId}` | Update permitted asset fields. |
| `DELETE /assets/{assetId}` | Delete an asset after checking linked transactions, goals and other dependencies. |
| `GET /assets/{assetId}/transactions` | List transactions for an asset. |
| `POST /assets/{assetId}/transactions` | Add a manual buy, sale or other supported transaction; retryable. |
| `PATCH /assets/{assetId}/transactions/{transactionId}` | Correct an owned transaction. |
| `DELETE /assets/{assetId}/transactions/{transactionId}` | Delete an owned transaction and recalculate affected totals. |
| `POST /assets/{assetId}/valuations` | Add a dated manual value without erasing its history; retryable. |
| `GET /assets/{assetId}/valuations` | List dated values and their sources. |

### Income, expenses and budgets

| Method and path | Purpose |
|---|---|
| `GET /cash-flows?from=YYYY-MM-DD&to=YYYY-MM-DD&type=income` | List income or expense entries for a period; type is optional. |
| `POST /cash-flows` | Add income or expense, including amount, date, category and optional recurrence; retryable. |
| `GET /cash-flows/{entryId}` | Get one entry. |
| `PATCH /cash-flows/{entryId}` | Correct an entry. |
| `DELETE /cash-flows/{entryId}` | Delete an entry; clarify whether a recurring series or only one occurrence is affected. |
| `GET /categories` / `POST /categories` | List default and custom categories / create a custom category. |
| `PATCH /categories/{categoryId}` / `DELETE /categories/{categoryId}` | Edit or delete a custom category; require a reassignment choice if it is in use. |
| `GET /category-rules` / `POST /category-rules` | List / create editable rule-based categorization rules. |
| `PATCH /category-rules/{ruleId}` / `DELETE /category-rules/{ruleId}` | Change or remove a rule without silently rewriting existing entries. |
| `GET /budgets?month=YYYY-MM` / `POST /budgets` | List / create a monthly category budget. |
| `PATCH /budgets/{budgetId}` / `DELETE /budgets/{budgetId}` | Change / remove a budget. |
| `GET /cash-flow-summary?month=YYYY-MM` | Return income, expenses, savings and savings rate, including unavailable states. |

### Loans and goals

| Method and path | Purpose |
|---|---|
| `GET /liabilities` / `POST /liabilities` | List / create loans, credit cards and other debts. Create is retryable. |
| `GET /liabilities/{liabilityId}` | Read one debt and its recorded terms. |
| `PATCH /liabilities/{liabilityId}` / `DELETE /liabilities/{liabilityId}` | Update / delete an owned debt, checking links first. |
| `GET /liabilities/{liabilityId}/schedule` | Return the calculated schedule or explain missing inputs. |
| `GET /goals` / `POST /goals` | List / create goals. Enforce the active-goal entitlement on the server; create is retryable. |
| `GET /goals/{goalId}` | Return goal details, progress, linked allocations and required contribution. |
| `PATCH /goals/{goalId}` / `DELETE /goals/{goalId}` | Change / delete a goal without deleting linked assets. |
| `PUT /goals/{goalId}/allocations` | Replace the goal's asset allocations after checking ownership and overlap. `PUT` replaces the complete allocation list. |

### Calendar, reminders and devices

| Method and path | Purpose |
|---|---|
| `GET /calendar/events?from=YYYY-MM-DD&to=YYYY-MM-DD` | List owned events in a date range, including linked due dates. |
| `POST /calendar/events` | Create a manual event; retryable. |
| `PATCH /calendar/events/{eventId}` / `DELETE /calendar/events/{eventId}` | Update / delete a manual event and its pending reminders. Linked events must be edited at their source. |
| `GET /reminders` / `POST /reminders` | List / create reminders for an event, with timing and time zone. |
| `PATCH /reminders/{reminderId}` / `DELETE /reminders/{reminderId}` | Change / cancel a reminder and its pending job. |
| `POST /devices` | Register or update a device push token after permission is granted; retryable. |
| `DELETE /devices/{deviceId}` | Remove a device token on sign-out or permission withdrawal. |

### CSV import

The user must review and confirm before any financial record is created. MVP supports the documented CSV template for assets and cash flows.

| Method and path | Purpose |
|---|---|
| `POST /imports` | Upload a CSV as `multipart/form-data`; validate type and size, scan it, create a job and return `202` with an import ID. |
| `GET /imports/{importId}` | Return status: `uploaded`, `processing`, `ready`, `committed`, `canceled` or `failed`. |
| `GET /imports/{importId}/rows` | Return paginated parsed rows, validation errors and possible duplicate matches. |
| `PATCH /imports/{importId}/rows/{rowId}` | Correct an editable row before confirmation. |
| `POST /imports/{importId}/commit` | Commit the selected valid rows atomically; include an idempotency key. Reject invalid selection without partial writes. |
| `POST /imports/{importId}/cancel` | Cancel an uncommitted import; no financial records are created. |

The upload can be processed asynchronously; the app polls the job status. Expire uncommitted files and rows according to the retention policy. Never log file contents.

## 4. Example request and response

**Create an asset**

`POST /api/v1/assets`  
Headers: `Authorization: Bearer <access-token>`, `Idempotency-Key: <unique-key>`

```json
{
  "type": "mutual_fund",
  "name": "My investment",
  "investedAmount": { "amount": "10000.00", "currency": "INR" },
  "currentValue": { "amount": "11200.00", "currency": "INR" },
  "valuationDate": "2026-12-16"
}
```

`201 Created`

```json
{
  "data": {
    "id": "asset_123",
    "type": "mutual_fund",
    "name": "My investment",
    "investedAmount": { "amount": "10000.00", "currency": "INR" },
    "currentValue": { "amount": "11200.00", "currency": "INR" },
    "valuationDate": "2026-12-16",
    "source": "manual",
    "createdAt": "2026-12-16T10:00:00Z"
  }
}
```

IDs and dates are examples. A manual current value is an estimate supplied by the user, not a live market price.

## 5. Later endpoints

These are grouped by feature. Their detailed fields, authorization and provider contracts must be specified when that feature is planned. Standard list/create/read/update/delete patterns from the MVP apply where appropriate. No endpoint below is an MVP dependency.

| Feature | Proposed endpoints | Purpose / gate |
|---|---|---|
| Wealth history and analytics | `GET /wealth/history`, `GET /portfolio/analytics`, `GET /portfolio/holdings/{assetId}/performance` | Historical values, gains, allocation, XIRR/CAGR, benchmarks and portfolio analysis where data is sufficient. Licensed holdings/prices may be required. |
| Insights and alerts | `GET /insights`, `PATCH /insights/{insightId}`, `GET /alert-rules`, `POST /alert-rules`, `PATCH /alert-rules/{ruleId}`, `DELETE /alert-rules/{ruleId}` | Dismiss or snooze findings and configure alerts. Includes wealth leaks, salary/lifestyle trends, blind spots and rule-based autopilot. |
| Scenario engine | `POST /scenarios`, `GET /scenarios`, `GET /scenarios/{scenarioId}`, `PATCH /scenarios/{scenarioId}`, `DELETE /scenarios/{scenarioId}`, `POST /scenarios/{scenarioId}/calculate` | Time Machine, Digital Twin, decisions, FIRE, survival, opportunity cost, housing and debt comparisons. Scenarios do not change actual records. |
| Tax | `GET /tax/rule-years`, `POST /tax/estimates`, `GET /tax/estimates/{estimateId}`, `POST /tax/imports` | Versioned estimates and imports only after reviewed tax rules and appropriate legal review. |
| Insurance | `GET /insurance/policies`, `POST /insurance/policies`, `GET /insurance/policies/{policyId}`, `PATCH /insurance/policies/{policyId}`, `DELETE /insurance/policies/{policyId}`, `GET /insurance/insights` | Track cover, premiums and potential gaps; document permissions apply. |
| Family | `POST /households`, `GET /households/{householdId}`, `POST /households/{householdId}/invitations`, `POST /household-invitations/{invitationId}/accept`, `GET /households/{householdId}/summary` | Invitation and shared view, with explicit adult consent and role checks. |
| Family permissions | `GET /households/{householdId}/grants`, `POST /households/{householdId}/grants`, `DELETE /households/{householdId}/grants/{grantId}` | Give and revoke narrowly scoped sharing; do not expose another adult's data by default. |
| Documents and nominees | `POST /documents`, `GET /documents`, `GET /documents/{documentId}`, `DELETE /documents/{documentId}`, `GET /nominees`, `POST /nominees`, `PATCH /nominees/{nomineeId}`, `DELETE /nominees/{nomineeId}` | Private document vault and nominee records; downloads use short-lived authorized links. |
| Safety and inheritance | `GET /safety/checklist`, `PATCH /safety/checklist/{itemId}`, `POST /emergency-access/grants`, `DELETE /emergency-access/grants/{grantId}` | Checklists and explicitly authorized emergency access; no automatic release. |
| Financial connections | `GET /connections/providers`, `POST /connections`, `GET /connections`, `GET /connections/{connectionId}`, `POST /connections/{connectionId}/sync`, `DELETE /connections/{connectionId}` | Approved AA, broker, bank, Gmail or other provider flows; scope, consent and provider eligibility are required. No PAN-only discovery. |
| Connection consent and discovery | `GET /connections/{connectionId}/consents`, `DELETE /connections/{connectionId}/consents/{consentId}`, `GET /discovery/findings`, `PATCH /discovery/findings/{findingId}` | Review/revoke consent; show only source-supported possible duplicates, dormant or unclaimed records. |
| Credit report | `POST /credit-reports/requests`, `GET /credit-reports/{reportId}` | User-authorized bureau requests after eligibility, contracts and consent review. |
| Market values | `GET /market-data/instruments`, `GET /market-data/quotes`, `GET /market-data/exchange-rates` | Licensed prices, NAVs and FX with source, date and coverage. Never promise live data without rights. |
| Subscriptions | `GET /plans`, `GET /me/entitlements`, `POST /billing/purchases/verify`, `POST /billing/restore` | Show available plans; verify store purchases on server and reconcile entitlements. No user data locked after expiry. |
| Reports | `POST /reports`, `GET /reports/{reportId}` | Request and retrieve permitted reports; enforce entitlements and avoid charging twice for included reports. |
| Education | `GET /education/topics`, `GET /education/topics/{topicId}`, `POST /education/quizzes/{quizId}/attempts` | Read educational content and submit optional quizzes. |
| AI | `POST /ai/questions`, `POST /ai/summaries`, `POST /ai/document-analyses`, `GET /ai/usage` | Optional, consented explanations using verified calculations. Enforce quotas and minimize data. No AI call on dashboard open. |
| MCP | `GET /mcp/connections`, `POST /mcp/connections`, `DELETE /mcp/connections/{connectionId}` | Optional scoped, read-only connection after security review. |

Provider callbacks and app-store event notifications are **server-to-server endpoints**, not normal user endpoints. Authenticate and verify each provider's signature, reject replayed events, process events idempotently, and expose no customer data in the response. Their exact paths and verification depend on the selected provider.

## Investment discovery: proposed connection contract

This high-priority future contract is subject to an approved provider. It does not enable lookup by PAN alone. All calls require the signed-in user's authorization; provider redirects, consent and verification are provider-specific.

| Endpoint | Purpose |
|---|---|
| `GET /connections/providers` | List enabled providers, supported investment types and coverage; omit unavailable providers. |
| `POST /connections` | Start a provider-hosted connection session after reauthentication; return a short-lived authorization URL and opaque session ID. No raw PAN is required by default. |
| `GET /connections/{connectionId}` | Show status, provider, consent scope/expiry, last successful sync, errors and coverage. |
| `POST /connections/{connectionId}/sync` | Request a consent-valid refresh with an idempotency key; return a sync job ID. Enforce provider limits. |
| `GET /connections/{connectionId}/syncs/{syncId}` | Show progress, stale/partial coverage and actionable failures without exposing credentials. |
| `GET /connections/{connectionId}/discovered-holdings` | List provider-returned holdings and possible duplicate candidates for user review. |
| `POST /connections/{connectionId}/discovered-holdings/confirm` | Add selected holdings with an idempotency key; preserve provider IDs and prevent duplicate counting. |
| `DELETE /connections/{connectionId}/consents/{consentId}` | Revoke or initiate provider revocation, stop future sync and report its actual status. |
| `DELETE /connections/{connectionId}` | Disconnect after recent reauthentication; explain retention and offer deletion of previously saved data separately. |

Verify provider callbacks, replay protection and consent before fetching. Do not accept or log OTPs, financial institution passwords or PAN unless an approved provider integration specifically requires a securely designed flow. Review matching must not silently merge manual and connected holdings. Error states include canceled authorization, expired/revoked consent, unsupported institution, partial coverage and unavailable provider.

## 7. MVP implementation checklist

- Define request/response schemas and validation for each MVP endpoint, including asset types and allowed currencies. Publish a versioned OpenAPI specification when implementation begins.
- Test authorization with two users, ownership of nested IDs, reauthentication, session revocation and rate limits.
- Test decimal precision, invalid dates, incomplete data, calculation edge cases and timezone changes.
- Test import cancellation, malformed/oversized files, duplicate rows, atomic commit and repeated requests.
- Test reminder retry behavior, deletion/export status, provider outages and restoration from backup.
- Keep API secrets on the backend, and configure separate development and production environments.
