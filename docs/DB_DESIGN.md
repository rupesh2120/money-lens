# Money Lens — Database Design

**Status:** Proposed · **Database:** MongoDB · **Backend access:** Node.js MongoDB driver

This design explains what Money Lens needs to store and how the pieces connect. It follows the [system design](SYSTEM_DESIGN.md), [API design](API_DESIGN.md) and [MVP scope](MVP_SCOPE.md). It is a starting plan, not a finished database schema.

## 1. A simple picture

A MongoDB **collection** is like a folder. Each item inside it is a **document**, similar to a record. An ID connects related documents.

```mermaid
flowchart LR
    U[User] --> A[Assets]
    A --> T[Asset transactions]
    A --> V[Valuations]
    U --> L[Liabilities]
    U --> C[Cash flows and budgets]
    U --> G[Goals]
    G -->|allocations| A
    U --> E[Calendar events]
    E --> R[Reminders]
    U --> I[Import jobs and rows]
```

The mobile app talks to the backend, **not directly to MongoDB**. The backend checks that the signed-in user owns every record and linked record.

## 2. Collections for the first release

Every user-owned document has an `_id`, `userId`, `createdAt` and `updatedAt`. Fields below are the important ones, not a complete list. Optional fields may be absent; missing information must not be treated as zero.

| Collection | What it stores | Main fields |
|---|---|---|
| `users` | Profile and preferences. Sign-in is handled by a separate managed provider. | `authProviderId`, name, date of birth, retirement age, currency, onboarding status, privacy and notification preferences |
| `assets` | Investments, bank balances, property and other assets. | type, name, institution, invested amount, optional quantity, currency, maturity date, linked liability ID |
| `asset_transactions` | Buys, sales and other activity for an asset. | `assetId`, type, date, quantity, price, amount, fees, source |
| `valuations` | Dated values of an asset. | `assetId`, value, currency, valuation date, source, recorded time |
| `liabilities` | Loans, credit cards and other debts. | type, name, outstanding amount, currency, interest rate, EMI, remaining tenure, due date, linked asset ID if applicable |
| `cash_flows` | Income and expense entries. | type, amount, currency, date, category ID, description, optional recurring series ID |
| `categories` | Default and user-created categories, including needs/wants. | name, type, classification, owner for custom categories; default categories are shared |
| `category_rules` | User-editable rules for categorizing entries. | matching condition, category ID, priority, enabled status |
| `budgets` | Monthly spending limits. | category ID, month, amount, currency |
| `recurring_series` | Schedule for repeating income or expenses. | entry template, frequency, start/end dates, time zone and status; each created entry links back to the series |
| `goals` | Savings and retirement goals. | name, target amount and currency, target date, current savings, inflation assumption, priority, status, asset allocations |
| `calendar_events` | Manual events and references to dated financial items. | title, date/time, time zone, event type, optional source type and ID, completion status |
| `reminders` | Reminder settings for events. | event ID, scheduled time, time zone, enabled status |
| `devices` | Devices registered for push notifications. | device ID, protected push token, platform, last updated time |
| `imports` and `import_rows` | CSV upload status and rows awaiting user review. | import ID, protected file reference, status, row data, errors and possible duplicate IDs |
| `jobs` | Background work such as reminders, imports, exports and deletion. | job type, status, scheduled time, attempts, claim/lease and related record ID |
| `data_requests` | Export and account-deletion requests. | request type, status, requested/completed times, protected export reference or retention information |
| `idempotency_keys` | Prevents a retried API request from creating the same item twice. | user ID, route, key, request fingerprint, outcome and expiry |
| `audit_events` | Privacy-safe record of important security and data-access actions. | actor, action, target type/ID, time and outcome; no financial values or tokens |

A goal's **asset allocations** can be a small list inside the goal, with `assetId` and allocated amount. Validate that every linked asset belongs to the user and warn about overlapping allocations. Asset transaction and valuation history are separate collections because they can grow over time.

## 3. Example document

A valuation is stored separately from the asset, so older values are not lost when the user enters a new one:

```json
{
  "_id": "valuation_123",
  "userId": "user_123",
  "assetId": "asset_123",
  "value": "11200.00",
  "currency": "INR",
  "valuationDate": "2026-12-16",
  "source": "manual",
  "createdAt": "2026-12-16T10:00:00Z"
}
```

This is a readable illustration, **not the exact MongoDB storage format**. Store `value` as MongoDB `Decimal128` or a 64-bit integer in minor units; the API sends decimal strings to preserve precision. Dates representing a day stay distinct from UTC timestamps. The backend calculates totals from the records and shows when a value is missing or outdated.

## 4. Important rules

- **Money:** Use decimal-safe calculations and a consistent rounding policy. Keep currency with each amount; never use ordinary floating-point numbers for money. Foreign-currency totals need a dated exchange rate; when none is available, show the gap.
- **Ownership:** Scope every read and write by the authenticated `userId`, including linked IDs, imports and downloads. Store the authentication provider's ID, never passwords or biometric data.
- **Accuracy:** Keep the source and date of financial values. Calculate dashboard totals, loan schedules and retirement estimates from recorded inputs; do not store a calculated value as the only source of truth. Avoid counting an asset, linked liability or transfer twice.
- **Safe changes:** Use a MongoDB replica set and transactions for changes that must happen together, such as confirming selected import rows. A canceled or failed import creates no financial records. Claim background jobs atomically and make retries safe.
- **Deletion and files:** Check links before deleting records; deleting a goal must not delete its assets. Store uploaded files in encrypted object storage, with only a protected reference in MongoDB. Account deletion covers owned records, files, provider access and backups according to the documented retention policy.
- **Protection:** Encrypt data in transit and at rest, restrict database access, keep secrets outside source code, and regularly test backups and recovery. Avoid sensitive data in logs and audit events.

## 5. Useful indexes

An **index** helps MongoDB find records quickly. Start with these and adjust after measuring real usage:

| Collection | Suggested index | Why |
|---|---|---|
| `users` | `authProviderId` — unique | Find one profile for a verified identity. |
| `assets`, `liabilities`, `goals` | `userId` + `createdAt` + `_id` | List a user's records with stable pagination. |
| `asset_transactions`, `valuations` | `userId` + `assetId` + date + `_id` | Retrieve one asset's history in order. |
| `cash_flows` | `userId` + date + `_id` | Show a user's entries for a period. |
| `budgets` | `userId` + category ID + month — unique | Avoid duplicate budgets for the same category and month. |
| `calendar_events` | `userId` + event date + `_id` | Find upcoming events. |
| `jobs` | status + scheduled time | Find due work efficiently. |
| `idempotency_keys` | user ID + route + key — unique; separate expiry index | Prevent duplicate retries and clean up expired keys. |

Indexes improve reads but add storage and make writes a little slower. Confirm exact field names and sort order when API queries are implemented.

## 6. Add later, when needed

Do not create all future collections for MVP. Add them when their features are ready:

| Future feature | Possible collections |
|---|---|
| Simulations and history | `scenarios`, `wealth_snapshots` |
| Family sharing | `households`, `memberships`, `sharing_grants` |
| Insurance and documents | `insurance_policies`, `documents`, `nominees` |
| Connected accounts | `connections` (owner, provider, status, coverage), `consents` (scope, expiry, revocation), `sync_runs` (status and timestamps), `discovered_holdings` (provider IDs, source and review status) |
| Tax | `tax_rule_versions`, `tax_estimates` |
| Subscriptions and AI | `subscriptions`, `entitlements`, `usage_counters` |

Family sharing and financial connections need explicit permissions and approval before release. Detailed fields and retention rules should be designed at that time.

For planned discovery, keep provider-linked identifiers and user-confirmed matches to prevent duplicate holdings. Do not store OTPs or institution passwords. Prefer provider-hosted PAN entry; if storing PAN is demonstrably required, encrypt it, restrict access, define retention/deletion and never log it. Disconnect stops sync; deletion of already saved records is a separate explicit choice.
