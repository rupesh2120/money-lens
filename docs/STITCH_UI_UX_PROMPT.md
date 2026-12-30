# Stitch prompt — Money Lens mobile app

Copy the prompt below into Stitch. Start with the first group of screens; use the follow-up prompt if you want more detail afterward.

---

Design a modern, trustworthy **Android mobile app** called **Money Lens** for personal finance in India. The app helps people track their assets and debts, understand their spending, and plan financial goals. It should feel calm, premium, friendly and easy to understand—even for someone with no financial background.

## Design direction

- Prioritize clarity and breathing room. Show one main task and only the most useful information on each screen. Use progressive disclosure: let people tap to see details rather than putting everything on the dashboard.
- Use a light, warm off-white background (`#F7F8FA`), white surfaces, deep slate text (`#172435`), muted secondary text (`#5D6B7A`), and a restrained blue accent (`#315DCE`). Use soft green for positive changes and a muted red for negative changes, always paired with text or icons. These colors are a starting point; adjust them for accessible contrast.
- Use a clean modern font such as Inter or a similar readable sans-serif. Use clear headings, comfortable text sizes, generous spacing, subtle borders and modest corner rounding. Keep shadows very soft.
- Avoid neon green, black terminal aesthetics, cryptocurrency-exchange styling, flashy gradients, dense charts, tiny text and excessive animation. The result should feel like a trustworthy financial companion.
- Use realistic Android phone proportions, native-feeling controls, large tap targets, accessible contrast and simple line icons. Design primarily for light mode; show one thoughtful dark-mode example if possible.
- Format example amounts in Indian rupees, such as ₹12,45,000. Use fictional data. Label manually entered amounts and dates; do not imply live bank access or guaranteed returns.
- Do not display a score or value when information is missing. Explain what is missing and provide one clear next step.

## Navigation

Use exactly five bottom tabs: **Home, Wealth, Money, Planning, Profile**. The calendar can be opened from Home. Do not dedicate a tab to AI. Keep the selected tab clear and consistent across screens.

## Design these first-release screens

1. **Welcome and sign-in:** A simple introduction, email/mobile sign-in options and Google/Apple sign-in where applicable. Keep onboarding short, and allow optional questions to be skipped. Do not ask for PAN.
2. **Home — populated:** Show a net-worth summary with assets and liabilities, a hide/show balance control, one compact monthly cash-flow summary, and one upcoming event or useful insight. Use short labels and a clear way to add a record. Place extra details behind a tap.
3. **Home — empty state:** Explain how to start with one manually added asset or debt. Use a welcoming message and one clear primary action; do not show fake zero balances.
4. **Wealth:** Show a simple list of a few assets, their current values and a small source/update label. Give equal prominence to “Connect investments” and “Add manually”, with an unobtrusive CSV import entry. For the initial manual-only release, mark connection as planned or unavailable; never show a nonfunctional action as available. Avoid overwhelming allocation charts.
5. **Add asset:** Show a short form with asset type, name, invested amount and current value. Reveal only fields relevant to the chosen type. Include save and cancel actions and a clear manual-value label.
6. **Money:** Present a simple monthly overview of income and expenses, a quick “Add entry” action, and a concise way to reach budgets and loans. Do not put every transaction on the first screen.
7. **Planning:** Show up to three goals in the free experience, a clear “Create goal” action and a simple entry point to the basic retirement calculator. Use friendly language and compact progress indicators.
8. **Create or view goal:** Show target amount, target date, current savings and the estimated monthly contribution. Keep assumptions accessible without crowding the screen. Clearly label estimates.
9. **Profile:** Show account, privacy mode, notification preferences, data export and account deletion. Organize them as a simple list with clear labels.

## Interaction and accessibility

- Use a consistent hierarchy, card style, buttons, spacing and icons across screens. Make the main action easy to find.
- Use plain language like “Money you own” and “Money you owe” where it helps; explain terms such as net worth and EMI with optional help text.
- Design meaningful empty, loading and error states. For imports, show a separate review step for rows, errors and possible duplicates before confirmation.
- Privacy mode should hide amounts consistently. Avoid displaying sensitive values in notification previews.
- Support screen readers, scalable text, touch-friendly controls and information that does not rely on color alone.
- Design connected-investment screens as a clearly labeled future concept, subject to provider approval; do not portray connections as already available. Do not add trading, payments, AI chat, family sharing, tax filing or subscription paywalls to the first-release screens.

Create a cohesive set of high-fidelity mobile screens and a small design system with colors, typography, buttons, form fields and cards. Make the screens look like parts of the same real app. Prioritize usability and visual calm over showing every feature.

---

## Optional follow-up prompt

Using the same Money Lens design system, create these supporting screens: asset detail with a manual value and last-updated date; a loan detail with outstanding balance, EMI and an expandable repayment schedule; a simple financial calendar; a CSV import review with one invalid row and one possible duplicate; a basic retirement estimate with editable assumptions; and a financial health explanation that clearly shows missing information. Keep each screen focused on one primary task and retain the same five-tab navigation where appropriate. Do not imply that future features are already available.

## Follow-up prompt: connect investments

Update Wealth using the existing calm Money Lens style. Make **Connect investments** and **Add manually** equally easy to find. Also design a separate **future concept** flow: choose a supported provider; review the data requested, purpose, duration and revoke option; enter PAN only if the selected provider needs it; complete the provider's own verification and consent (which may include OTP); review discovered holdings, coverage and possible duplicates; confirm selected holdings; then see source, last sync and connection status. Include an empty/partial-result state, failed or expired consent, and disconnect/revoke controls. Show manual entry as an alternative throughout. Do not claim PAN alone can retrieve all investments, promise universal coverage, or imply any provider is already integrated. Keep each screen focused and uncluttered.
