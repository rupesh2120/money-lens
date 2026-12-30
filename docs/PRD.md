# Money Lens — Product Requirements

**Status:** Draft · **Market:** India · **Platforms:** Android and iOS

Money Lens helps people **track their financial life, understand their financial health and simulate future decisions in one simple app**.

This document explains what the product should do and how users will experience it. Detailed requirements live in the following documents:

- [MVP scope](MVP_SCOPE.md) — the first release and its acceptance criteria.
- [Feature matrix](FEATURE_MATRIX.md) — complete inventory, priorities, user stories and feature-level acceptance criteria.

## 1. Problem and opportunity

People often hold their savings, investments and loans across several institutions. This makes it difficult to answer basic questions: What do I own? What do I owe? Am I saving enough? How could a major decision affect my future?

Money Lens brings these answers together. Users can start by entering information manually and add connections later where available. The app should be useful even when their financial picture is incomplete.

## 2. Who it is for

| User | What they need |
|---|---|
| New earner | Understand income, spending and emergency savings without financial jargon. |
| Individual investor | See investments and liabilities together, with clear values and sources. |
| Family planner | Plan shared goals while keeping each adult's information private. |
| Retirement planner | Compare retirement dates and assumptions without confusing projections with guarantees. |

The first release is for India, with INR, Indian number formatting and financial terminology. Foreign assets retain their original currency and use a dated exchange rate when converted. English is the initial language.

## 3. Product principles

- **Keep it simple:** use familiar words, short forms and progressive disclosure.
- **Start manual:** do not require financial account connections or PAN to get value.
- **Show the evidence:** identify the source and date of a value, and label estimates.
- **Be honest about gaps:** missing information is not zero; incomplete data must be visible.
- **Put users in control:** let them edit, export and delete their data and manage permissions.
- **Use deterministic calculations:** make financial results reproducible and testable.
- **Use AI selectively:** reserve it for optional explanations and difficult document parsing.

## 4. Product scope

### First release

The MVP gives an individual user:

1. A secure account and short, skippable onboarding.
2. A dashboard showing manually recorded assets, debts and cash flow.
3. Investment, expense, budget and loan tracking.
4. Up to three goals and a basic retirement calculator.
5. A basic, explainable financial health score.
6. A calendar, reminders and a simple CSV import.
7. Privacy controls, data export and account deletion.

The detailed release boundary is in [MVP scope](MVP_SCOPE.md). Later releases add simulations, richer analysis, family features and approved integrations.

### Outside the product scope

Money Lens will not execute trades or payments, hold customer funds, file tax returns, guarantee returns or automatically grant family members access. It will not collect institution passwords through scraping. Personalized investment advice and regulated financial-data access require separate legal review and authorization before release.

## 5. Core product experience

### Home: understand the present

The home screen gives a concise picture of net worth, assets, liabilities, monthly cash flow, health indicators and upcoming events. It shows data freshness and important gaps. Users can hide balances and open details when needed.

### Wealth: track what is owned

Users can manually track Indian and international investments, deposits, retirement accounts, insurance-linked investments, property, precious metals, crypto, bank balances and custom assets. Each asset shows only relevant fields, such as quantity, invested amount, current value, maturity and source.

**Connect investments** is a primary Wealth action alongside **Add manually**. With explicit permission and successful provider verification, users can discover and sync supported mutual fund and other investment holdings. Show the provider, coverage and last update; let users review possible duplicates before adding them. PAN may help identify records when an approved provider requires it, but PAN alone does not authorize access or guarantee discovery. Manual entry remains available.

### Money: manage cash flow and debt

Users can record income and expenses, set budgets and track loans or credit-card balances. Categorization uses editable rules. Loan details can include interest rate, EMI, tenure and a repayment schedule when enough information is available.

Later insights can highlight recurring charges, spending trends and changes in lifestyle expenses. They must explain the data and assumptions behind each observation.

### Planning: explore the future

Users can create goals, link savings and estimate the monthly contribution needed. A basic retirement calculator shows projected values and assumptions.

Later, a shared simulation engine will support the Financial Time Machine, Financial Digital Twin, Future Self and decision simulations. Users can compare a baseline with choices such as buying a house, taking a career break or retiring early. Scenarios must never change actual financial records.

### Profile: control the experience

Users manage their account, privacy preferences, data export and deletion from Profile. Later this area also contains connected accounts, documents and subscriptions.

## 6. Key features and phases

| Phase | Focus | Main capabilities |
|---|---|---|
| **1 — MVP** | Establish a reliable snapshot | Manual tracking, dashboard, cash flow, loans, goals, basic retirement, health score, calendar and CSV import. |
| **2 — Planning** | Explain future choices; prioritize investment-connection discovery and provider approval in parallel | Time Machine, Freedom Clock, survival estimate, decision simulations, wealth leaks, lifestyle and salary insights, advanced loan and housing comparisons, subscriptions. |
| **3 — Intelligence** | Reduce manual work | Approved market and broker data, richer imports, family wealth, tax and insurance intelligence, optional AI and Digital Twin. Gmail requires approval. |
| **4 — Connections** | Expand financial coverage | Eligible Account Aggregator and commercial integrations, credit reports, inheritance and generational planning, optional MCP. |

Phases indicate order, not committed dates. A feature only ships when its data, accuracy, privacy and commercial dependencies are ready. See the [feature matrix](FEATURE_MATRIX.md) for the complete list and priorities.

## 7. Navigation and screens

Use five bottom navigation tabs: **Home, Wealth, Money, Planning and Profile**. The calendar opens from Home. AI, when available, is an optional entry point rather than a required tab.

| Screen | What users see | Main actions |
|---|---|---|
| Welcome and profile | Sign-in and optional personal details | Sign in, skip or complete later |
| Home | Net worth, cash flow, health, events and data gaps | Hide balances, add an item, inspect details |
| Wealth | Holdings, values, allocation and freshness | Add or edit assets, import, filter |
| Asset detail | Relevant fields, transactions, value and source | Edit details or update value |
| Money | Income, expenses, budgets and debts | Add an entry, categorize, open a debt |
| Debt detail | Outstanding amount, EMI and repayment schedule | Edit debt, view schedule, set reminder |
| Planning | Goals, retirement and later scenarios | Create a goal or adjust assumptions |
| Goal or retirement | Target, progress, projected result and gaps | Edit inputs, link assets, compare |
| Calendar | Upcoming financial events | Add an event, mark it done, set reminders |
| Import review | Parsed rows, errors and possible duplicates | Correct, select, confirm or cancel |
| Profile | Account, privacy, export and deletion | Change settings or manage data |

Later screens for family, insurance, tax, documents and scenarios should fit within these existing tabs. Use accessible text, simple charts, light and dark themes, and clear loading, error and empty states.

## 8. Main user journeys

**Get started:** Sign up → skip or complete the profile → add an asset and a debt → view the snapshot → optionally add income, expenses and a goal.

**Import data:** Select a supported file → review mapped rows and possible duplicates → correct or select rows → confirm → see imported records and their source. Canceling must leave data unchanged.

**Plan a goal:** Enter a target and date → add current savings → see the required contribution → adjust assumptions or target if it is not feasible.

**Run a future scenario:** Select a decision → change its inputs → compare the projection with the baseline → inspect assumptions. This journey is introduced after MVP.

**Connect investments (planned):** Tap Connect investments → see supported sources and data requested → provide PAN only if the selected provider requires it → complete provider verification and consent → review found holdings and possible duplicates → add selected holdings → see source, coverage and last sync. Users can disconnect and revoke consent or add holdings manually. Missing providers do not mean missing investments do not exist.

## 9. Functional requirements

### Data entry and imports

- Allow users to add, edit and delete records. Ask for confirmation before destructive actions.
- Show only fields relevant to the selected asset or liability type.
- Keep source, effective date, currency and last-updated time with each financial value.
- Flag possible duplicates for review; never merge them silently.
- Show import errors before saving. A retry must not create duplicate records.
- Do not require PAN unless a particular approved integration requires it.

### Calculations and insights

- Calculate financial values using deterministic, versioned logic.
- Show assumptions, relevant dates and missing information alongside estimates.
- Distinguish historical data, manually entered estimates and future projections.
- Do not invent prices, missing accounts, probabilities or tax values.
- Explain the factors behind health scores and alerts. A health score is not a credit rating.
- Offer a manual alternative when an integration is unavailable.

## 10. Release-wide acceptance criteria

The first release is ready when:

1. A new user can register, skip optional questions, add an asset and liability, record income and an expense, and see the resulting snapshot.
2. Records survive an app restart and are isolated from other users. Retries do not duplicate saved data.
3. Goals, retirement estimates and health indicators show their inputs, assumptions and missing-data states. Calculations pass independent reference tests.
4. CSV imports can be reviewed and canceled before saving. Reminders respect user preferences and time zone.
5. Users can export their data and request account deletion. Authentication, access control, backup recovery and accessibility checks pass.
6. Unfinished features are clearly deferred instead of displaying placeholder values.

## 11. Open product decisions

- Confirm the first supported CSV formats and the asset types users need most.
- Validate health-score thresholds and language with users before release.
