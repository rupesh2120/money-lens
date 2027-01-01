# Money Lens — Project Status

This is the progress log for our hands-on learning project. Update it after each implementation step based on what the learner reports or what can be verified. **A proposed step is not completed until it has actually been done.**

**Last updated:** 31 December 2026

## Current position

The mobile prototype opens on Welcome. **Skip setup** leads to Home and five tabs; the learner reports the navigation works on the emulator. Home can open an Add Asset form prototype. Its fields use temporary screen state and Save is disabled; the source has been inspected but the latest form has not been independently tested on the emulator.

## Progress

| Area | Status | What exists / what remains |
|---|---|---|
| Product and MVP | Planning documented | [PRD](PRD.md), [MVP scope](MVP_SCOPE.md) and [feature matrix](FEATURE_MATRIX.md) describe the intended product. |
| Design | Planning documented | [System](SYSTEM_DESIGN.md), [API](API_DESIGN.md), [database](DB_DESIGN.md) and [Stitch prompt](STITCH_UI_UX_PROMPT.md) are proposals. |
| Mobile app | Navigation implemented | React Native 0.89.1 with TypeScript and a typed native stack. The Jest render test passes. Redux is pending. |
| Backend | Local starter running | Express health endpoint present; learner reports the switch works. Source and dependencies inspected; the Express response and compiled build were not independently checked. |
| Database | Local connection configured | Learner reports a working local Mongoose connection to Atlas; source and ignored .env path inspected, but connection and database identity were not independently verified. |
| Authentication | Deferred | Sign-in is disabled. Skip setup is available for prototype testing. Implement authentication and server-side access controls before exposing real financial data. |
| Deployment | Planned | No deployment is configured. |
| Investment discovery | Planned; provider approval needed | The intended connect flow is documented; no integration or access has been verified. Manual entry remains part of the MVP. |

## Repository and environments

The learner chose one repository containing `MoneyLensMobile`, a future backend and `docs`. A single root Git repository is initialized and the user reports pushing it to GitHub; local `main` matches the last locally known `origin/main`. The former nested mobile Git metadata is preserved in `~/Desktop/money-lens-git-backup/mobile-git`. A local development connection is reported working. Separate staging and production services, databases and credentials are planned but not configured. Do not commit real secrets, private keys or personal financial data.

## Design reference

[Money Lens Stitch project](https://stitch.google.com/projects/10967063497090487293) and [welcome/login screen](https://stitch.google.com/projects/10967063497090487293?node-id=node_5708032324470033231) — use these as visual references for future UI work. The Stitch project and welcome/sign-in screen were successfully viewed after the app update. If access fails in a future session, request a screenshot or export.

## Current next step

The learner reports the separated Express backend works; app, route and server files were inspected. The learner reports the automated health test passed; its source and test script were inspected. The learner reports the local Mongoose connection works. Environment selection and local development configuration are present in source; the revised setup has not been reported tested. The database checkpoint is committed as `5b6e96b`; local main matches its last known upstream reference. The user profile model and validation tests are present; test results were not reported. The asset model and offline validation tests are present; test results were not explicitly reported. Learner reports completing exact rupee-to-paise conversion; source and tests inspected, but test results were not independently checked. The valuation model and offline tests are present; test results were not explicitly reported. Valuation date validation and its tests are present; runtime results have not been independently checked. Next: review and commit the model work, then choose a managed identity provider before authenticated asset APIs. Staging and production resources and Atlas user privileges remain unverified. Do not accept real financial data until authentication and secure storage exist. The native Back button and keyboard behavior still need an emulator check.

Continue in small hands-on steps under `AGENTS.md`. The Stitch Add Asset preview previously failed to load; request a screenshot if it remains unavailable. Wealth, Money, Planning and Profile are placeholders. The interaction test follows Welcome through Home to Add Asset.

The learner reports completing the requested checks and pushing the form checkpoint. Local Git shows `a6bad1e` and matches its locally stored upstream reference; no fresh network check was performed. TypeScript and the original 12 tests passed on an earlier independent rerun; newer tests have not been independently rerun here. Review the tracked Android `debug.keystore` separately and keep production signing keys separate.

## Git checkpoints

Before switching to a substantially different feature or topic, tell the learner so they can choose whether to commit and push the current related work. The Add Asset form checkpoint has been committed and the learner reports it was pushed.

## Activity log

| Date | Step | Result and verification | Next / blocker |
|---|---|---|---|
| 30 December 2026 | Connected Welcome and Home | Verified `AppNavigator` uses `replace` for Skip setup. Authentication is deferred. | Check navigation on Android. |
| 30 December 2026 | Updated Jest configuration | The existing render test passed with the local configuration. It does not exercise Skip setup. | Add navigation coverage. |
| 31 December 2026 | Reviewed Add Asset | Added native Back, shared form logic and interaction coverage. TypeScript, ESLint and all 29 tests passed locally. | Verify on device. |
| Date not recorded | Configured Android Back setting | Learner added `android:enableOnBackInvokedCallback="false"`; verified in manifest. Rebuild pending. | Create Home screen and navigator. |
| Date not recorded | Configured Android activity | Learner added `RNScreensFragmentFactory` to `MainActivity.kt`; verified read-only. A rebuild has not yet verified the change. | Configure Android Back behavior, then build navigation. |
| Date not recorded | Installed React Navigation | Learner reported success; verified `package.json` lists navigation core 7.5.5, native stack 7.22.0 and screens 4.31.0. Native configuration and app navigation remain pending. | Configure Android `MainActivity.kt`. |
| Date not recorded | Validated valuation dates | Inspected date checker, model integration and three tests, including the India-time boundary. Learner advanced; test results not independently verified. Mobile still uses device-local date. | Review checkpoint, then choose authentication provider; align date policy before connecting app. |
| Date not recorded | Added valuation model | Learner reports completion; inspected model and tests. Tests and persistence were not independently verified. The model checks real dates but still accepts future dates. | Enforce and test valuation date policy. |
| Date not recorded | Added exact INR conversion | Learner reports completion; bigint converter and three tests inspected. Test results were not independently verified. | Add dated valuation model and offline tests. |
| Date not recorded | Added asset model | Source and three validation tests inspected; test results were not explicitly reported or independently verified. No asset API or saving exists. | Add exact money conversion for valuation storage. |
| Date not recorded | Added user profile model | User model and two validation tests inspected; no save or authentication exists, and test results were not explicitly reported or independently verified. | Add asset model and offline validation tests. |
| Date not recorded | Added environment configuration tests | Learner moved to the next step; inspected three test cases. Test result and revised Atlas connection were not explicitly reported or independently verified. | Create and test the user profile model. |
| Date not recorded | Saved MongoDB checkpoint | Local HEAD is `5b6e96b`, matching the locally stored upstream reference; no fresh network check. Revised connection runtime remains unverified. | Check environment validation and development connection. |
| Date not recorded | Added environment configuration | Inspected environment validation, development script and ignored .env.development; runtime checks not yet reported. Each deployment must supply its own URI; APP_ENV alone does not select or verify the database. | Test development connection and save checkpoint; staging and production remain future work. |
| Date not recorded | Connected local backend to Atlas | Learner reports it works; Mongoose setup, startup code and .env ignore rule inspected. Actual connection, database name and final Atlas privileges were not independently verified. | Configure environment selection and separate resources. |
| Date not recorded | Prepared Atlas user | Learner reports completing the privilege changes for the MoneyLens development user; the final privileges were not independently verified. | Confirm only readWrite on moneylens_dev, then connect backend. |
| Date not recorded | Checked PawsRescue database type | Environment configuration indicates MongoDB Atlas; no connection was attempted and no credentials were copied. | Prepare separate MoneyLens development database access in Atlas. |
| Date not recorded | Saved backend checkpoint | Learner reports pushing; local HEAD is `d3434a8` and matches the locally stored upstream reference. No fresh network verification was performed. | Select a MongoDB development instance. |
| Date not recorded | Reviewed backend checkpoint | Reviewed pending filenames and scanned changed/untracked text for common secret patterns; no matches. Existing tracked Android debug keystore needs separate review; this scan cannot prove the repository is secret-free. Backend dependencies and build output are ignored. | Learner reviews and commits before MongoDB setup. |
| Date not recorded | Added health endpoint test | Learner reports completion; test and npm script inspected. Test was not independently rerun. | Set up a MongoDB development instance and connection. |
| Date not recorded | Separated Express app, route and startup | Learner reports it works; the three source files were inspected. The runtime response and TypeScript build result were not independently verified. | Add an automated health endpoint test. |
| Date not recorded | Switched backend to Express | Learner reports completion; Express dependency and health route inspected. Runtime response and compiled Express build not independently verified. | Separate app, route and server startup. |
| Date not recorded | Built and ran compiled backend | Learner reports `npm run build`, `npm start` and health check worked; inspected `backend/dist/server.js`. No production environment is configured. | Split app from server startup and test health endpoint. |
| Date not recorded | Created local backend and health endpoint | Learner reports the development server responds; inspected backend package, TypeScript configuration and `/api/v1/health`. Production build/start not yet verified. | Verify build and compiled server. |
| Date not recorded | Committed Add Asset checkpoint | Learner reported pushing `a6bad1e`; local branch matches its locally stored upstream reference, without a fresh network check. | Begin the separate backend in small guided steps. |
| Date not recorded | Checked Add Asset prototype | Learner reported the requested checks complete; independently reran TypeScript and 12 tests successfully. Emulator checklist was not independently observed. | Review changes for a Git checkpoint before secure persistence work. |
| Date not recorded | Connected name and amount validation | Learner reported completion; inspected required name/current value, optional invested amount and blur-triggered messages. UI behavior and tests were not independently verified in this step. | Test the form and its utility tests before a Git checkpoint. |
| Date not recorded | Added INR amount checker and tests | Learner reported completion; source and 8 test cases inspected. Tests were not independently run in this step and checker is not yet connected to the form. | Connect both amount inputs to validation. |
| Date not recorded | Connected date validation to form | Learner reported completion; source inspection confirms blur-triggered required/date messages and optional reusable input error props. Emulator behavior not independently checked. | Add amount validation. |
| Date not recorded | Added value-date checker and tests | Learner reported all 3 tests passed; inspected validator and tests in `src/__tests__`. Not yet connected to the form. | Show a validation message in the date field. |
| Date not recorded | Added optional input descriptions | Inspected optional `helperText` in `LabeledInput` and descriptions on the invested amount, current value and value date. No validation or saving exists. | Add date validation; keep the learner informed before changing feature areas. |
| Date not recorded | Added value-date and manual-source UI | Source inspection confirmed date state/input and a manual-source label. Date validity and saving are not implemented. | Add helpful field descriptions. |
| Date not recorded | Made invested amount conditional | Learner reported completion; source inspection confirms the field is hidden before selection and for bank accounts. Hidden state remains in memory; no saving exists. | Add valuation date and source. |
| Date not recorded | Added asset type and institution UI | Learner reported completion; inspected starter asset types, selector, optional institution field, scroll view and disabled Save button. No persistence or validation; emulator behavior not independently checked. | Add type-specific behavior and validation before saving. |
| Date not recorded | Added invested-amount input | Learner reported completion and `AddAssetScreen.tsx` was inspected; optional amount is held as text. Saving and validation remain unimplemented. | Add asset type and institution fields. |
| Date not recorded | Added current-value input | Inspected `LabeledInput` keyboard type support and text-based `currentValue` state; UI behavior was not independently tested. | Add an optional invested-amount field. |
| Date not recorded | Added asset name input | Learner reports completion; inspected `LabeledInput.tsx` and its use in `AddAssetScreen.tsx`. No saving is implemented; runtime behavior not independently checked. | Add current-value input. |
| Date not recorded | Connected Home to Add Asset | Learner reports completion; verified the stack route, callback props and Home button in source. Emulator behavior not independently checked. | Add a reusable input and asset-name field. |
| Date not recorded | Created Add Asset screen skeleton | Verified `src/screens/assets/AddAssetScreen.tsx` exists; learner reports the TypeScript check passed. The screen is not yet connected or functional. | Register its route and open it from Home. |
| Date not recorded | Paused work | Learner requested a pause. Resume with Add Asset UI and navigation; current changes have not been confirmed pushed. | Wait for the learner to resume. |
| Date not recorded | Added Home empty-state card | Learner reports completion; inspected `EmptyStateCard.tsx` and its use in `HomeScreen.tsx`. Emulator appearance not independently checked. | Build the Add Asset screen and its navigation. |
| Date not recorded | Paused Home empty state | Learner requested an explanation of the existing navigation and props before continuing. `EmptyStateCard.tsx` is not present. | Resume Home empty state when requested. |
| Date not recorded | Added five bottom tabs | Learner reports all tabs work; `MainTabs.tsx` and placeholder component verified read-only. Four tabs are placeholders and icons are not yet implemented. | Build the Home empty state. |
| Date not recorded | Refreshed VS Code Source Control | Learner reports duplicate repository display is fixed after reload. Earlier screenshot showed Node 20 in one terminal; switching that terminal to Node 24 has not been confirmed. | Use `nvm use 24` before development commands. |
| Date not recorded | Installed bottom tabs | Learner reports installation; `package.json` and lockfile changes verified. The tabs have not been implemented. | Create the tab navigator and placeholder screens. |
| Date not recorded | Tested navigation on Android | Learner reports the rebuilt app and Welcome-to-Home flow are working on the emulator; Back behavior was not separately described. | Add bottom tabs; add a navigation transition test. |
| Date not recorded | Committed navigation changes | Learner reports pushing commit `1d0b2a7`; local `main` matches its locally stored `origin/main` reference, with no fresh network check. | Rebuild and test navigation on Android. |
| Date not recorded | Created and pushed root repository | Learner reports pushing; local `main` has commit `3fe5d1c` and matches the locally stored `origin/main` reference. No fresh network check was performed. The tracked Android debug keystore needs review; filename checks do not prove the repository is secret-free. | Review debug signing key and start navigation. |
| Date not recorded | Backed up nested mobile Git metadata | Verified the backup directory and initial commit `27aafd2`; no `.git` remains in the mobile app and root Git is not initialized. | Initialize the root repository and review ignore rules before staging. |
| Date not recorded | Checked mobile Git history | Learner reports `27aafd2 Initial commit`; uncommitted mobile work was previously verified. | Preserve the nested Git metadata before root initialization. |
| Date not recorded | Added root .gitignore | Learner created the file; verified read-only. Root Git is not initialized; mobile app still has its own repository with uncommitted changes and a debug keystore exception. | Inspect existing mobile history before planning the root repository. |
| Date not recorded | Refactored welcome screen | At learner request, agent organized screen, form, reusable button and colors; TypeScript, app-source lint and Jest smoke test passed (Watchman disabled). Emulator appearance not yet verified. | Learner checks the emulator; decide Git layout. |
| Date not recorded | Added disabled Continue button | Learner reports completion; disabled button and helper text verified in `App.tsx`. Runtime appearance not independently checked. | Move welcome screen to its own file. |
| Date not recorded | Added sign-in input | Learner reports completion; inspected separate mobile/email state and conditional input in `App.tsx`. Runtime behavior not independently checked. | Add a disabled Continue button. |
| Date not recorded | Added sign-in method selector | Learner reports completion; `App.tsx` contains `useState` and selectable Mobile/Email tabs, verified read-only. Emulator behavior not independently checked. | Add the matching input field. |
| Date not recorded | Updated welcome message | Verified `App.tsx` includes the manual-entry and optional future connection/PAN wording. Emulator appearance has not been independently verified. | Add Mobile and Email choices. |
| 2026-12-30 | Created first welcome screen | Learner reports it is visible on the emulator; `MoneyLensMobile/App.tsx` was verified read-only. | Obtain Stitch screen reference before further visual work. |
| 2026-12-30 | Confirmed starter screen | Learner confirms the React Native starter screen appears on the emulator. | Create the first simple screen by hand. |
| 2026-12-30 | Inspected Android SDK and project directly | SDK platform Android 15/API 35, build tools 35.0.0 and adb 34.0.3 are present. No cmdline-tools directory or configured virtual devices were found at their default locations. The project contains planning docs, but no app source. | Check command-line tools and emulator configuration; compatibility depends on the React Native version chosen. |
| 2026-12-30 | Built and launched Android starter from VS Code | Learner reports `BUILD SUCCESSFUL` and emulator launch; debug APK independently found at `MoneyLensMobile/android/app/build/outputs/apk/debug/app-debug.apk`. Screen visibility not yet confirmed. Android Studio reported as Iguana 2023.2.1 Patch 2. | Confirm starter screen; Studio sync compatibility remains unresolved. |
| 2026-12-30 | Android Studio Gradle sync | Gradle 9.4.1 distribution exists in the wrapper cache; learner reports sync failed with `BuildIdentifier.getName()` in JetBrains Gradle tooling. Likely compatibility issue, not yet confirmed. Generated Android build requests SDK/Build-Tools 37.0.0; prior SDK guidance cited 35/36. | Retry from VS Code and capture failure; check Android Studio version and SDK 37 availability. |
| 2026-12-30 | Increased wrapper timeout and retried | Verified `networkTimeout=60000`; learner reports Gradle download still timed out. Curl HEAD succeeded earlier, but full download and Java network access remain unverified. | Try Gradle sync from Android Studio and inspect any error. |
| 2026-12-30 | Checked Gradle download redirects | Learner’s curl HEAD request reached Gradle, GitHub and the final file with HTTP 200; full download and Java connectivity remain unverified. | Try a longer Gradle wrapper timeout and retry the build. |
| 2026-12-30 | Retried Android build | Learner reports the same Gradle 9.4.1 connection timeout. Verified wrapper URL, 10-second timeout, and default Gradle cache directory read-only. | Diagnose download and redirects from the learner’s VS Code terminal. |
| 2026-12-30 | First Android build attempt | Learner reported a 10-second network timeout downloading Gradle 9.4.1; app installation did not complete. Wrapper configuration verified read-only. | Retry; investigate network access if timeout persists. |
| 2026-12-30 | Created React Native starter | Learner reports successful setup; verified `MoneyLensMobile/package.json`, starter files, Android folder and installed dependencies. React Native 0.89.1. | Start Metro and run Android app; emulator boot and build remain unverified. |
| 2026-12-30 | Started Android emulator setup | Learner reports the emulator is opening; successful boot is not yet confirmed. | Initialize the mobile app after the virtual device finishes booting. |
| 2026-12-30 | Installed Android SDK tools | Learner installed Build-Tools 36.0.0 and command-line tools; verified both in the default SDK directory. | Prepare an Android emulator or physical device. |
| 2026-12-30 | Inspected project and SDK files read-only | Platform 35 and Build-Tools 35.0.0 exist; Build-Tools 36.0.0, `cmdline-tools` and API 35 system image were not found in the default SDK directory. The default AVD folder is empty; a custom AVD location or physical device was not checked. Project has docs and Android Studio `.idea` metadata, but no app source or package manifest. | User to install required tools and choose an emulator or device. |
| 2026-12-30 | Reviewed SDK Platforms screenshot | Screenshot shows Android 10–12L and preview entries installed; Android 15/API 35 is not visible in the cropped list. | Check Android 15/API 35 at the top of the list. |
| 2026-12-30 | Selected Node 24 and confirmed Android Studio | Learner reports Node 24 produced the expected version output and Android Studio is installed; exact Node patch version and Android SDK have not been verified. | Check Android SDK and emulator. |
| 2026-12-30 | Checked Node version manager | Learner reports `node` is under `~/.nvm/versions/node/v20.18.2/bin/node` and `nvm` is available; not independently verified. | Use nvm to install/select a supported Node version, then verify. Android Studio status still unknown. |
| 2026-12-29 | Selected Java 17 in the current terminal | Learner reports `java -version` shows Corretto 17.0.12; user-reported, not independently verified. Setting is session-only. | Check Android Studio and decide how to switch Node versions. |
| 2026-12-29 | Listed installed Java versions | Learner reports Amazon Corretto 17.0.12, 17.0.11 and 17.0.10, plus OpenJDK 22; not independently verified. | Select Java 17 in the current terminal and verify it; check Android Studio. |
| 2026-12-29 | Checked Node.js and Java versions | Learner reports Node v20.18.2 and OpenJDK 23.0.2; not independently verified. Current React Native guidance asks for Node 22.11+ and recommends JDK 17. | Check Android Studio and installed JDKs before choosing changes. |
| 2026-12-29 | Established learning workflow and planning status | Project folder inspected; no application source or package manifest found. | Check development tools with the learner. |

### Template for future entries

| Date | Step | Result and verification | Next / blocker |
|---|---|---|---|
| YYYY-MM-DD | Small task | Completed / reported by user / unverified / blocked; include the relevant check. | Next action or error to resolve. |
