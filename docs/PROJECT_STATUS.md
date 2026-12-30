# Money Lens — Project Status

This is the progress log for our hands-on learning project. Update it after each implementation step based on what the learner reports or what can be verified. **A proposed step is not completed until it has actually been done.**

**Last updated:** 30 December 2026

## Current position

The learner created the React Native starter app in `MoneyLensMobile` and reports a successful Android build and launch command. The generated debug APK exists, and the learner confirms the starter screen appears on the emulator. The Node.js backend and MongoDB database have not been set up.

## Progress

| Area | Status | What exists / what remains |
|---|---|---|
| Product and MVP | Planning documented | [PRD](PRD.md), [MVP scope](MVP_SCOPE.md) and [feature matrix](FEATURE_MATRIX.md) describe the intended product. |
| Design | Planning documented | [System](SYSTEM_DESIGN.md), [API](API_DESIGN.md), [database](DB_DESIGN.md) and [Stitch prompt](STITCH_UI_UX_PROMPT.md) are proposals. |
| Mobile app | Starter generated | React Native 0.89.1 with TypeScript and Community CLI; Android build succeeded and the learner confirms the starter screen is visible. Redux is not implemented. |
| Backend | Not started | Node.js, TypeScript and Fastify are planned. |
| Database | Not started | MongoDB and its Node.js driver are planned; no database connection has been verified. |
| Authentication, features and deployment | UI started | Welcome screen is a UI prototype; no authentication provider, backend API or deployment is implemented. |
| Investment discovery | Planned; provider approval needed | The intended connect flow is documented; no integration or access has been verified. Manual entry remains part of the MVP. |

## Repository and environments

The learner chose one repository containing `MoneyLensMobile`, a future backend and `docs`. The generated mobile app currently has its own Git repository and uncommitted changes; preserve them when moving to the root repository. Separate development, staging and production environments are planned; none is configured yet. Do not commit real secrets, private keys or personal financial data.

## Design reference

[Money Lens Stitch project](https://stitch.google.com/projects/10967063497090487293) and [welcome/login screen](https://stitch.google.com/projects/10967063497090487293?node-id=node_5708032324470033231) — use these as visual references for future UI work. The Stitch project and welcome/sign-in screen were successfully viewed after the app update. If access fails in a future session, request a screenshot or export.

## Next suggested step

Root `.gitignore` exists. The learner moved the nested mobile Git metadata to `~/Desktop/money-lens-git-backup/mobile-git`; the backup and its initial commit were verified. App files remain in place. The root repository has not yet been initialized; review the `debug.keystore` exception before staging. Development, staging and production are planned, not configured.

## Activity log

| Date | Step | Result and verification | Next / blocker |
|---|---|---|---|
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
