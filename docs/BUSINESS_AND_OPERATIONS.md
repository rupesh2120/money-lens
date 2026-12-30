# Business and operations reference

These are planning hypotheses, not approved prices or forecasts. See [PRD](PRD.md) for product requirements.

## 16. Plans

| Capability | Free | Plus hypothesis, later | Pro |
|---|---|---|---|
| Snapshot, manual assets, expenses, debts, basic calculators/import/reminders, insurance, export | Yes | Yes | Yes |
| Active goals | 3 | Unlimited | Unlimited |
| Advanced retirement/FIRE, Time Machine, leak/lifestyle analysis, advanced tax/loan/rent simulations, historical analytics, alerts and reports | No | Yes | Yes |
| Family up to five, advanced portfolio/RSU/risk, Digital Twin, scenarios, blind spots and family protection | No | No | Yes |
| Approved email/financial sync | No | No | Capped, contingent on commercial approval |
| AI questions | Up to 3/month when launched | Same as Free unless revised | Up to 30/month when launched |
| AI summary/document analysis | No | No | Limited by separately configured cost quota |

Prices are hypotheses: Free ₹0; Plus ₹49/month or ₹499/year, later; Pro ₹99/month or ₹999/year. Phase 2 initially offers Free and Pro, with Plus features in Pro. AI and connections may arrive later than billing; do not advertise unavailable features. Retain read/export access to user data after downgrade; over-limit existing goals are read-only until within limit, not deleted. One-off illustrative prices: health, retirement or home report ₹49; annual tax, family or portfolio report ₹99; extra AI credits or document analysis ₹29, with quantity/expiry/cost to validate. Never sell an already included report again.

## 24. Monetization and billing

See the plans above for tiers. Native store subscriptions, server-side verification and signed event processing maintain an entitlement ledger with idempotent notifications and periodic reconciliation. Display full renewal price, trial terms if any, taxes where applicable, renewal date and cancellation path before purchase. Support restore, upgrades, downgrades, expiration, refunds, billing grace and offline entitlement expiry; server is authoritative. Validate store policy and appropriate regional billing before launch. Do not charge again for included exports. Budgets and quotas are remotely configurable and do not hide users' data.

## 25. Operating economics

**Illustrative monthly planning model, INR, not vendor quotes:** fixed shared infrastructure/security/support baseline ₹25,000; variable core hosting/database/storage/monitoring ₹2 per MAU; support ₹1 per MAU; auth/OTP average ₹0.50 per MAU. Thus cost = ₹25,000 + ₹3.50 × MAU. This includes modest usage and assumes email-first auth, few uploads and no paid financial data connections. It excludes salaries, taxes, acquisition, legal setup, app-review/security assessment, paid APIs, AI, app-store fees and exceptional incidents. Those exclusions can dominate; this is a floor, not a complete P&L. Add actual OTP events × vendor price, AI tokens × model prices, connected users × provider fees, document GB-months, incident support and annual compliance/12 after quotes. Establish spend caps and measure before scaling.

| MAU | Core hosting + database + storage + monitoring (₹) | Auth/OTP (₹) | Support (₹) | Fixed shared baseline (₹) | Illustrative total (₹/month) |
|---:|---:|---:|---:|---:|---:|
| 1,000 | 2,000 | 500 | 1,000 | 25,000 | 28,500 |
| 10,000 | 20,000 | 5,000 | 10,000 | 25,000 | 60,000 |
| 50,000 | 100,000 | 25,000 | 50,000 | 25,000 | 200,000 |
| 100,000 | 200,000 | 50,000 | 100,000 | 25,000 | 375,000 |

Revenue sensitivity below assumes every paying MAU buys monthly Pro at ₹99; ignores tax, refunds, yearly discounts, mixed tiers, non-MAU subscribers and payment failures. Net applies a **hypothetical 15% store fee to the entire listed price** solely for comparison, not a tax-compliant settlement model. Google lists 15% for auto-renewing subscriptions in remaining markets under its [fee schedule](https://support.google.com/paymentscenter/answer/112622); Apple 15% requires qualifying terms, e.g. [Small Business Program](https://developer.apple.com/app-store/subscriptions/). Actual basis, taxes and eligibility vary. At ₹49, multiply all revenue figures by 49/99.

| MAU | 2% gross / after fee ₹ | 5% gross / after fee ₹ | 10% gross / after fee ₹ |
|---:|---:|---:|---:|
| 1,000 | 1,980 / 1,683 | 4,950 / 4,208 | 9,900 / 8,415 |
| 10,000 | 19,800 / 16,830 | 49,500 / 42,075 | 99,000 / 84,150 |
| 50,000 | 99,000 / 84,150 | 247,500 / 210,375 | 495,000 / 420,750 |
| 100,000 | 198,000 / 168,300 | 495,000 / 420,750 | 990,000 / 841,500 |

At 10,000 MAU the illustrative ₹60,000 floor exceeds 5% Pro net and is below 10% net before excluded costs; break-even conversion is 60,000/(10,000×99×0.85) ≈ 7.13%. At ₹49 it is ≈14.41%. Annual effective monthly prices ₹41.58 and ₹83.25 reduce yield further. At 50,000 MAU and 5% conversion Pro barely exceeds the floor; integrations, AI, compliance and staff could reverse that. Neither tier's sustainability is established. Quote vendors, measure cohort usage and gross margin, and limit sync/AI before committing to the prices.

## 28. Success measures

Measure cohorts with privacy-safe events; initial targets are hypotheses to validate within 90 days of release, not commitments.

| Metric | Definition and initial target |
|---|---|
| Registration / onboarding | Verified registrations; ≥60% complete first snapshot (at least one asset or debt) within 7 days |
| MAU / retention | Unique authenticated active users/month; ≥25% of new cohort active in month 2 |
| Tracking adoption | ≥50% of activated cohort has ≥2 financial records by day 30 |
| Goals / feature use | ≥25% of activated users create a goal by day 30; weekly scenario use measured after launch |
| Connections | Consented successful connection / eligible activated users; report coverage separately once launched |
| Paid / cancellation | Paying subscribers / eligible active users; test 2%, 5%, 10%; monthly paid churn = cancellations or expirations / starting subscribers, distinguish voluntary and involuntary |
| ARPPU and cost | Net recognized subscription revenue / average paying users; AI and API actual cost per active and per paying user, with p95 usage and caps |
| Sync | Successful eligible attempts / attempts excluding user-revoked consent; report stale records and failures by provider |
| Reliability / satisfaction | API availability and p95 load targets in the technical reference; crash-free sessions ≥99.5%; support CSAT and user-reported calculation defects per 1,000 active users |

## 29. Risks and mitigations

Incorrect or incomplete calculations → source/date/gaps, independent tests, staged release and correction process. Data breach → least privilege, encryption, threat modeling, audits, deletion and incident drills. Regulatory drift → named legal owner and pre-release gate. Provider rejection/cost → manual fallback and contracts before commitment. Low conversion → validate value and economics before scale. AI hallucination/leak → opt-in, minimal data, read-only verified outputs, quotas and human review of high-risk flows. Family privacy → scoped, revocable grants and no implicit emergency access. Long-term forecasting uncertainty → ranges/scenarios and no guarantees. Tax complexity → approved annual rule packs and unsupported states. Import inconsistencies → review before commit and provenance.

## 30. Assumptions and open decisions

Confirm product owner, name, distribution entity, team, schedule, target Android/iOS versions, jurisdictions and languages. Validate actual users' data sources and favored first asset types, MVP parser format, health score thresholds, salary/expense definitions, data retention and backup expiry. Obtain legal guidance on financial insights and children/family consent, and quotes for identity, OTP, market data, AA, bureaus, support and AI. Decide Pro/Plus positioning and actual store pricing only after experiments. Set tax pack ownership and independent verification, data correction SLAs, deletion timelines, financial-data license rights, notification delivery expectations, operational staffing and disaster recovery objectives. Maintain a decision log and test key assumptions with users before implementation.
