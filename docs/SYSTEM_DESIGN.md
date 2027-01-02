# Money Lens — System Design

**Purpose:** Explain the main pieces of Money Lens, the technology used for each piece, and how they work together. This is a proposed starting design, not application code.

## 1. The big picture

Think of the mobile app as the **front desk**, the backend as the **office**, and the database as the **filing cabinet**. The app collects and displays information. The backend checks requests and does the calculations. The database stores the records.

```mermaid
flowchart TD
    U[User] --> APP[React Native mobile app]
    APP -->|Sign in| AUTH[Managed authentication]
    APP -->|Secure API requests| API[Node.js backend]
    API -->|Check user identity| AUTH
    API --> DB[(MongoDB database)]
    API --> FILES[Encrypted file storage]
    API --> CALC[Financial calculation module]
    WORKER[Background worker] --> DB
    WORKER --> PUSH[Push notification service]
    PUSH --> APP
    API -. Later, with consent .-> EXT[Approved financial data providers]
    API -. Later, optional .-> AI[AI explanation service]
```

The API is the agreed way the app and backend talk to each other. The worker handles tasks that can run in the background, such as reminders. The dotted lines are **future additions**, not MVP requirements.

## 2. Recommended technology

| Part | Choice | Why it is useful |
|---|---|---|
| Mobile app | **React Native + TypeScript + Community CLI** | Build without Expo, using Android Studio for Android. The shared code can support iOS later. |
| Screen navigation | **React Navigation** | Organizes screens and movement between them. |
| Backend requests | **Axios + feature API files** | Sends GET and POST requests through a shared client, with separate files grouped by feature and endpoint. |
| App and backend data | **Redux Toolkit + React Redux** | Stores shared app state and API results. Slices and async actions manage loading and errors. |
| Backend | **Node.js + TypeScript + Express** | Express handles API requests using a familiar structure similar to PawsRescue. Use a supported Node.js LTS release. |
| Database | **Managed MongoDB** | Stores financial records as documents; use a replica set for transactions and backups. |
| Database access | **Mongoose** | Helps the backend work with MongoDB using models and validation, as in PawsRescue. |
| Sign-in | **Managed authentication provider** | Handles account sign-in and recovery without building authentication from scratch. Choose a provider after checking email, phone, Google and Apple support, cost and security. |
| Private files | **Encrypted object storage** | Stores uploaded files separately from database records. |
| Background tasks | **One Node.js worker and MongoDB-backed job queue** | Schedules reminders and retries. Use atomic job claims and test retries so multiple workers cannot process the same job at once. |
| Notifications | **APNs and FCM** | Apple and Google services deliver notifications to phones. |
| Hosting | **Managed app hosting and managed MongoDB** | Reduces the work of maintaining servers and backups. Choose a provider after reviewing cost, location and security. |

Android is the phone platform; Expo is an optional React Native toolkit. Here we choose React Native without Expo and use Android Studio and its SDK to build and test the Android app. This requires more native setup and maintenance. iOS can still be added later using Xcode on a Mac. Select compatible package versions together. [React Native setup](https://reactnative.dev/docs/getting-started-without-a-framework) · [Node.js release guidance](https://nodejs.org/en/about/previous-releases)

## 3. What each part does

### Mobile app

The app contains the five main areas: **Home, Wealth, Money, Planning and Profile**. It collects user input, displays results and sends requests to the backend over HTTPS, an encrypted connection.

The app may keep recently fetched data in memory for a smoother experience. The MVP does not promise full offline editing. Store session secrets using Android Keystore-backed secure storage, not Redux or ordinary app storage. Biometric unlock protects access to a session on that device; the backend still checks the user's identity.

### Backend

Start with **one backend application** containing organized modules. This is called a *modular monolith*: one application, divided into understandable parts. It is simpler to develop and operate than many separate services.

| Module | Responsibility |
|---|---|
| Accounts | Verify sign-in and manage profile and sessions. |
| Financial records | Manage assets, debts, income, expenses and budgets. |
| Planning | Manage goals and retirement inputs. |
| Calculations | Calculate net worth, cash flow, loan schedules and projections. |
| Imports | Check CSV files and prepare rows for user review. |
| Reminders | Store events and schedule notification jobs. |
| Data control | Handle exports and deletion requests. |

The backend checks that every record belongs to the signed-in user. It validates inputs before saving and returns clear errors if something is missing or invalid.

### Database and file storage

MongoDB holds documents for users, assets, transactions, loans, goals and reminders. Each record is linked to its owner. Store money as integer minor units, such as paise, or MongoDB Decimal128—not ordinary floating-point numbers. Use decimal-safe calculations in Node.js and preserve precision when sending values to the app. Keep the original currency, relevant date and source with financial values. [MongoDB monetary data](https://www.mongodb.com/docs/manual/tutorial/model-monetary-data/)

Uploaded files are stored separately in encrypted object storage. The database keeps a reference to each file, its owner and its status. Restrict file size and type, scan uploads, and give access only to the authorized user. The MVP accepts a supported CSV format; PDF, Excel and other statement formats come later.

### Background worker

A worker is a small process running the same backend project. It checks the job queue for due reminders and sends requests to the notification service. If a temporary failure occurs, it retries safely. Jobs must not create duplicate reminders or records when retried. Notifications should not contain account balances.

## 4. What are Redux, TanStack Query and Prisma?

- **Redux Toolkit and React Redux** are the app’s shared memory. For example, several screens can know whether privacy mode is on. Redux Toolkit helps organize that memory; React Redux connects it to screens.
- **Axios** sends HTTP requests to the backend. Separate endpoint files call a shared Axios client; Redux async actions handle loading, success and errors.
- **RTK Query** and **TanStack Query** are tools for fetching and caching server data. For this project the learner chose Axios with Redux slices and async actions, so neither is part of the current plan.
- **Prisma** is a backend database tool. It provides a structured, typed way for Node.js code to read and write a database. It is not the database itself and does not manage the app’s screens. We plan to use Mongoose, so Prisma is optional. Prisma can work with MongoDB, but its connector has version and transaction requirements that must be checked if adopted later. [Prisma MongoDB guide](https://www.prisma.io/docs/orm/v6/overview/databases/mongodb)

A simple path is: **screen → Redux async action → feature API → Axios → backend → Mongoose → MongoDB**. The response follows the path back to Redux and then to the screen. MongoDB remains the source of saved records. Clear user-specific Redux data on sign-out and prevent older requests from repopulating it. Never store passwords or tokens in Redux.

## 5. Example: adding an investment

1. The user enters an investment and taps **Save**.
2. The app sends the details and the user's session to the backend over HTTPS.
3. The backend verifies the session, checks the input and associates the record with that user.
4. The backend saves the record in MongoDB and updates the calculation used by the dashboard.
5. The app receives the saved result and refreshes the dashboard. If saving fails, it shows an error and lets the user retry.

The backend is the final authority for saved results. A shared TypeScript calculation module may also give an instant preview on the phone, but the saved result is checked by the backend. Calculations must be repeatable, tested and clear about missing information and assumptions.

## 6. Security and reliability basics

- Encrypt data in transit and at rest; keep passwords and secret keys out of the app code.
- Check the signed-in user's permission on every request, including exports and file access.
- Require a fresh sign-in check for sensitive actions such as deletion and export.
- Provide data export, deletion and session revocation. Keep audit records without logging financial values, tokens or document contents.
- Back up the database and files, and test that backups can actually be restored.
- Test calculations against independently checked examples, including zero values, missing inputs and duplicate requests.
- Monitor errors and performance without collecting sensitive financial details. Show users useful error and loading states.

See [security and regulatory details](SECURITY_AND_REGULATORY.md) for the full requirements.

## 7. Build in stages

| Stage | Architecture to add |
|---|---|
| **MVP** | Mobile app, one backend, managed sign-in, MongoDB, CSV import, encrypted storage, calculation module and reminder worker. All financial records can be entered manually. |
| **Next** | Add a shared scenario engine for future projections and decisions, then subscription support when ready. |
| **Later** | Add approved market data, broker or Account Aggregator connections behind separate integration modules. Each requires user consent and provider approval; availability and costs are not assumed. |
| **Optional later** | Add AI for explanations or complex document help. Financial calculations stay in the normal calculation module; opening the dashboard does not call AI. |

Use separate **development**, **staging** and **production** environments, with their own backend services, databases and least-privilege credentials. Use fictional data in development and staging; store deployed secrets in a managed secret store. Only the local development connection has been reported working so far. As usage grows, scale the backend and worker independently only when measurements show a need.

## 8. Related documents

This document supersedes the older stack choices in the technical reference and MVP scope; those documents remain useful for calculation and product requirements.

- [Product requirements](PRD.md) and [MVP scope](MVP_SCOPE.md) describe what to build.
- [Feature matrix](FEATURE_MATRIX.md) contains the full feature inventory and acceptance criteria.
- [Technical reference](TECHNICAL_REFERENCE.md) contains detailed financial calculations and integration research.
- [Security and regulatory reference](SECURITY_AND_REGULATORY.md) contains detailed controls and review gates.

## 9. Planned investment discovery

Make **Connect investments** a prominent Wealth action next to **Add manually**. Start provider evaluation early, but ship live connections only after commercial and legal approval.

1. The app asks the backend which approved providers and asset types are available.
2. The user selects a source and sees what data will be shared, why, for how long, and how to revoke access. PAN is requested only if that provider requires it.
3. The user completes provider-controlled identity verification and consent. An OTP or other verification may be required; the exact steps depend on the provider. PAN by itself is not authentication.
4. An approved provider returns only records it is authorized and able to share. The backend stores source and sync metadata, then presents a review screen with coverage, missing data and possible duplicates.
5. The user selects holdings to add. Later refreshes update connected records safely and do not silently overwrite manual entries. The user can view sync status, disconnect or revoke consent; explain separately what happens to previously saved data.

Evaluate authorized mutual-fund and depository partners, broker APIs, and an Account Aggregator with an eligible FIU or authorized partner. Verify each provider's scope, user verification, sandbox, production eligibility, data rights, pricing and allowed sync frequency; no provider or universal coverage is assumed. User-supplied CAS import is a separate alternative to investigate; it is not a live connection. Manual entry is always available.

Do not log PAN, OTPs, provider credentials or statements. Minimize PAN collection and storage; prefer provider-hosted entry, and if storage is necessary apply encryption, access restrictions, retention limits and deletion. Never collect institution passwords.

Reference: [Government of India AA framework](https://financialservices.gov.in/account-aggregator-framework); [NSDL CAS investor brochure](https://nsdl.co.in/downloadables/pdf/Information%20Brochure%20for%20Investors%20English.pdf). CAS may consolidate records using PAN, but this does not grant a third-party app access based on PAN alone.
