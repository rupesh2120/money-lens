# Money Lens — How to Implement

This is our practical learning guide for building a mobile app and its backend. We will add one short lesson **after each step is actually completed**, using the real commands, file paths and results from this project. It is intended to be readable by a beginner and useful for teaching someone else.

**Current stage:** The learner created the React Native starter app, built it and confirmed the starter screen appears on the Android emulator.

## How we will learn

1. Choose one small task, such as checking tools, creating a screen or adding a backend route.
2. Understand what it is for in a few simple sentences.
3. The agent provides the exact command or code and tells you where to put it. **You type or paste it and run it yourself.**
4. Check the result together. Share an error if something does not work; do not continue on an assumption.
5. Record the verified step here and update [project status](PROJECT_STATUS.md).

We will explain important concepts, such as a Redux store or an API request, without describing every small component property. Examples must use fictional data and must not contain passwords, API keys, PAN or real financial records.

## Preparing an asset for saving

The mobile [request builder](../MoneyLensMobile/src/features/wealth/createAssetRequest.ts) turns the form into an API request, including amounts as text so decimal values are not rounded. The backend [validator](../backend/src/services/validateCreateAsset.ts) checks the fields and converts rupees to whole paise; it rejects an owner supplied by the app because ownership must come from the verified sign-in.

The learner reported completing this step. Mobile and backend TypeScript checks passed, as did the two request-builder tests and five validator tests. To repeat them, run `npx jest src/__tests__/createAssetRequest.test.ts --runInBand --watchman=false` in `MoneyLensMobile`, and `node --import tsx --test src/tests/validateCreateAsset.test.ts` in `backend`.

## Saving a manual asset

The learner reports that saving works. The inspected flow is: Add Asset form → [Axios create request](../MoneyLensMobile/src/features/wealth/api/createAsset.ts) with Firebase token → [assets route](../backend/src/routes/assets.ts) verifies the identity and validates input → [save service](../backend/src/services/saveAsset.ts) uses a transaction for the asset, valuation and retry record → the form dispatches the existing Wealth refresh and returns to Home.

A retry key identifies a repeated save while the form remains open; the server associates it with the verified owner and normalized details. If a save cannot be confirmed after the app closes, check Wealth before repeating it. The learner's runtime and test results have not been independently verified; concurrent retry and transaction integration tests remain pending. Use fictional data during development.

## Showing a saved value in Wealth

The [asset list service](../backend/src/services/assetList.ts) looks up each displayed asset's latest valuation for the same owner. It converts whole paise into rupee text, which the existing Axios request and Redux action deliver to [Wealth](../MoneyLensMobile/src/screens/wealth/WealthScreen.tsx). The [formatter](../MoneyLensMobile/src/utils/formatInrAmount.ts) adds Indian digit grouping without converting the amount to a floating-point number. Missing values show as unavailable.

The learner corrected the large-number test expectation. Mobile TypeScript and all 57 mobile tests passed independently. To repeat: `cd MoneyLensMobile`, then `npx tsc --noEmit` and `npm test -- --runInBand --watchman=false`. A live database check and tests for ownership and latest-value selection remain pending.

## Opening asset details

```text
Wealth card pressed
  → MainTabs passes the asset ID
  → AppNavigator opens Asset Details
  → Asset Details finds that asset in Redux
  → The screen displays its saved information
```

The card's `onPress` sends its ID through callbacks to the stack navigator. The navigator passes that ID to [AssetDetailsScreen](../MoneyLensMobile/src/screens/assets/AssetDetailsScreen.tsx), which finds the corresponding item in Redux. If it is missing, the screen asks the user to return to Wealth. This screen uses the already loaded list; it does not fetch a separate details API. The navigation and screen source were inspected, but emulator behavior is not yet verified. TypeScript passed; the new test currently needs a mock for the Wealth API before the full mobile suite can pass.

The [Stitch project](https://stitch.google.com/projects/10967063497090487293) was reviewed: Wealth uses compact white rows with the asset name, manual/date label, value and navigation cue. Its shared design system uses an off-white background, slate text and blue accents. A dedicated Asset Details screen was not found in the existing designs, so details-screen styling can follow this system without claiming a direct screen match.

## Our planned path

These are topics to learn, **not completed instructions or proof that a feature exists**. We can adjust their order as we learn.

| Stage | What we will learn | Status |
|---|---|---|
| 1. Check the tools | Check Node.js, Android Studio, Android SDK, Java and an emulator or device. | Done for the successful local build |
| 2. Create the mobile app | Initialize React Native with the Community CLI and TypeScript; run the starter app on Android. | Starter screen confirmed on emulator |
| 3. Learn the app structure | Understand components, styles and the Android project folder. Build one small screen. | First welcome screen completed |
| 4. Navigate between screens | Set up React Navigation and move between simple screens. | Not started |
| 5. Share app state | Install Redux Toolkit and React Redux, create a store with `configureStore`, connect the provider and use a small slice. | Not started |
| 6. Create the backend | Set up Node.js, TypeScript and Fastify; create and test a simple route. | Not started |
| 7. Connect MongoDB | Set up a suitable development database, connect with the MongoDB Node.js driver and handle errors safely. | Not started |
| 8. Connect app and backend | Use RTK Query to call the API, show loading/error states and refresh saved data. | Not started |
| 9. Build features gradually | Add authentication, manual assets, cash flow, goals, reminders and imports in small verified steps. | Not started |
| 10. Test and prepare releases | Practice calculation tests, privacy checks, backups and Android builds. | Not started |

**Important:** The app can be built without Expo. Android Studio is a development tool for Android; React Native is the app framework. The backend runs separately, and MongoDB stores data. See [system design](SYSTEM_DESIGN.md).

## Step 1 — Prepare the tools

**Goal:** Get the tools needed to build and run an Android app.

- **Node.js** runs JavaScript tools. We used `nvm` to install and select Node 24, keeping the older Node 20 available.
- **Java (JDK 17)** helps the Android build tools run. Corretto 17 was already installed.
- **Android Studio** provides the Android SDK and an emulator—a virtual Android phone. We installed Android SDK Build-Tools 36.0.0 and command-line tools. The generated project also asks for SDK/Build-Tools 37; the successful build is the evidence it worked in this environment.

The learner ran these commands in the VS Code terminal to check and select the tools:

```bash
node --version
java -version
/usr/libexec/java_home -V
nvm install 24
nvm use 24
export JAVA_HOME=$(/usr/libexec/java_home -v 17)
export PATH="$JAVA_HOME/bin:$PATH"
java -version
```

**Result:** The learner reported Node 24 and Java 17.0.12. The Java and Android path exports apply to the current terminal session; a new terminal may need them again.

## Step 2 — Create the app

**Goal:** Generate a React Native starter app while keeping our planning documents.

In the VS Code terminal, we ran:

```bash
cd ~/Desktop/money-lens
export ANDROID_HOME="$HOME/Library/Android/sdk"
export PATH="$PATH:$ANDROID_HOME/emulator:$ANDROID_HOME/platform-tools"
npx @react-native-community/cli@latest init MoneyLensMobile
```

This created `MoneyLensMobile/`. Its `App.tsx` contains the starter screen, `android/` contains Android build files, and `package.json` lists the app's tools and commands. The starter uses React Native 0.89.1. We inspected the generated files and dependencies.

## Step 3 — Run the app on Android

**Goal:** See the starter app on the virtual phone.

We opened an Android emulator, then used two VS Code terminals:

**Terminal 1 — Metro:** Metro prepares and serves the JavaScript code while we develop.

```bash
cd ~/Desktop/money-lens/MoneyLensMobile
npm start
```

**Terminal 2 — Android build:** This builds and installs the app on the emulator.

```bash
cd ~/Desktop/money-lens/MoneyLensMobile
npm run android
```

Leave Metro running while using the development app. A new terminal may need `nvm use 24`, Java 17 and the Android environment variables selected again.

**What happens behind the scenes:** The command starts the project's Gradle wrapper (`android/gradlew`). Gradle uses the Android project and SDK to build a debug app and install it on the emulator. The debug APK was found in `android/app/build/outputs/apk/debug/`.

**Trouble we encountered:** Gradle's first download timed out. We changed `networkTimeout` from `10000` to `60000` in `android/gradle/wrapper/gradle-wrapper.properties`. A further attempt still timed out; after trying Android Studio sync, Gradle 9.4.1 was present in the cache. Android Studio Iguana sync showed a separate tooling error, but the later VS Code build succeeded. We cannot say exactly why the download finally succeeded.

**Result:** The learner reported `BUILD SUCCESSFUL` and confirmed the starter screen is visible on the emulator. A separate Android Studio build was not needed.

## Step 4 — Create the Money Lens placeholder screen

**Goal:** Replace the default React Native starter screen with our first simple Money Lens screen.

**Where:** Open `money-lens/MoneyLensMobile/App.tsx` in VS Code. We **replaced all of its contents** with the following code and saved the file:

```tsx
import {StyleSheet, Text, View} from 'react-native';
import {SafeAreaProvider, SafeAreaView} from 'react-native-safe-area-context';

function App() {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.screen}>
        <View style={styles.content}>
          <Text style={styles.title}>Money Lens</Text>
          <Text style={styles.subtitle}>
            Your financial life, made simple.
          </Text>
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#F7F8FA',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  title: {
    color: '#172435',
    fontSize: 32,
    fontWeight: '700',
  },
  subtitle: {
    color: '#5D6B7A',
    fontSize: 16,
    marginTop: 8,
  },
});

export default App;
```

**What this does:**

- `App` is a component—a function that describes what should appear on the screen.
- `SafeAreaProvider` and `SafeAreaView` keep the content within the phone's safe display area.
- `View` groups the content; `Text` displays the app name and subtitle.
- `StyleSheet.create` defines the light background, text colors and spacing.
- `export default App` makes this component available as the app's main screen.

**How we checked:** Metro was running and the Android emulator was open. After saving `App.tsx`, the screen refreshed. The learner confirmed they could see **Money Lens** and “Your financial life, made simple.” The file was also inspected read-only.

This is a **placeholder**, not the finished Stitch design. We will use the Stitch reference for later visual work when it is accessible.

**Next:** Review the Stitch welcome/login design before adding further visual details.

## Step 5 — Explain optional connections

**Goal:** Give users accurate expectations about manual entry and future connections.

The learner updated [`App.tsx`](../MoneyLensMobile/App.tsx) with a `privacyNote` below the welcome text. It says users can add investments manually and that planned optional connections may require PAN and permission. A `privacyNote` style controls its color and spacing.

**Result:** The change was verified in the file. Its appearance on the emulator has not been independently checked. No connection or sign-in feature was added.

**Next:** Add a simple Mobile/Email selector as a first step towards the Stitch sign-in design.

## Step 6 — Select Mobile or Email

**Goal:** Let the user choose a sign-in method on the welcome screen.

The learner added `useState` to [`App.tsx`](../MoneyLensMobile/App.tsx), starting with `mobile`. Two `Pressable` tabs call `setSignInMethod` when tapped. The selected tab gets a white background, and accessibility state identifies which tab is selected. `useState` keeps track of the choice while the screen is open.

**Check:** Tap Mobile and Email; the selected background should move. The learner reported completion, and the code was inspected. Emulator behavior was not independently checked. This is a UI selector, not authentication.

**Next:** Add a field for the selected method.

## Step 7 — Add a mobile or email field

**Goal:** Show the right input for the selected sign-in method.

The learner added `TextInput` and two pieces of state in [`App.tsx`](../MoneyLensMobile/App.tsx). The label, placeholder, keyboard and displayed value change with the selected tab. Separate state keeps the mobile number and email address when switching tabs. No data is sent or saved to a server.

**Check:** Enter a value in each tab and switch back. The learner reported completion; the code was inspected read-only, but the emulator behavior was not independently checked.

**Next:** Add a disabled Continue button until real sign-in is connected.

## Step 8 — Add the Continue button

**Goal:** Show the next sign-in action while making clear it is not ready yet.

The learner added a disabled `Pressable` button and a “Sign-in is coming soon” message in [`App.tsx`](../MoneyLensMobile/App.tsx). A disabled button cannot be pressed; it does not pretend authentication is implemented.

**Result:** The learner reported completion and the code was inspected. Runtime appearance was not independently checked.

**Next:** Move the screen into its own file, then extract reusable components and shared styles in small steps.

## Step 9 — Organize the welcome screen

**Goal:** Keep the app easier to understand and extend by giving each part a clear job. At the learner's request, the agent made this refactor.

- [`App.tsx`](../MoneyLensMobile/App.tsx) is the entry point. It provides the safe area and displays the welcome screen.
- [`WelcomeScreen.tsx`](../MoneyLensMobile/src/screens/welcome/WelcomeScreen.tsx) arranges the brand, heading, form and privacy message.
- [`SignInForm.tsx`](../MoneyLensMobile/src/screens/welcome/SignInForm.tsx) contains the Mobile/Email selection and the separate input values. `useState` remembers the selected tab and the text while the screen is open.
- [`PrimaryButton.tsx`](../MoneyLensMobile/src/components/PrimaryButton.tsx) is a reusable button. The screen disables it until real authentication is added.
- [`colors.ts`](../MoneyLensMobile/src/theme/colors.ts) keeps shared colors in one place. The `.env` setup will wait until the app needs configuration; mobile app bundles cannot safely hold secrets.
- `tsconfig.json` excludes generated build folders so TypeScript checks our source instead of generated dependency copies.

**Checks:** `tsc --noEmit`, app-source ESLint and the existing Jest render test passed. The first Jest attempt could not start Watchman in the sandbox, so it was rerun with `--watchman=false`. The full lint command reported warnings from generated iOS build files; the app-source lint check passed. The screen still needs a visual check on the emulator.

**Important:** Mobile/email inputs are a UI prototype. Continue is disabled, no credentials are sent, and no provider or optional investment connection is implemented. Google/Apple sign-in and Skip setup are not connected.

**Next:** Verify the screen visually and decide whether Git should cover the full project or only the generated mobile app.

## Planned: one repository and separate environments

We chose one Git repository for the mobile app, future backend and documentation. The React Native generator already created a separate repository inside `MoneyLensMobile`, so we must preserve its existing history and uncommitted work before setting up the root repository. The learner ran `git log --oneline -3` inside `MoneyLensMobile` and reported one initial commit (`27aafd2`). The learner moved `MoneyLensMobile/.git` to `~/Desktop/money-lens-git-backup/mobile-git`. The backup and original commit were verified; the app files stayed in place. The root repository was later initialized and the learner reports pushing it. Read-only inspection found root commit `3fe5d1c`, with local `main` matching the locally stored `origin/main` reference; the remote was not freshly queried. The root history starts separately from the backup.

We plan three environments: **development** for building, **staging** for testing and **production** for real users. Each should use its own backend, database and credentials. Never use real customer data for testing. Mobile app configuration is visible in the app bundle, so secrets stay on the backend in a secure secret store. Local `.env` files should be ignored; a committed `.env.example` contains placeholders only.

The learner created a root `.gitignore`; its contents were inspected. A `.gitignore` prevents matching untracked files from being added accidentally. It does not protect files already tracked or remove secrets already committed. The mobile repository also has its own `.gitignore`, including an exception for `debug.keystore`; review that exception during the repository migration. While the mobile repository remains separate, its parent ignore file is outside that repository and does not govern it. Once the root repository contains the app normally, both ignore files apply and the more specific file can override the root. Before any public push, inspect the staged file list and scan for secrets; if a real secret was committed, revoke or rotate it and address history before publishing.

## Step 10 — One Git repository

**Goal:** Track the app and documentation together, with room for the backend later.

The learner created a root `.gitignore`, backed up the generated mobile app’s `.git` metadata outside the project, initialized Git at `money-lens`, committed and reported pushing it. `git status --short --branch` showed local `main` matched its last known `origin/main`. A tracked `MoneyLensMobile/android/app/debug.keystore` was found; inspect its role before changing or publishing signing configuration. A debug key must never be treated as a production signing key. Filename checks are not a complete secret scan.

**Next:** Review the debug signing setup and build the app navigation in small hands-on steps. Development, staging and production remain planned, not configured.

## Step 11 — Install navigation libraries

**Goal:** Prepare the app to move between screens.

From `MoneyLensMobile`, the learner ran:

```bash
npm install @react-navigation/native @react-navigation/native-stack react-native-screens
```

React Navigation manages screen changes, native stack provides a stack of screens, and React Native Screens connects them to native screen behavior. Safe area support was already installed.

**Result:** The learner reported installation success. The packages were verified in `package.json`; navigation is not configured yet. Installing changed `package.json` and `package-lock.json`.

**Next:** Configure the Android activity, then create the navigator and Home screen.

## Step 12 — Configure Android screen restoration

The learner added the `Bundle` and `RNScreensFragmentFactory` imports and set `supportFragmentManager.fragmentFactory` in `onCreate` in [`MainActivity.kt`](../MoneyLensMobile/android/app/src/main/java/com/moneylensmobile/MainActivity.kt). This helps native navigation restore screens when Android recreates the activity.

**Result:** The file was inspected; a native rebuild has not yet verified it. **Next:** Configure Android Back behavior, then create navigation.

## Step 13 — Configure Android Back

The learner added `android:enableOnBackInvokedCallback="false"` to the `<application>` tag in `android/app/src/main/AndroidManifest.xml`, following React Navigation's setup guidance. The file change was inspected; a native rebuild is still pending.

**Next:** Add a navigator and an empty Home screen, then rebuild the Android app.

## Step 14 — Connect Welcome to Home

With the navigation libraries and Android setup from steps 11–13 in place, [App.tsx](../MoneyLensMobile/App.tsx) renders the [typed navigator](../MoneyLensMobile/src/navigation/AppNavigator.tsx). [WelcomeScreen](../MoneyLensMobile/src/screens/welcome/WelcomeScreen.tsx) calls `onSkip`. The navigator uses `navigation.replace('Home')` so Back should skip Welcome. [HomeScreen](../MoneyLensMobile/src/screens/home/HomeScreen.tsx) is a placeholder while authentication is deferred.

Jest initially failed on an unexpected `export`. The [Jest configuration](../MoneyLensMobile/jest.config.js) now lets Jest transform navigation dependencies. From `MoneyLensMobile`, `npm test -- --runInBand --watchman=false` runs the render test. The test passed with the local Jest binary. Rebuild Android and check Skip setup and Back on the emulator to verify the transition.

## Git — Save the navigation step

The learner staged the navigation and documentation changes, committed them as `Add welcome and home navigation`, and reported pushing them. Local Git showed commit `1d0b2a7` and matched its last known `origin/main`; the remote was not freshly queried.

**Android check:** The learner later reported that the rebuilt app and navigation work on the emulator. Android Back behavior was not separately confirmed. A focused automated transition test remains to be added.

**Next:** Add bottom tabs for the main app areas.

## Step — Install bottom-tab navigation

The learner ran `npm install @react-navigation/bottom-tabs` in `MoneyLensMobile`. This updates `package.json` (the dependency list) and `package-lock.json` (the exact resolved dependency versions). Both should be committed together.

**Result at that step:** `@react-navigation/bottom-tabs` was present in the package files. The five tabs were implemented in the following step. The learner reported VS Code's duplicate Source Control display was fixed after a window reload. One terminal screenshot showed Node 20, so use `nvm use 24` before running development commands. **Next:** Create a tab navigator and placeholder screens.

## Step — Add the main navigation tabs

The learner created `src/navigation/MainTabs.tsx` and `src/components/PlaceholderScreen.tsx`, then changed `AppNavigator.tsx` to open the tab navigator after Welcome. The navigator lists Home, Wealth, Money, Planning and Profile. A reusable placeholder accepts a `title` prop for screens not built yet.

**Check:** The learner reported that all five tabs work; the navigation files were inspected. Icons and real functionality for the four placeholder screens remain future work.

**Next:** Build a clear Home empty state without inventing financial data.

## Step — Home empty-state card

The learner created [`EmptyStateCard.tsx`](../MoneyLensMobile/src/components/EmptyStateCard.tsx) and used it in [`HomeScreen.tsx`](../MoneyLensMobile/src/screens/home/HomeScreen.tsx). The reusable component receives its title and description as props, so other screens can use the same card with different text.

**Result:** Learner reported completion and both files were inspected. Emulator appearance was not independently checked. The previous `message` style remains unused and can be removed during later cleanup.

**Resume after the pause:** Add an asset screen and connect Home to it, in small hands-on steps. No real saving exists yet.

## Step — Create the Add Asset screen

**Goal:** Give the upcoming manual asset feature its own screen file.

The learner created [`AddAssetScreen.tsx`](../MoneyLensMobile/src/screens/assets/AddAssetScreen.tsx) with a heading and description. It uses the shared colors and a safe area. The learner reports `npx tsc --noEmit` passed; the source file was inspected read-only.

The screen is a skeleton: it does not yet have a form, save data, or appear in navigation. **Next:** Register it in the stack and open it from Home.

## Step — Navigate from Home to Add Asset

**Goal:** Open the Add Asset screen when the user taps a button on Home.

The learner registered the `AddAsset` route in [`AppNavigator.tsx`](../MoneyLensMobile/src/navigation/AppNavigator.tsx), passed an `onAddAsset` function through [`MainTabs.tsx`](../MoneyLensMobile/src/navigation/MainTabs.tsx), and used it on the reusable button in [`HomeScreen.tsx`](../MoneyLensMobile/src/screens/home/HomeScreen.tsx).

The function is passed **down** through props:

```text
AppNavigator → MainTabs → HomeScreen → button
```

When the button is tapped, the function runs and asks the stack navigator to open `AddAsset`. Passing it down keeps Home and the reusable button from needing to know the stack’s details. Android Back should return to Home.

**Result:** The learner reported completion and the route, props and button were inspected. Emulator behavior was not independently verified. **Next:** Add a reusable text field and use it for the asset name. No asset is saved yet.

## Step — Add a reusable labeled input

The learner created [`LabeledInput.tsx`](../MoneyLensMobile/src/components/LabeledInput.tsx) and used it on [`AddAssetScreen.tsx`](../MoneyLensMobile/src/screens/assets/AddAssetScreen.tsx). The screen keeps `assetName` in React state and passes its value and `setAssetName` callback to the input. When text changes, the callback updates the screen state.

**Result:** Learner reported completion and both source files were inspected. The value stays in temporary screen memory; there is no database save yet. **Next:** Add a current-value field without using floating-point money calculations.

## Step — Add a current-value input

The learner extended [`LabeledInput.tsx`](../MoneyLensMobile/src/components/LabeledInput.tsx) with an optional `keyboardType` prop, then added a `currentValue` state and a decimal-keyboard field to [`AddAssetScreen.tsx`](../MoneyLensMobile/src/screens/assets/AddAssetScreen.tsx). The amount stays as text for now; no validation, calculation or saving is implemented.

**Result:** The source changes were inspected. Emulator keyboard behavior was not independently checked. **Next:** Add an optional invested-amount field using the same reusable input.

## Step — Add an invested-amount field

The learner reused `LabeledInput` in [`AddAssetScreen.tsx`](../MoneyLensMobile/src/screens/assets/AddAssetScreen.tsx) for an optional invested amount. `investedAmount` is kept in React state as text, separate from `currentValue`. This does not calculate a return or save data.

**Result:** Learner reported completion and the source was inspected. **Next:** Add an asset-type choice and optional institution field; leave saving disabled until persistence exists.

## Step — Choose an asset type and enter an institution

**Goal:** Let the user choose what kind of asset they are describing and enter an optional institution, while keeping the form easy to extend.

- [`assetTypes.ts`](../MoneyLensMobile/src/constants/assetTypes.ts) holds a short starter list and the `AssetType` type. More asset types from the PRD still need to be added.
- [`AssetTypeSelector.tsx`](../MoneyLensMobile/src/screens/assets/AssetTypeSelector.tsx) turns that list into selectable buttons. It receives the selected value and an `onSelect` callback as props.
- [`AddAssetScreen.tsx`](../MoneyLensMobile/src/screens/assets/AddAssetScreen.tsx) holds the selected type and institution in `useState`. When a type is tapped, the selector calls `onSelect`, which updates the screen’s state. A `ScrollView` lets the longer form scroll.
- The institution uses the reusable [`LabeledInput`](../MoneyLensMobile/src/components/LabeledInput.tsx). The existing `PrimaryButton` is disabled and explains that saving is not available yet.

**Flow:** `assetTypes.ts → AssetTypeSelector → onSelect → AddAssetScreen state`. The arrow shows how the choices and selection reach the screen.

**Check:** The learner reported completion and the files were inspected. Emulator behavior was not independently verified. The form is a prototype: its values are temporary, the amount fields are text, and validation, type-specific fields, valuation date/source and saving are still to be built.

**Next:** Make fields relevant to the selected asset type and add clear validation before enabling Save. Keep real financial data out of the app until secure authentication and persistence are ready.

## Step — Show fields for the selected asset type

In [`AddAssetScreen.tsx`](../MoneyLensMobile/src/screens/assets/AddAssetScreen.tsx), the learner wrapped the invested-amount input in `assetType !== null && assetType !== 'Bank account'`. React shows it only after choosing a type other than Bank account.

**Result:** Learner reported completion; source was inspected. Hidden text remains in memory if the user changes types. Before implementing saving, ensure irrelevant hidden values are not submitted. **Next:** Capture the date and manual source of the entered value.

## Step — Record a value date and source

The learner added `valuationDate` state and a Value date input in [`AddAssetScreen.tsx`](../MoneyLensMobile/src/screens/assets/AddAssetScreen.tsx), plus the text “Source: Manually entered.” The date tells users when the value applies, not necessarily when the asset was purchased.

**Result:** The code was inspected. The date is still text; validation and saving are not implemented. **Next:** Explain potentially confusing fields with optional helper text.

## Step — Add helpful descriptions to form fields

The learner added an optional `helperText` prop to [`LabeledInput.tsx`](../MoneyLensMobile/src/components/LabeledInput.tsx), then used it to explain invested amount, current value and value date on the Add Asset screen. The input displays a short description only when the prop is provided.

**Result:** The updated source was inspected. The date is still unvalidated and nothing is saved. **Next:** Add date validation within the same Add Asset feature.

Before changing to a substantially different feature, tell the learner so they can choose whether to commit and push the related work first.

## Step — Check whether a value date is real

The learner created [`isValidValuationDate.ts`](../MoneyLensMobile/src/utils/isValidValuationDate.ts), which checks the `YYYY-MM-DD` format, the number of days in each month and leap years. The tests are in [`src/__tests__/valuationDate.test.ts`](../MoneyLensMobile/src/__tests__/valuationDate.test.ts).

Run the tests from `MoneyLensMobile` with:

```bash
npm test -- --runInBand --watchman=false src/__tests__/valuationDate.test.ts
```

**Result:** The learner reported all three tests passed; the validator and test source were inspected. The checker is not connected to the form yet. **Next:** Show a helpful message after leaving an invalid date field.

## Step — Show date validation in the form

The learner added optional `onBlur` and `errorText` props to [`LabeledInput.tsx`](../MoneyLensMobile/src/components/LabeledInput.tsx). In [`AddAssetScreen.tsx`](../MoneyLensMobile/src/screens/assets/AddAssetScreen.tsx), `dateTouched` becomes true after leaving the field; the form then checks the date and passes a helpful error to the input.

**Result:** The learner reported completion and the code was inspected. Emulator behavior was not independently verified. Saving remains disabled. **Next:** Validate money input as text.

## Step — Check the format of rupee amounts

The learner created [`isValidInrAmount.ts`](../MoneyLensMobile/src/utils/isValidInrAmount.ts) and [`inrAmount.test.ts`](../MoneyLensMobile/src/__tests__/inrAmount.test.ts). The checker accepts digits with an optional decimal point and one or two decimal places, including zero. It rejects blank input, negative signs, currency symbols, commas and extra decimal places. Amounts stay as text; this is format validation, not a money calculation or storage method.

**Check:** From `MoneyLensMobile`, run `npm test -- --runInBand --watchman=false src/__tests__/inrAmount.test.ts`. The learner reported completion and the source was inspected; the tests were not independently rerun. **Next:** Connect this checker to both amount fields, accounting for the invested amount being optional and hidden for bank accounts.

## Step — Validate the name and amounts in the form

The learner connected `isValidInrAmount` to the current-value and optional invested-amount fields in [`AddAssetScreen.tsx`](../MoneyLensMobile/src/screens/assets/AddAssetScreen.tsx). Separate `useState` flags track whether each field was left; an empty asset name and invalid amounts then show messages through the reusable input. A blank invested amount is allowed. No amount is converted to a floating-point number.

**Result:** The learner reported completion and the source was inspected; UI behavior was not independently verified. Save is still disabled. **Next:** Run the checks and test the form; then take a Git checkpoint before starting a substantially different area. Form-level validation, asset-type coverage, secure persistence and backend authentication remain future work.

## Step — Check the Add Asset prototype

The learner reported completing the form checks. The agent independently reran `tsc --noEmit` and `npm test -- --runInBand --watchman=false` from `MoneyLensMobile`: TypeScript passed and all 12 existing tests passed across three suites. The emulator checklist was not independently observed. These tests cover date and amount utilities and app rendering; they do not prove secure saving or every screen interaction.

**Next:** Review and commit the related form changes as a checkpoint before beginning secure persistence and backend work. Save is still disabled; authentication, a backend and MongoDB have not been implemented.

## Step — Validate Add Asset and test navigation

The [stack](../MoneyLensMobile/src/navigation/AppNavigator.tsx) uses MainTabs as the parent of Home to avoid duplicate route names. Add Asset uses the native header for Back. The [form hook](../MoneyLensMobile/src/screens/assets/useAssetForm.ts) keeps input state and validation together and clears the invested amount and its error when switching to Bank account.

Compare decimal strings at two fractional digits to avoid rounding near the signed 64-bit paise limit. Compare value dates with the local calendar day to avoid UTC date shifts.

From `MoneyLensMobile`, run `npm test -- --runInBand --watchman=false`. All 29 tests passed, including the [interaction test](../MoneyLensMobile/src/__tests__/addAsset.test.tsx). Check the native header and keyboard separately on an emulator.

## Git — Save the Add Asset checkpoint

The learner reports committing and pushing the form work as `Add asset entry form and validation`. Local Git shows commit `a6bad1e` and matches its last known upstream reference; this was not freshly checked over the network. The next stage is a separate Node.js backend. The form is still a prototype and Save remains disabled.

## Step — Start the Node.js backend

**Goal:** Run a small server that answers a health-check request. The learner created a separate `backend` folder and installed Fastify, TypeScript, Node types and `tsx` using npm. The npm scripts were set to `dev` (`tsx watch src/server.ts`), `build` (`tsc`) and `start` (`node dist/server.js`).

[`backend/tsconfig.json`](../backend/tsconfig.json) tells TypeScript to compile files from `src` into `dist`. At that stage, `backend/src/server.ts` created a Fastify app and responded to `GET /api/v1/health` with `{"status":"ok"}`. It was later switched to Express, as described below. It listens on `127.0.0.1:3000`, so it is local to the Mac.

**Check:** The learner reports `npm run dev` and `curl http://127.0.0.1:3000/api/v1/health` worked. Source and configuration were inspected; the response was not independently requested. Root Git ignore rules cover `backend/node_modules` and `backend/dist`. No authentication, financial-data endpoint or database is implemented.

**Next:** Build the TypeScript server and test the compiled JavaScript with `npm start`.

## Step — Build and run the compiled backend

The learner reports stopping the development server, running `npm run build` and `npm start` from `backend`, and receiving the expected response from `curl http://127.0.0.1:3000/api/v1/health`. The generated `backend/dist/server.js` was verified. TypeScript creates JavaScript in `dist`; Node runs that output. This was a local test, not a production deployment.

**Next:** Separate route setup from server startup so we can test the health endpoint without opening a network port.

## Step — Switch the backend to Express

**Goal:** Use the framework familiar from PawsRescue while keeping TypeScript. From `backend`, the learner ran `npm uninstall fastify`, `npm install express` and `npm install -D @types/express`. Express handles requests; the types help TypeScript understand Express.

In [`backend/src/server.ts`](../backend/src/server.ts), `express()` creates the app, `app.get` handles `/api/v1/health`, and `app.listen` starts the local server. Check with `npm run dev` and, in another terminal, `curl http://127.0.0.1:3000/api/v1/health`; the expected response is `{"status":"ok"}`.

**Result:** The learner reported completion; Express and the route were verified in the files. The response was not independently checked, and the previous compiled build predates this change; run `npm run build` again before `npm start`. No database or authentication is configured.

**Next:** Separate the route, app setup and server startup into small files.

## Step — Organize the Express backend

The learner separated startup into [`server.ts`](../backend/src/server.ts), Express setup into [`app.ts`](../backend/src/app.ts), and the health route into [`health.ts`](../backend/src/routes/health.ts). The flow is `server.ts → app.ts → health.ts → response`. The app mounts the router at `/api/v1`; the route adds `/health`. This also lets a test import the app without starting the server.

**Check:** Run `npm run dev` from `backend`, then `curl http://127.0.0.1:3000/api/v1/health` in another terminal. Expected: `{"status":"ok"}`. The learner reported it works; source was inspected, but the runtime and build were not independently verified.

**Next:** Add an automated health endpoint test.

## Step — Test the health API

The learner installed `supertest` and `@types/supertest`, then created [`health.test.ts`](../backend/src/tests/health.test.ts). It imports the Express app and checks that `GET /api/v1/health` returns HTTP 200 and `{"status":"ok"}` without starting the server manually. The `test` script in [`backend/package.json`](../backend/package.json) builds TypeScript and runs Node’s test runner.

**Check:** Run `npm test` from `backend`. The learner reports completion; the test and script were inspected but not independently rerun. **Next:** Set up a development MongoDB instance and connect to it.

## Step — Connect the local backend to MongoDB Atlas

The learner installed Mongoose and added [`database.ts`](../backend/src/config/database.ts) to read `MONGODB_URI` and connect. [`server.ts`](../backend/src/server.ts) waits for the connection before starting Express. The backend scripts load an ignored local `.env` file. The URI and credentials must remain private.

**Check:** From `backend`, run `npm run dev`, then request `http://127.0.0.1:3000/api/v1/health` from another terminal. The learner reports it works; source and the `.env` ignore rule were inspected, but the connection was not independently tested. Atlas user privileges and the database identity still need confirmation.

**Environments:** This is a local development setup. Separate staging and production backends, databases and credentials have not yet been configured. Do not use real financial data until authentication and protection are implemented.

## Step — Select a backend environment

[`environment.ts`](../backend/src/config/environment.ts) checks that `APP_ENV` is development, staging or production and that `MONGODB_URI` is present. The local `npm run dev` script sets development and loads the ignored `.env.development`; `npm start` expects the hosting environment to supply its settings. [`database.ts`](../backend/src/config/database.ts) reads these values and connects using Mongoose. `.env.example` is a placeholder-only guide.

The URI has the same variable name in all environments, but each backend must receive its own value and separate database credentials. `APP_ENV` is only a label: it does not select or verify which database the URI points to. Check deployment configuration and database-user permissions for each environment.

**Check:** From `backend`, run `npm test` and `npm run dev`, then in another terminal request `curl http://127.0.0.1:3000/api/v1/health`. The implementation was inspected; runtime checks for this revised setup have not been reported. Staging and production resources are not configured.

## Step — Test environment settings

The learner created [`environment.test.ts`](../backend/src/tests/environment.test.ts) to check valid settings, invalid environment names and a missing URI. The test uses a fictional address and restores environment variables after each case; it does not connect to MongoDB. Run `npm test` from `backend`. The file was inspected; the test result was not explicitly reported or independently verified.

**Next:** Build a simple user profile model and test its validation.

## Step — Define a user profile model

The learner created [`user.ts`](../backend/src/models/user.ts) with a required identity-provider ID, optional name, default currency and timestamps. The unique setting declares a MongoDB index; validation alone does not enforce uniqueness. [`user.test.ts`](../backend/src/tests/user.test.ts) checks required ID, name trimming and currency without saving data.

**Check:** Run `npm test` in `backend`. Source and tests were inspected; test results were not explicitly reported or independently verified. No sign-in or user creation endpoint exists.

## Step — Define an asset model

[`asset.ts`](../backend/src/models/asset.ts) defines an owner, asset type, name, optional institution, currency and timestamps. [`asset.test.ts`](../backend/src/tests/asset.test.ts) checks required fields, accepted values and an unsupported type without saving data. The backend must eventually derive the owner from a verified session.

**Check:** Run `npm test` from `backend`. Source was inspected, but test results were not explicitly reported or independently verified. **Next:** Convert money precisely before adding dated valuation storage.

## Step — Convert rupees to paise exactly

[`inrAmount.ts`](../backend/src/utils/inrAmount.ts) converts rupee text to whole paise using `bigint`, accepts up to two decimal places and checks the signed 64-bit upper limit. [`inrAmount.test.ts`](../backend/src/tests/inrAmount.test.ts) covers examples, the limit and invalid input without saving data. For example, `125.50` becomes `12550n` paise.

**Check:** Run `npm test` from `backend`. The learner reports completion; the files were inspected but tests were not independently rerun. The converter is not yet connected to a save API. **Next:** Define a dated valuation model.

## Step — Define a dated asset valuation

[`valuation.ts`](../backend/src/models/valuation.ts) defines a valuation with owner and asset references, `valuePaise` as a Mongoose BigInt, currency, calendar date, source and timestamps. The converter supplies exact paise. [`valuation.test.ts`](../backend/src/tests/valuation.test.ts) checks required fields, exact conversion, a leap day and invalid values in memory. Separate valuations allow history.

**Check:** Run `npm test` in `backend`. The learner reports completion; source was inspected but tests and MongoDB storage were not independently verified. The model currently accepts future dates; authentication, ownership enforcement, saving and BSON round-trip verification remain pending.

## Step — Validate valuation dates

[`valuationDate.ts`](../backend/src/utils/valuationDate.ts) checks the calendar date and rejects future days using Asia/Kolkata time. [`valuation.ts`](../backend/src/models/valuation.ts) calls it as a model validator. [`valuationDate.test.ts`](../backend/src/tests/valuationDate.test.ts) covers invalid dates, future dates and the India-time day boundary. The mobile form currently uses the device-local date and must be aligned before integration.

**Check:** Run `npm test` from `backend`. Source and tests were inspected; the latest runtime result was not explicitly reported or independently verified. No asset API, sign-in or ownership enforcement exists yet.

## Step — Prepare Firebase Authentication

The learner reports creating a Firebase development project and enabling Email/Password sign-in. Email-link sign-in was left disabled. Firebase will handle sign-in, while the backend must verify tokens and enforce ownership. No Firebase SDK or backend token verification has been configured yet. Development, staging and production require separate resources and credentials.

## Step — Configure Firebase for Android

The learner reports registering the Android app and downloading its configuration. Inspected `@react-native-firebase/app` and `auth` 27.2.0 in the mobile package, the Google Services plugin in both Android Gradle files, and the presence of ignored `android/app/google-services.json`. The Android app ID is `com.moneylensmobile`. The learner reports the requested Android rebuild completed; output was not independently inspected. The configuration file is kept local by project convention; Firebase describes its identifiers as non-secret. Service-account private keys must remain private.

**Check:** From `MoneyLensMobile`, run `npm run android` with an emulator running. The build and runtime have not yet been reported or independently verified. Firebase sign-in and backend token verification are not implemented.

## Step — Create an email sign-in service

[`authService.ts`](../MoneyLensMobile/src/services/authService.ts) trims the email and passes it with the unchanged password to Firebase. [`authService.test.ts`](../MoneyLensMobile/src/__tests__/authService.test.ts) replaces Firebase with a mock and checks the arguments without connecting to Firebase. The UI is not connected yet.

**Check:** Run `npm test -- --runInBand --watchman=false src/__tests__/authService.test.ts` from `MoneyLensMobile`. Learner reports completion; the code was inspected but the test result was not independently checked. Backend verification and email verification are not implemented.

## Step — Manage sign-in state

[`useEmailSignIn.ts`](../MoneyLensMobile/src/screens/welcome/useEmailSignIn.ts) checks for empty fields, calls the sign-in service and provides loading and generic error states. It returns a success flag to a future form. Passwords and Firebase errors are not logged.

**Check:** Run `npx tsc --noEmit` from `MoneyLensMobile`. The learner reports completion; source was inspected but the TypeScript result was not independently verified. The hook is not connected to the UI and sign-in is not yet complete.

## Step — Test sign-in hook behavior

The learner created [`useEmailSignIn.test.tsx`](../MoneyLensMobile/src/__tests__/useEmailSignIn.test.tsx) covering empty input, a failed sign-in and a successful sign-in with a mock. The file was moved to the intended test folder and inspected. Run `npm test -- --runInBand --watchman=false src/__tests__/useEmailSignIn.test.tsx` from `MoneyLensMobile`. The test result has not been independently verified.

## Step — Connect the email sign-in form

[`SignInForm.tsx`](../MoneyLensMobile/src/screens/welcome/SignInForm.tsx) shows a password field for Email and calls [`useEmailSignIn`](../MoneyLensMobile/src/screens/welcome/useEmailSignIn.ts), which calls the Firebase service. The form shows loading, a generic error or a success message; mobile sign-in remains disabled. The password field is cleared after success. App render tests mock the service.

**Flow:** `SignInForm → useEmailSignIn → authService → Firebase → success/error`. The learner reports successful sign-in using a development Firebase user; source was inspected, but runtime and tests were not independently verified. The form does not navigate on success. Email verification, backend token verification, session handling and ownership enforcement are still required.

**Check:** From `MoneyLensMobile`, run `npx tsc --noEmit` and `npm test -- --runInBand --watchman=false`; then sign in on the emulator with a Firebase development user. Do not record or share the user's password.

## Step — Verify sign-in with the backend and open Home

The learner reports that sign-in now navigates to Home. The agent inspected the form callback, Firebase verification route and local app-to-backend call; the runtime and test results were not independently checked.

```text
Email form
   ↓
Firebase signs in the user
   ↓
App gets a Firebase ID token
   ↓
Backend verifies the token
   ↓
App navigates to Home
```

The code path is `SignInForm → useEmailSignIn → authService → Firebase → sessionService → GET /api/v1/session → firebaseIdentity → onSignedIn → WelcomeScreen → AppNavigator → MainTabs`. `onSignedIn` is a callback passed down to the form; after both checks succeed, calling it triggers the navigator's `replace`. The callback does not itself verify credentials.

In [`firebaseIdentity.ts`](../backend/src/services/firebaseIdentity.ts), `getApps().find(app => app.name === 'moneylens')` finds an already initialized Firebase Admin app so it can be reused; if absent, the next line initializes it. [`session.ts`](../backend/src/routes/session.ts) accepts a bearer token, asks the verifier to check it, then returns success or an error; the route is limited to development.

In the Android release Gradle block, `manifestPlaceholders = [usesCleartextTraffic: "false"]` fills the manifest setting to disallow cleartext HTTP for release builds, helping protect data in transit. The local debug flow uses HTTP via `adb reverse`; HTTPS is required for deployed environments.

**Check:** Run backend `npm test`, mobile `npx tsc --noEmit` and `npm test -- --runInBand --watchman=false`, then sign in on the emulator with the backend running and port 3000 reversed. No tests were independently rerun for this step. **Limits:** This is a development identity check; email verification, revoked-token checks, protected financial endpoints, ownership and production session handling remain unfinished. Do not log tokens or enter real financial data.

## Step — Require verified email for password sign-in

The app signs in to Firebase, checks `emailVerified`, sends a verification email if needed and shows a message through [`useEmailSignIn.ts`](../MoneyLensMobile/src/screens/welcome/useEmailSignIn.ts). For verified users, [`sessionService.ts`](../MoneyLensMobile/src/services/sessionService.ts) refreshes the ID token and sends it to the backend. The backend verifies the token and [`identityPolicy.ts`](../backend/src/services/identityPolicy.ts) requires a verified-email claim for password sign-in.

**Flow:** `Firebase sign-in → email verified? → refreshed token → backend token and email checks → Home`. The learner added the files. The agent inspected them and independently passed both TypeScript checks, two hook tests and the backend policy test. The learner later clarified that their dummy address cannot receive email, so the real email-link flow remains unconfirmed. The second hook test now clears mock history before asserting sign-out, so an earlier test cannot make it pass by accident. Revoked-token checks and protected financial data access remain pending.

## Step — Temporarily allow a dummy development email

At the learner’s request, the agent adjusted [`sessionService.ts`](../MoneyLensMobile/src/services/sessionService.ts) so development builds skip the email-link check. The backend still verifies Firebase ID tokens; [`identityPolicy.ts`](../backend/src/services/identityPolicy.ts) allows an unverified test user only when `APP_ENV=development` and `ALLOW_UNVERIFIED_TEST_USERS=true`. The flag was set in ignored `backend/.env.development`. This was a one-time exception to the hands-on workflow.

**Check:** Both TypeScript checks passed. Focused mobile hook/profile tests and backend policy tests passed, including cases showing that staging and production cannot enable the bypass. The real emulator sign-in/sign-out has not been independently checked. Restart the backend after changing its environment file.

**Before staging, production or financial-data access:** remove the bypass and local flag, restore email verification, and test the real verification flow. The current mobile session service is development-only and no protected financial-data API exists.

## Step — Sign out from Profile

[`ProfileScreen.tsx`](../MoneyLensMobile/src/screens/profile/ProfileScreen.tsx) calls `signOutCurrentUser`, then passes control through `onSignedOut`: `ProfileScreen → MainTabs → AppNavigator → Welcome`. The learner reports the emulator sign-out works; source was inspected and the focused Profile test passed earlier. This signs out locally; backend token revocation and protected financial data are not yet implemented.

## Step — Restore a session when the app opens

[`useInitialSession.ts`](../MoneyLensMobile/src/navigation/useInitialSession.ts) waits for Firebase’s initial authentication state. When a user exists, it calls `verifyBackendSession` before selecting Home; no user or a failed check selects Welcome. `latestCheck` and cleanup help ignore stale asynchronous results. [`AppNavigator.tsx`](../MoneyLensMobile/src/navigation/AppNavigator.tsx) shows a loading indicator before choosing its initial route. Existing app tests mock the hook to start at Welcome.

**Flow:** `App starts → Firebase state → backend verifies saved session → Home or Welcome`. The learner reports completion; source was inspected, but emulator and test results were not independently verified. Revocation checking and financial-data authorization remain pending.

## Step — Test session restoration

[`useInitialSession.test.tsx`](../MoneyLensMobile/src/__tests__/useInitialSession.test.tsx) tests signed-out startup, verified startup, backend failure and a stale response after sign-out using mocks. The agent independently ran the four tests successfully.

## Step — Create an email account and request a password reset

[`emailAccountService.ts`](../MoneyLensMobile/src/services/emailAccountService.ts) calls Firebase to register a user or request a reset email. [`useEmailAccount.ts`](../MoneyLensMobile/src/screens/welcome/useEmailAccount.ts) manages loading, feedback and the backend session check; [`SignInForm.tsx`](../MoneyLensMobile/src/screens/welcome/SignInForm.tsx) connects the actions. The backend session route returns the Firebase UID from the verified token.

**Flow:** `Email form → account hook → Firebase → backend verifies token → Home`. Password recovery uses Firebase email and requires an accessible inbox. The learner reports the flow works; source and mobile/backend TypeScript were checked and six existing mobile tests passed. The backend route test could not bind a port inside the agent sandbox; run `npm test` locally. Real email recovery remains unconfirmed. The development email-verification bypass remains active.

## Step — Connect a development profile to MongoDB

[`requireIdentity.ts`](../backend/src/middleware/requireIdentity.ts) verifies the Firebase token and makes its UID available to the route. [`profile.ts`](../backend/src/routes/profile.ts) uses that UID to call [`userProfile.ts`](../backend/src/services/userProfile.ts), which finds or creates a profile. [`profileService.ts`](../MoneyLensMobile/src/services/profileService.ts) calls the route when Profile opens.

**Flow:** `Profile → ID token → backend verifies UID → find/create MongoDB user → Profile`. The learner reports seeing users in Compass; source was inspected, but database contents and runtime were not independently checked. This route is development-only; production identity controls and real email verification are not complete.

## Session feedback and guest access

[AppNavigator](../MoneyLensMobile/src/navigation/AppNavigator.tsx) marks Skip setup as guest mode. Profile skips its request even if Firebase still has a saved user. Resetting a password or changing modes clears earlier sign-in errors.

[Identity middleware](../backend/src/middleware/requireIdentity.ts) returns HTTP 403 with `EMAIL_VERIFICATION_REQUIRED` when the email policy rejects a verified token. [Session verification](../MoneyLensMobile/src/services/sessionService.ts) sends a link only during interactive registration or login. Startup checks never send email. The development bypass still applies when enabled.

Run `npm test -- --runInBand --watchman=false` from MoneyLensMobile and `npm test` from backend. The tests mock email delivery.

## Step — Add the development asset list

The learner added a development-only authenticated asset route and a Wealth screen. The backend resolves the verified Firebase identity to a MongoDB profile, then queries assets belonging to that profile. The current mobile service uses `fetch` and the screen uses local state; migration to the learner’s chosen Axios and Redux approach is pending.

**Check:** Agent inspected the files and ran `npx tsc --noEmit`; TypeScript reports that `ListFooterComponent` cannot receive `null`. The learner replaced the no-footer value with `undefined`; the agent reran TypeScript successfully. Runtime behavior and backend tests have not been independently verified.

## Step — Set up Redux and Axios

The learner installed Redux Toolkit, React Redux and Axios. [`wealthSlice.ts`](../MoneyLensMobile/src/features/wealth/wealthSlice.ts) defines initial shared wealth state; [`store.ts`](../MoneyLensMobile/src/store/store.ts) creates the store; [`hooks.ts`](../MoneyLensMobile/src/store/hooks.ts) provides typed hooks; [`App.tsx`](../MoneyLensMobile/App.tsx) supplies the store with `Provider`. [`client.ts`](../MoneyLensMobile/src/api/client.ts) creates a development-only Axios client.

**Planned flow:** `screen → Redux async action → endpoint API → Axios → backend → Redux → screen`. The learner reports completion; the agent inspected the files and TypeScript passed. The Wealth screen still uses local state and fetch; migration, per-user clearing and stale-request protection remain pending.

## Step — Connect Wealth to Axios and Redux

The learner added a feature API file, `fetchWealth` async action, Redux state and Wealth selectors. The API gets a Firebase token and calls Axios; the slice records loading, results and errors and ignores an older response after clearing. A listener clears Wealth when the Firebase user changes. The guest screen avoids requesting assets.

**Flow:** `WealthScreen → fetchWealth → getAssets → Axios → backend → Redux → WealthScreen`. Inspection found the sign-out callback was put in `MainTabs`, where its names are out of scope; navigation and dispatch belong in `AppNavigator`, which passes `onSignedOut` to `MainTabs`. Default Jest also needs to transform ESM Redux dependencies. The learner corrected callback delegation and configured Jest to transform Redux dependencies. The agent reran TypeScript and all 11 suites/44 tests successfully. Runtime behavior was not independently verified.

## Step — Connect Profile and session to Axios

[`getProfile.ts`](../MoneyLensMobile/src/features/profile/api/getProfile.ts) sends the authenticated Profile request with Axios. [`profileSlice.ts`](../MoneyLensMobile/src/features/profile/profileSlice.ts) stores its result, loading status and request ID; [`ProfileScreen.tsx`](../MoneyLensMobile/src/screens/profile/ProfileScreen.tsx) reads Redux state. [`getSession.ts`](../MoneyLensMobile/src/features/auth/api/getSession.ts) sends the session check with Axios and preserves the 403 email-verification response. Tokens remain outside Redux.

**Flow:** `Profile → Redux async action → Profile API → Axios → backend → Redux → Profile`. [`useClearUserDataOnAuthChange.ts`](../MoneyLensMobile/src/store/useClearUserDataOnAuthChange.ts) clears profile and wealth state when Firebase reports a different user. The learner completed the migration and removed an obsolete fetch `response.ok` check; the agent independently passed TypeScript and all 12 suites/45 tests. Emulator behavior was not independently checked.

## Session changes and the asset list

[AppNavigator](../MoneyLensMobile/src/navigation/AppNavigator.tsx) ties authenticated screens to a Firebase UID. Sign-out or a different UID removes the private stack. Both Redux slices handle [clearUserData](../MoneyLensMobile/src/store/clearUserData.ts), resetting pending request IDs so late responses are ignored. The feature API files replace the old fetch services.

Run `npm test -- --runInBand --watchman=false` in MoneyLensMobile to check sign-out and switching accounts with Add Asset open. The [asset schema](../backend/src/models/asset.ts) declares an index on owner, creation time and ID matching the list query. Confirm the index in development MongoDB separately.

## Step — Test user-specific state and Axios endpoints

[`clearUserData.test.tsx`](../MoneyLensMobile/src/__tests__/clearUserData.test.tsx) checks that one Redux action clears Profile and Wealth and that older responses cannot restore them. [`accountApi.test.ts`](../MoneyLensMobile/src/__tests__/accountApi.test.ts) uses mocks to check the endpoint paths, guest behavior and a changed account during a request. The agent independently passed TypeScript and all 14 mobile suites/52 tests. Emulator account switching was not independently observed.

## Lesson template

Copy this template for each completed step:

### Step N — Short title

- **Goal:** What we are building or learning.
- **Why:** Why the app needs it, in plain language.
- **Prerequisites:** What must already work; include relevant tool versions.
- **Files and commands:** Exact paths and commands the learner used. Describe whether a file was created or changed. For code, include the essential snippet or link to the actual project file and identify the relevant section.
- **How to check:** The command or action and the expected result.
- **Result:** What actually happened and how it was verified. Label a user's report if it has not been independently checked.
- **If something goes wrong:** A short, useful troubleshooting note, based on an actual problem or a likely prerequisite.
- **Next:** The next small step.

## Key terms

- **Frontend:** The screens and controls a person uses on the phone.
- **Backend:** The program that receives requests, checks them and applies the app's rules.
- **Database:** The place where saved records live.
- **API:** The agreed way the frontend and backend communicate.
- **Redux store:** Shared app memory for information that multiple screens need.
- **RTK Query:** A Redux Toolkit tool for requesting and refreshing backend data.
- **MongoDB collection:** A group of related saved records, such as assets or goals.

### Keep system icons and asset inputs visible

On light screens, set the dark status bar in [App.tsx](../MoneyLensMobile/App.tsx) so it survives leaving Welcome. [AddAssetScreen](../MoneyLensMobile/src/screens/assets/AddAssetScreen.tsx) accounts for the navigation header when resizing the form. Android can keep focus after Back hides the keyboard, so the resized scroll view checks the date input through [LabeledInput](../MoneyLensMobile/src/components/LabeledInput.tsx) and reveals the end of the form.

With Metro running on Android, open Home and check the clock. Tap Add asset, enter a Value date, dismiss the keyboard with Back and tap the same date again. Verify the entire date remains visible. If it clips, check the scroll view height and header offset.
