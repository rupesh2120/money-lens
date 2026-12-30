# MVP scope: phase 1

> **Stack update:** [System design](SYSTEM_DESIGN.md) is the current source for technology choices. Earlier Expo, PostgreSQL and state-management references in this document are superseded.

**Goal:** an individual in India can build a useful, private manual snapshot, understand basic cash flow and debt, and make a transparent goal or retirement estimate without connecting financial accounts. See [PRD](PRD.md) and [feature matrix](FEATURE_MATRIX.md) for acceptance details.

## Included

- Verified email or mobile registration, Google/Apple sign-in where supported, optional short profile and skip/resume, secure sessions and OS biometric unlock. No mandatory PAN.
- Home snapshot: manually recorded assets minus liabilities; current values and cost where available, income/expense/savings summary, basic explainable health indicators, upcoming events, privacy mode, dates and incomplete-data states.
- Manual entry/edit/delete for all listed asset categories through relevant type-specific fields, valuations and basic transaction history; property as an asset with a linked debt. No live pricing.
- Income and expense entry, editable categories and deterministic rules, recurring entries, simple monthly budgets, needs/wants and cash flow. No mandatory bank connection.
- Manual loan and credit-card records, fixed-rate EMI and principal/interest schedule where inputs permit; user-entered due dates.
- Up to three active goals, linked asset allocations, progress and required contribution; basic retirement corpus/future-value calculator with editable assumptions and explicit limitations.
- Unified calendar and user-configurable reminders for manually entered dates, including loans, investments and maturities. Push permission is optional and content contains no balances.
- Basic CSV template import for assets and cash flows: validate, preview, map, correct/select, detect possible duplicates and confirm; unsupported files can be entered manually. PDF/CAS/XLSX are later until supported fixtures and parser coverage are verified.
- Free machine-readable data export, account deletion workflow, encryption, access isolation, secure storage, audit, consent and privacy controls, backups and recovery. Accessibility, error/empty/offline states and calculation reference tests are release requirements.

## High-priority connection discovery

Design and validate **Connect investments** alongside the MVP, with manual entry always available. Production connection is a high-priority next release or optional launch enhancement only after provider eligibility, user verification, consent, coverage, cost and legal approval are confirmed. It must not delay the manual MVP. PAN may be requested only when the selected provider needs it; PAN alone cannot retrieve investments. See [connection design](SYSTEM_DESIGN.md#9-planned-investment-discovery).

## Explicitly later

Live pricing, account aggregation, broker/Gmail/bureau integrations, automatic discovery, tax estimates until an independently reviewed FY rule pack exists, insurance inventory beyond user-entered asset records, family sharing, document vault, sophisticated portfolio analytics, advanced tax, full scenario/Digital Twin, FIRE variants, AI, subscription billing and premium reports. Basic retirement is included; advanced projections and the Freedom Clock are later. No execution, custody, personalized advice or mandatory paid connection.

## MVP acceptance and release gate

1. A user can register, skip profile details, add an asset and liability, record income and an expense, and see a correctly dated and attributable partial snapshot after restarting the app.
2. A second user cannot read or change the first user's data. Session revocation, reauthentication for export/deletion and deletion status work; exports preserve the user's records.
3. A goal and retirement estimate reproduce independent examples and show inputs, missing data and assumptions. Invalid/zero-rate/zero-income and stale-value cases have explicit states. Score shows components and coverage; insufficient information never yields a misleading score.
4. A supported CSV previews errors and duplicates; cancel changes nothing, confirmed rows save once and retry is idempotent. Reminder preferences and timezone are respected.
5. Core paths pass accessibility, security, recovery, calculation and representative-device testing. Meet the PRD performance targets or document and approve a launch exception. Privacy notices and operational support are ready.

**Dependencies:** managed identity, PostgreSQL and encrypted storage, push service and platform distribution accounts. Confirm vendor terms and security before launch. No restricted financial-data API is a release dependency. **Deferred promises:** Plus/Pro, AI and integration features must not appear as available at MVP launch.
