---
type: industry-pattern
title: "Insurance"
description: "Products and policies, underwriting, written and earned premium, claims, reserves, settlement, recovery, reinsurance."
---

# Insurance

Everything needed to elicit the requirements of this kind of business is on this page: its capabilities, and for each one its entities, lifecycles, rules, use cases, and the questions to ask with their defaults. The linked canonical concepts give attribute-level detail when a concept needs it; nothing here requires opening them.

## When to use

The business is an insurer or an intermediary. It defines insurance products, evaluates risk, issues and maintains policies, collects premium, receives and investigates claims, determines coverage and liability, establishes reserves, settles losses, recovers amounts, and meets regulatory and financial obligations.

The pattern is written from property and casualty practice. Life, health and specialty lines reuse the same policy, premium and claim concepts with their own coverage definitions.

It specializes the [cross-industry](cross-industry.md) Party, Role, Product, Offering, Agreement, Classification, Event, Status, Charge, Invoice, Payment, Work Effort, and Outcome concepts.

## How the business works

**Need/Risk → Product/Quote → Application → Underwriting → Policy/Coverage → Premium → Loss → Claim → Exposure → Coverage decision → Reserve → Settlement/Payment → Recovery**

An Insurer defines Insurance Products and Offerings. An Applicant supplies risk information through an Application and may receive one or more Quotes. Underwriting evaluates the risk and makes an explainable decision. An accepted Quote Option is bound into a Policy containing Coverages, limits, deductibles, insured Parties, and insured Objects, written for a Policy Period (term). Every later change is a dated Policy Transaction that produces premium transactions. Premium is written when a transaction is issued and earned day by day over the term.

A Loss Event may produce one or more Claims. Each Claim is split into Claim Exposures, one per claimant and coverage. Each exposure gets its own coverage decision, reserves by cost category, settlement and payments. Payments draw the reserves down. Salvage and subrogation bring money back without changing what was owed.

## Levels

Choose one level for the application. Each capability and entity below is marked with the level it enters at; a higher level includes the lower ones. A relationship, lifecycle, rule, or event that names an entity applies from the level at which that entity enters.

| Level | Use for | In short |
|---|---|---|
| **Simple** | A focused prototype or one line of business | Customers, products, quotes, policies with their periods, coverages and insured objects, premium, and claims with exposures, reserves and claim payments. |
| **Standard** | The default: an operational insurance application | Adds the insurer, producer and applicant roles, applications and underwriting, policy parties, coverage terms, exclusions, policy transactions and endorsements, billing accounts and premium transactions, loss events, claim parties, assignments, assessments, evidence and notes, reserve transactions, authority limits, settlements, and recoveries. |
| **Enterprise** | Multiple legal entities, products, jurisdictions, distribution channels, complex claims, reinsurance, or regulated financial reporting | Adds product versions, policy forms, rating plans and factors, commission, salvage, subrogation, and reinsurance. Applications at this scale usually also add concepts under [Concepts applications typically add](#concepts-applications-typically-add). |

In Simple, Premium and Reserve are amounts changed directly, with the reason recorded. From Standard, they change only through Premium Transactions and Reserve Transactions.

## Roles

| Role | What they do |
|---|---|
| Insurer | Party accepting insurance risk and issuing the Policy (the writing company). |
| Applicant | Party seeking insurance and supplying underwriting information. |
| Policyholder | Party that owns or controls the Policy (the first named insured). |
| Named Insured | Party explicitly granted insured status by the Policy. |
| Additional Insured | Party receiving defined protection without being the primary Policyholder. |
| Additional Interest | Mortgagee, loss payee or lienholder with a financial interest in an Insured Object; named on payments and notified of cancellation. |
| Beneficiary | Party entitled to receive a benefit under defined conditions. |
| Producer | Agent, broker, or other intermediary distributing or servicing insurance; licensed and appointed. |
| Underwriter | Evaluates risk and decides whether and on what terms to insure it, within an [Authority Limit](../model/subjects/coverage/loss-event/authority-limit.md). |
| Policy Service Representative | Processes policy changes, cancellations and reinstatements within delegated authority. |
| First Notice of Loss Representative | Records a reported loss and its first facts. |
| Claimant | Party seeking compensation or another benefit. |
| Claim Adjuster | Investigates, evaluates, reserves and settles claim exposures within an Authority Limit. |
| Claims Supervisor | Approves reserve changes, payments and settlements above an adjuster's authority. |
| Recovery Specialist | Pursues salvage and subrogation. |
| Service Provider | Repairer, medical provider, appraiser, independent adjuster, investigator, defense counsel, or other claim participant. |
| Reinsurer | Party accepting a portion of an Insurer's risk. |

Party identity is independent of role. One Party may perform several roles, and roles may change over time or by Policy and Claim.

## Capabilities

| Capability | Level | What the business does | Main entities |
|---|---|---|---|
| [Customers and Parties](#customers-and-parties) | Simple | Keeps the customers, the writing companies, and the producers it deals with | Customer, Producer |
| [Products and Rating](#products-and-rating) | Simple | Defines the insurance products, their coverages, forms, and rates | Insurance Product |
| [Quoting](#quoting) | Simple | Prices a proposal and offers alternative packages | Quote |
| [Policy Issuance and Servicing](#policy-issuance-and-servicing) | Simple | Binds, issues, changes, renews, cancels, and reinstates policies | Policy, Policy Transaction |
| [Premium](#premium) | Simple | Writes and earns premium per coverage and term | Premium |
| [Claim Intake](#claim-intake) | Simple | Records a reported loss, opens the claim, sets up its exposures, and assigns it | Claim, Claim Exposure |
| [Reserves, Settlement and Payment](#reserves-settlement-and-payment) | Simple | Reserves the expected cost, agrees a settlement, and pays within authority | Reserve, Claim Payment |
| [Application and Underwriting](#application-and-underwriting) | Standard | Takes the application, evaluates the risk, and decides whether and on what terms to insure it | Insurance Application, Underwriting Case |
| [Billing and Commission](#billing-and-commission) | Standard | Bills premium, receives payments, and pays producers their commission | Billing Account |
| [Claim Investigation and Coverage Decisions](#claim-investigation-and-coverage-decisions) | Standard | Gathers evidence, assesses each exposure, and accepts, reserves rights on, or denies coverage | Claim Assessment |
| [Recovery](#recovery) | Standard | Brings money back on paid exposures through salvage and subrogation | Recovery |
| [Reinsurance](#reinsurance) | Enterprise | Cedes premium and losses to reinsurers and bills them for recoveries | Reinsurance Contract |

Business functions each capability answers to, from the [function list](../business-functions/functions.md), are named under it. The main entities are a judgement of what a user starts from in that capability.

### Customers and Parties

Keeps the parties the business deals with across policies and claims: the customer, the writing company that carries the risk, the producer of record, and the applicant.

Business functions: Manage Prospects; Manage Party Relationships.

| Entity | Level | What it is | Canonical concept |
|---|---|---|---|
| Customer | Simple | The policyholder or prospect the Insurer or agency keeps a relationship with across policies and lines; household and account views (all policies of one customer) are built on it, not on the Policy. | [Customer](../model/subjects/party/party/customer.md) |
| Insurer | Standard | The legal entity (writing company) that carries the risk and issues the Policy. Groups usually hold several writing companies, and the writing company decides the licenses, filed rates and forms, and statutory reporting that apply. | [Party Role](../model/subjects/party/party/party-role.md) |
| Producer | Standard | The agent, broker or agency of record on a Policy. The producer must be licensed for the line in the policy's jurisdiction and appointed by the writing company, and earns commission on the premium transactions of its policies. | [Party Role](../model/subjects/party/party/party-role.md) |
| Applicant | Standard | The party seeking insurance and answering the application; it becomes the first named insured when the policy is bound, and its answers are the representations on which the policy can later be rescinded if they were materially false. | [Party Role](../model/subjects/party/party/party-role.md) |

Questions:

1. Is the organization an Insurer, managing general agent, broker, third-party administrator, reinsurer, or a combination? **Default:** an Insurer with independent agents — a broker or agency needs the policy as reported by carriers rather than as the system of record, and a third-party administrator handles claims under someone else's authority limits.
2. Which jurisdictions, legal entities, currencies, languages, and regulatory regimes apply? **Default:** several writing companies and several states or provinces, one currency — jurisdiction drives filed rates and forms, notice periods, claim deadlines and statutory reporting, so it is an attribute of every policy and claim from the start.
3. What Party roles exist on a Policy and a Claim, and may one Party perform several roles? **Default:** one Party record per person or organization, with roles per policy and claim (named insured, driver, claimant, attorney, vendor) — one party is often insured on one claim and claimant on another.

### Products and Rating

Defines what the Insurer sells: the line-of-business products, their filed versions, the coverages they can include, the forms, and the rates. It also decides through which channels each is offered.

Business functions: Design and Develop Offerings; Manage Pricing and Terms; Manage Compliance.

| Entity | Level | What it is | Canonical concept |
|---|---|---|---|
| Insurance Product | Simple | The line-of-business product (personal auto, homeowners, commercial package, term life) that the Insurer files and manages; it groups the coverage definitions, forms and rating plans that are approved together. | [Insurance Product](../model/subjects/coverage/insurance-product/insurance-product.md) |
| Coverage Definition | Simple | The catalogue of coverages a product can include, with the allowed limits, deductibles and compulsory minimums; quoting and underwriting rules check every policy coverage against it, and statutory reporting takes its annual statement line from it. | [Coverage Definition](../model/subjects/coverage/insurance-product/coverage-definition.md) |
| Product Version | Enterprise | Each filed revision of the product per jurisdiction, with separate new-business and renewal effective dates; a Policy term stays on the version it was written under even after a newer version is approved. | [Product Version](../model/subjects/product/product/product-version.md) |
| Insurance Offering | Enterprise | How a product version is made available through a channel, program or affinity group (a direct online offering, an agency program); it decides who may quote and bind it, not what it covers. | [Offering](../model/subjects/product/offering/offering.md) |
| Policy Form | Enterprise | Coverage forms and endorsement forms identified by number and edition date; the claim handler reads the exact edition attached to the policy on the loss date, so editions and their state approvals are kept. | [Policy Form](../model/subjects/coverage/insurance-product/policy-form.md) |
| Rating Plan | Enterprise | The filed rates and rating algorithm of a jurisdiction; it is versioned by new-business and renewal effective dates, and midterm changes rate on the term's version. | [Rating Plan](../model/subjects/coverage/insurance-product/rating-plan.md) |
| Rating Factor | Enterprise | The inputs the rating plan uses (territory, vehicle symbol, construction class, driver age, claims history); the values used on each quote and transaction are kept so the premium can be explained. | [Rating Factor](../model/subjects/coverage/insurance-product/rating-factor.md) |

Relationships: an Insurer defines Insurance Products (1:M). An Insurance Product has Product Versions (1:M), each containing Coverage Definitions (1:M). An Insurance Offering makes available one Product Version (M:1).

Rules:

- Forms and rates are used only where approved (or filed, where the jurisdiction allows file-and-use) and effective on the term effective date. A form edition or rate version in use on a policy is never changed; a revision is a new version. Midterm changes are rated with the version of the term. Detail: [Policy Form](../model/subjects/coverage/insurance-product/policy-form.md), [Rating Plan](../model/subjects/coverage/insurance-product/rating-plan.md).

Candidate use cases: Configure Product Version.

Questions:

1. Which insurance lines are in scope: property, casualty, auto, liability, health, life, disability, travel, specialty, or another line? **Default:** one family of lines (personal or commercial property and casualty) — the policy, premium and claim concepts hold across lines, but coverage definitions, rating and claim exposures differ enough that each added line is a scoping decision.
2. Are Product, Product Version, Offering, Policy Form, Coverage Definition, and Rating Plan independently governed? **Default:** yes, each versioned with its own filing and effective dates per jurisdiction — rates are revised far more often than forms.
3. Are coverages written on an occurrence or a claims-made basis? **Default:** occurrence for property, auto and general liability; claims-made with a retroactive date and extended reporting period for professional and management liability.

### Quoting

Prices a proposal for an applicant or producer, with alternative packages to choose from. The accepted option is what gets bound.

Business functions: Receive and Evaluate Requests; Manage Pricing and Terms.

| Entity | Level | What it is | Canonical concept |
|---|---|---|---|
| Quote | Simple | The priced proposal given to an applicant or producer for an effective date; it is valid for a limited period and is the record compared when the applicant asks why premium changed. | [Quote](../model/subjects/request/quote/quote.md) |
| Quote Option | Standard | Alternative packages within one quote (good, better, best; different deductibles); exactly one is bound, and that option's coverages become the policy's coverages. | [Quote Option](../model/subjects/coverage/underwriting-case/quote-option.md) |

Relationships: a Quote contains Quote Options (1:M). A Quote Option proposes Coverages (1:M) and is bound as at most one Policy (1:0..1).

Lifecycles:

- Quote: Draft → Rated → Offered → Accepted; Referred, Declined, Expired, Withdrawn, Superseded.

Events: Quote Requested, Rated, Offered, Accepted, Declined, or Expired.

Candidate use cases: Generate Quote.

Questions:

1. How are quotes generated, compared, referred, accepted, and expired? **Default:** rated on request, valid 30 days, referred when a rule or authority limit is exceeded, re-rated if bound after expiry or for another effective date.

### Policy Issuance and Servicing

Binds an accepted quote into a policy and keeps it through its life: every change, renewal, cancellation, reinstatement and audit is a dated transaction. The policy must reproduce what was in force on any past date.

Business functions: Manage Contracts and Agreements.

| Entity | Level | What it is | Canonical concept |
|---|---|---|---|
| Policy | Simple | The contract a claim is tested against and premium is billed for; it must reproduce what was in force on any past date, because claims are decided on the loss date and audits on the term. | [Policy](../model/subjects/coverage/policy/policy.md) |
| Policy Period | Simple | The policy term (commonly six or twelve months) that premium is written and earned over and that renewal, cancellation and expiration act on; it is distinct from the transactions that change the policy within it. | [Policy Period](../model/subjects/coverage/policy/policy-period.md) |
| Coverage | Simple | What each claim exposure is assessed against and premium is written for; it carries the statistical codes used for premium and loss reporting by line and state. | [Coverage](../model/subjects/coverage/coverage/coverage.md) |
| Insured Object | Simple | The scheduled vehicles, buildings and items, with valuation basis and additional interests; a claim exposure for damage names the insured object damaged. | [Insured Object](../model/subjects/coverage/policy/insured-object.md) |
| Policy Party | Standard | Named insureds, additional insureds, drivers, and additional interests (mortgagee, loss payee, lienholder) on the policy; additional interests must be named on payments and notified of cancellation. | [Agreement Role](../model/subjects/agreement/agreement/agreement-role.md) |
| Coverage Term | Standard | Limits, sublimits and deductibles with the basis they apply per (per occurrence, per person, aggregate); claim payments are capped by them and aggregate limits are eroded by them. | [Coverage Term](../model/subjects/coverage/policy/coverage-term.md) |
| Exclusion | Standard | The provisions a coverage denial cites by form and paragraph; they are kept per edition because a later endorsement cannot exclude an earlier loss. | [Exclusion](../model/subjects/coverage/policy/exclusion.md) |
| Policy Transaction | Standard | Every new business, change, renewal, cancellation, reinstatement and audit, each with its effective date, processed date and accounting period; out-of-sequence changes are reapplied under later ones, and premium is booked in the period the transaction was processed. | [Policy Transaction](../model/subjects/coverage/policy/policy-transaction.md) |
| Endorsement | Standard | The amending form attached to the policy; the midterm change that practitioners also call an endorsement is the Policy Transaction that attaches it. | [Endorsement](../model/subjects/coverage/policy/endorsement.md) |

Relationships: a Policy contains Policy Periods (1:M), has Policy Parties (1:M), and contains Coverages (1:M). A Coverage derives from one Coverage Definition (M:1), has Coverage Terms (1:M), is subject to Exclusions (1:M), and protects at most one Insured Object (M:0..1). A Policy covers Insured Objects (M:M) through Coverage: there is no direct Policy-to-Insured-Object ownership. A Policy changes through Policy Transactions (1:M), each applying to one Policy Period (M:1). A Policy Transaction may create Endorsements (1:0..M), each using one Policy Form (M:1).

Lifecycles:

- Policy: Bound → Issued → Pending Cancellation → Cancelled → Reinstated; Renewed; Non-Renewed → Expired; Rewritten.
- Policy Period (term): Bound → In Force → Expired or Cancelled.
- Policy Transaction: Draft → Quoted → Issued → Reversed; Withdrawn.

Rules:

- Binding requires a writing company, an effective product version, a licensed and appointed producer, and at least one coverage. Detail: [Policy](../model/subjects/coverage/policy/policy.md) rules 1–2.
- Term and transaction are separate. Every transaction has an effective date, a processed date and an accounting period; premium is booked in the period open on the processed date. An issued transaction is never edited, only reversed and replaced. An out-of-sequence change reapplies and re-rates the later-effective transactions. Detail: [Policy Period](../model/subjects/coverage/policy/policy-period.md), [Policy Transaction](../model/subjects/coverage/policy/policy-transaction.md).
- A cancellation is flat (all premium returned), pro rata (unearned premium returned day for day) or short rate (policyholder-requested, less a penalty); insurer-initiated cancellations are pro rata. Insurer cancellation and non-renewal need written notice at least the jurisdiction's number of days ahead, or are refused. Reinstatement without lapse is allowed only within the reinstatement window and with the past-due premium paid; after it, only with lapse and a signed statement of no known losses. Detail: [Policy](../model/subjects/coverage/policy/policy.md) rules 4–7; return premium: [Premium](../model/subjects/coverage/premium/premium.md).

Events: Policy Bound, Issued, Endorsed, Renewed, Cancelled, Reinstated, or Expired. Policy Transaction Issued Out of Sequence (later transactions reapplied). Cancellation Notice Sent or Rescinded.

Use cases: [Issue Endorsement](../model/subjects/coverage/use-cases/issue-endorsement.md) (change a policy midterm, including out-of-sequence changes). Candidates: Bind Policy; Renew Policy; Cancel Policy; Reinstate Policy.

Questions:

1. Which insured Objects and risk characteristics are needed for each line of business? **Default:** only those the rating plan, eligibility rules and claim valuation use (for auto: vehicle identification number, symbol, garaging territory, use).
2. Which Policy Transactions are supported, and how are effective-dated versions preserved? **Default:** new business, change, renewal, cancellation, reinstatement, rewrite, non-renewal, audit and reversal, each producing a new policy version from its effective date; nothing issued is edited.
3. Is a renewal a new Policy or a new Policy Period of the same Policy? **Default:** a new Policy Period of the same Policy number — choose a new Policy when renewal moves to another writing company or product; keep the link to the prior term either way.
4. How are out-of-sequence changes handled? **Default:** later-effective issued transactions are reapplied automatically and re-rated, with conflicts referred to a processor — never by reversing and re-entering by hand.
5. Which cancellation bases and notice periods apply? **Default:** flat, pro rata and short rate as the policy provides, with a jurisdiction table of notice days for nonpayment, underwriting cancellation and non-renewal — the notice must reach every additional interest.

### Premium

Books premium when a policy transaction is issued and earns it day by day over the term. The premium ledger is what billing, commission and statistical reporting read from.

Business functions: Establish Charges; Produce Financial Reports.

| Entity | Level | What it is | Canonical concept |
|---|---|---|---|
| Premium | Simple | Written, earned and unearned premium per coverage and term; unearned premium is the return on cancellation and the liability on the balance sheet, and earned premium is the denominator of every loss ratio. | [Premium](../model/subjects/coverage/premium/premium.md) |
| Premium Transaction | Standard | The premium ledger entry each issued policy transaction produces, per coverage and accounting period, with taxes, fees, commission and statistical codes; billing, commission and statistical reporting read from it. | [Premium Transaction](../model/subjects/coverage/premium/premium-transaction.md) |

Relationships: a Policy Transaction produces Premium Transactions (1:M), each changing one Premium (M:1). A Coverage produces Premium (1:M), and a Policy Period accumulates Premium (1:M).

Rules:

- Written premium is the sum of its premium transactions and is never set directly. Earned premium accrues daily pro rata over the term unless the product earns on another stated pattern; unearned is written minus earned, and is zero at expiration. Taxes, surcharges and fees are recorded beside premium, not in it. Each premium transaction traces to one issued policy transaction and is never posted to a closed period. Detail: [Premium](../model/subjects/coverage/premium/premium.md), [Premium Transaction](../model/subjects/coverage/premium/premium-transaction.md).

Events: Premium Written, Earned, Returned, or Audited.

Candidate use cases: Conduct Premium Audit.

Questions:

1. How are premium, tax, fees, installments, commission, refunds, and cancellations calculated? **Default:** premium pro rata by day; taxes and fees beside premium; commission on written premium; insurer cancellations pro rata, insured requests short rate where the policy says so; minimum earned premium on commercial lines.
2. Which operational, actuarial, regulatory, and financial measures must be retained? **Default:** written, earned and unearned premium, paid, outstanding and incurred loss and expense by line, state and accident year, and claim counts — enough for statutory statements and loss development.
3. Which statistical plans and statutory reports apply? **Default:** the annual statement lines and the statistical plan of each state, with accident year taken from the loss date — code every coverage before the first transaction rather than at month end.

### Claim Intake

Records the first notice of loss, opens the claim against one policy, splits it into exposures, one per claimant and coverage, and assigns it to an adjuster.

Business functions: Receive and Evaluate Requests; Manage Cases and Exceptions.

| Entity | Level | What it is | Canonical concept |
|---|---|---|---|
| Claim | Simple | The handling container opened from the first notice of loss against one policy; its status says only whether it is being handled, while coverage, reserves and recovery are tracked on its exposures. | [Insurance Claim](../model/subjects/coverage/coverage/insurance-claim.md) |
| Claim Exposure | Simple | One claimant under one coverage: the unit that gets a coverage position, reserves, settlement, payments and statistical coding. A collision with an injured third party is at least two exposures. | [Claim Exposure](../model/subjects/coverage/loss-event/claim-exposure.md) |
| Loss Event | Standard | The occurrence, with date of loss, cause and location; per-occurrence limits, deductibles and reinsurance retentions apply once per loss event, and a catastrophe code groups the loss events of one storm. | [Loss Event](../model/subjects/coverage/loss-event/loss-event.md) |
| Claim Party | Standard | Insureds, claimants, witnesses, attorneys and vendors on the claim; a claimant represented by an attorney is contacted through the attorney, and attorneys and lienholders must appear on payments. | [Party Role](../model/subjects/party/party/party-role.md) |
| Claim Assignment | Standard | Assignment of the claim or an exposure to an adjuster, and of tasks to vendors (appraisers, independent adjusters, defense counsel); assignment rules use line, severity, jurisdiction license and authority. | [Assignment](../model/subjects/work/work-effort/assignment.md) |

Relationships: a Loss Event gives rise to Claims (1:M). A Policy responds to Claims (1:M). A Claim has Claim Parties (1:M) and contains Claim Exposures (1:M). A Claim Exposure is claimed by one Claim Party (M:1) and evaluates one Coverage (M:1). A Claim or Exposure receives Claim Assignments (1:M).

Lifecycles:

- Claim: Reported → Open → Closed → Reopened.
- Claim Exposure, handling: Open → Closed → Reopened.

The claim status is not a summary of everything else. Coverage position, reserve, settlement, payment, litigation, fraud referral and recovery are separate dimensions with their own states. A claim can be Open with one exposure denied, another under reservation of rights, a suit pending and subrogation under way.

Rules:

- Coverage is verified on the loss date against the policy version in force then, including transactions processed later. Detail: [Insurance Claim](../model/subjects/coverage/coverage/insurance-claim.md) rules 1–3.
- Duplicate claims are checked before opening: a claim on the same policy with the same loss date and the same insured object or claimant is shown, and the handler confirms it is a different loss. Detail: [Insurance Claim](../model/subjects/coverage/coverage/insurance-claim.md) rule 4.

Events: Loss Reported (first notice of loss). Claim Opened, Assigned, Closed, or Reopened.

Use cases: [Report Loss](../model/subjects/coverage/use-cases/report-loss.md) (record the first notice of loss); [Open Claim](../model/subjects/coverage/use-cases/open-claim.md) (verify the policy for the loss date, set up exposures and reserves, assign the adjuster).

Questions:

1. What constitutes a Loss Event and how may it create several Claims? **Default:** one occurrence with date, cause and location; one claim per policy involved, and exposures per claimant and coverage within it.
2. Which Claim Exposures, reserves, authority limits, assignments, and service providers are required? **Default:** exposures per claimant and coverage, reserves per exposure for loss and two expense categories, authority limits per person and line for reserve, payment and settlement, and vendor assignments for appraisal and defense.
3. Which claim-handling deadlines apply? **Default:** a jurisdiction table of days to acknowledge, to request proof of loss and to accept or deny, applied when the claim is reported and monitored on every open claim.

### Reserves, Settlement and Payment

Holds a reserve per exposure and cost category for the expected cost, agrees a settlement, and pays indemnity and expense. Every reserve change, settlement and payment is made within the actor's authority.

Business functions: Resolve Cases and Disputes; Collect and Disburse Payments; Produce Financial Reports.

| Entity | Level | What it is | Canonical concept |
|---|---|---|---|
| Reserve | Simple | The case reserve per exposure and cost category (loss, and expense split into defense and cost containment and adjusting and other); incurred equals paid plus outstanding and feeds loss ratios and loss development. | [Reserve](../model/subjects/coverage/loss-event/reserve.md) |
| Claim Payment | Simple | Indemnity and expense payments charged to an exposure and cost category; each erodes the reserve, names every party with an interest as payee, and can be voided or stopped, which restores the reserve. | [Disbursement](../model/subjects/finance/payment/disbursement.md) |
| Reserve Transaction | Standard | Every change to a reserve, including the erosion each payment causes; changes above the handler's authority wait for approval, and the sequence is what incurred-loss reports are built from. | [Reserve Transaction](../model/subjects/coverage/loss-event/reserve-transaction.md) |
| Authority Limit | Standard | The reserve, payment and settlement amounts each adjuster (and the binding amounts each underwriter) may commit; anything above it is routed to someone with higher authority. | [Authority Limit](../model/subjects/coverage/loss-event/authority-limit.md) |
| Settlement | Standard | The agreed amount for an exposure, net of deductible and prior payments, with the release; time-limited policy-limits demands and minor settlements carry deadlines and court approvals. | [Claim Settlement](../model/subjects/coverage/loss-event/claim-settlement.md) |

Relationships: a Claim Exposure has Reserves (1:M, one per cost category), each changing through Reserve Transactions (1:M). A Claim Exposure resolves through Settlements (1:M), and a Settlement produces Claim Payments (1:M). A Claim Exposure is charged with Claim Payments (1:M), each drawing down through Reserve Transactions (1:M).

Lifecycles:

- Reserve: a balance: Open → Closed → Reopened, changed only by Reserve Transactions.
- Reserve Transaction: Pending Approval → Approved or Rejected.
- Settlement: Proposed → Authorized → Offered → Accepted → Paid; Rejected, Withdrawn, Voided.

Rules:

- Reserves are balances per exposure and cost category; incurred = paid + outstanding; payments erode outstanding and may not exceed it. Detail: [Reserve](../model/subjects/coverage/loss-event/reserve.md), [Reserve Transaction](../model/subjects/coverage/loss-event/reserve-transaction.md).
- Reserve changes, payments, settlements and denials are made within the actor's [Authority Limit](../model/subjects/coverage/loss-event/authority-limit.md); no one approves their own transaction.
- Claim Payments cannot exceed the approved Settlement or payable amount net of prior payments, the deductible, and the remaining limit. Recoveries are separate inbound transactions and do not reduce what may be paid. Detail: [Claim Settlement](../model/subjects/coverage/loss-event/claim-settlement.md), [Coverage Term](../model/subjects/coverage/policy/coverage-term.md), [Recovery](../model/subjects/coverage/loss-event/recovery.md).
- Payments name every party with an interest (mortgagee, lienholder, attorney). Detail: [Insured Object](../model/subjects/coverage/policy/insured-object.md), [Claim Settlement](../model/subjects/coverage/loss-event/claim-settlement.md).

Events: Reserve Established, Increased, Decreased, Eroded, or Closed. Settlement Authorized, Offered, Accepted, or Voided. Claim Payment Issued, Voided, or Stopped.

Use cases: [Change Reserve](../model/subjects/coverage/use-cases/change-reserve.md) (establish or change a reserve within authority); [Approve Settlement](../model/subjects/coverage/use-cases/approve-settlement.md) (authorize, offer and record acceptance of a settlement); [Issue Claim Payment](../model/subjects/coverage/use-cases/issue-claim-payment.md) (pay indemnity or expense against an exposure, eroding its reserve).

Questions:

1. Can a payment exceed the outstanding reserve? **Default:** no — the reserve is increased first, within the payer's reserve authority; a payment marked final closes the reserve to zero.
2. Must payees be tax reported? **Default:** in the US, yes for payments to attorneys and medical providers (information returns) — collect the payee's taxpayer identification before the first reportable payment.

### Application and Underwriting

Takes the applicant's statements of risk, gathers what is needed to decide, and makes an explainable decision: accept, accept with modified terms, or decline. The same work item handles midterm changes and renewals that rules referred.

Business functions: Receive and Evaluate Requests; Manage Risk.

| Entity | Level | What it is | Canonical concept |
|---|---|---|---|
| Insurance Application | Standard | The signed statements of risk (in commercial lines, typically the ACORD 125 and its line supplements) on which underwriting relies; material misrepresentation found later is grounds to rescind. | [Application](../model/subjects/request/request/application.md) |
| Application Answer | Standard | Each answer to an underwriting question (prior losses, prior cancellations, business operations); answers that trigger referral rules or eligibility declines are kept with the question version asked. | [Application Answer](../model/subjects/request/request/application-answer.md) |
| Risk Item | Standard | The vehicle, building, location or operation being underwritten, with the characteristics rating and eligibility need; on binding it becomes an Insured Object on the Policy. | [Risk Item](../model/subjects/coverage/underwriting-case/risk-item.md) |
| Underwriting Case | Standard | The underwriter's work item for a new risk, a midterm change or a renewal that rules referred; it holds requirements, referrals and the decision, and its age is a service measure for producers. | [Underwriting Case](../model/subjects/coverage/underwriting-case/underwriting-case.md) |
| Underwriting Requirement | Standard | Inspections, motor-vehicle reports, loss runs and signed forms needed before deciding; those deferred past binding become binding conditions with due dates that drive cancellation if missed. | [Underwriting Requirement](../model/subjects/coverage/underwriting-case/underwriting-requirement.md) |
| Underwriting Decision | Standard | Accept, accept with modified terms, or decline, with the authority used and the reasons; declines that used consumer reports require an adverse-action notice in many jurisdictions. | [Decision](../model/subjects/case/decision/decision.md) |

It uses Applicant from [Customers and Parties](#customers-and-parties) and Authority Limit from [Reserves, Settlement and Payment](#reserves-settlement-and-payment).

Relationships: an Applicant submits Insurance Applications (1:M). An Insurance Application describes Risk Items (1:M) and produces at most one Policy (1:0..1). An Underwriting Case evaluates exactly one of an Insurance Application, a Quote, or a Policy Transaction (M:0..1 each), contains Underwriting Requirements (1:M), and produces Underwriting Decisions (1:M).

Lifecycles:

- Insurance Application: Draft → Submitted → In Review → Decision Made (Accepted, Accepted with Conditions, Declined, Withdrawn).

Events: Application Submitted. Underwriting Requirement Requested or Satisfied. Underwriting Decision Made.

Candidate use cases: Submit Application; Make Underwriting Decision.

Questions:

1. Which Application questions, documents, inspections, external data, and disclosures are required? **Default:** the line's standard application questions plus motor-vehicle reports or property data at quote, inspections after binding as binding conditions — keep the source and date of all external data.
2. Which underwriting rules are automated and which require authority-based human decisions? **Default:** eligibility and pricing automated; anything above the producer's binding authority or an underwriter's [Authority Limit](../model/subjects/coverage/loss-event/authority-limit.md) referred, with the decision and reason recorded.

### Billing and Commission

Bills the premium of one or more policies under a payment plan, receives and allocates payments, runs the delinquency process, and pays producers their share.

Business functions: Establish Charges; Collect and Disburse Payments.

| Entity | Level | What it is | Canonical concept |
|---|---|---|---|
| Billing Account | Standard | The account that bills one or more policies, with the payment plan (full pay, installments) and the delinquency process; nonpayment on it drives the cancellation notice on the Policy. | [Billing Account](../model/subjects/finance/invoice/billing-account.md) |
| Invoice | Standard | Premium notices and installment bills, including the installment fees the payment plan charges; the billed amount is not the written premium, which is booked when the transaction is issued. | [Invoice](../model/subjects/finance/invoice/invoice.md) |
| Payment | Standard | Premium received from the policyholder or agency (agency bill); allocation to installments decides whether a cancellation notice is cured. | [Payment](../model/subjects/finance/payment/payment.md) |
| Commission | Enterprise | The producer's share of written premium at the rate in its agreement; returned premium on cancellation produces returned commission. | [Commission](../model/subjects/finance/invoice/commission.md) |

Relationships: a Billing Account bills Policies (1:M), receives Invoices (1:M), and receives Payments (1:M). A Producer earns Commissions (1:M).

Events: Payment Received, Reversed, or Allocated.

Installments, commission and refunds are covered by question 1 under [Premium](#premium).

### Claim Investigation and Coverage Decisions

Gathers the evidence, keeps the adjuster's diary, and evaluates each exposure for coverage, liability, damages and causation. The coverage assessment sets the exposure's coverage position.

Business functions: Manage Cases and Exceptions; Resolve Cases and Disputes; Manage Compliance.

| Entity | Level | What it is | Canonical concept |
|---|---|---|---|
| Claim Assessment | Standard | Coverage, liability, damages and causation evaluations of an exposure; the coverage assessment sets the exposure's coverage position and the damages assessment drives the reserve and the settlement range. | [Claim Assessment](../model/subjects/coverage/coverage/claim-assessment.md) |
| Evidence Item | Standard | Photos, estimates, police reports, recorded statements and medical records; items relied on in a coverage decision or denial are kept unchanged. | [Evidence](../model/subjects/document/evidence/evidence.md) |
| Claim Note | Standard | The adjuster's diary of contacts, decisions and reasons; regulators and courts read it in market-conduct exams and bad-faith suits, so notes are never edited after entry. | [Note](../model/subjects/document/evidence/note.md) |

It uses Claim and Claim Exposure from [Claim Intake](#claim-intake).

Relationships: a Claim Exposure receives Claim Assessments (1:M). A Claim contains Evidence Items (1:M) and Claim Notes (1:M).

Lifecycles:

- Claim Exposure, coverage position: Pending → Accepted, Reserved Rights, Denied, Partially Denied.

Rules:

- Coverage is decided per exposure. Denials and reservations of rights cite provisions in writing within the jurisdiction's deadline. Detail: [Claim Exposure](../model/subjects/coverage/loss-event/claim-exposure.md).
- Finalized claim evidence, assessments and decisions are corrected by supersession, not overwrite. Detail: [Claim Assessment](../model/subjects/coverage/coverage/claim-assessment.md).

Events: Evidence Received. Coverage Accepted, Reserved, or Denied. Liability or Damage Assessed. Fraud Referral Opened or Resolved.

Use cases: [Determine Coverage](../model/subjects/coverage/use-cases/determine-coverage.md) (accept, reserve rights, or deny each exposure).

Questions:

1. How are coverage, liability, causation, damage, fraud, litigation, and settlement evaluated? **Default:** as Claim Assessments per exposure (coverage, liability percentage, damages), with fraud referral and litigation as separate cases linked to the claim, never as claim statuses.
2. What evidence must remain immutable and auditable? **Default:** issued policy versions, premium and reserve transactions, payments, assessments, claim notes, and coverage letters — corrected only by reversal or supersession, because market-conduct exams and bad-faith suits read them.

### Recovery

Brings money back on a paid exposure: salvage, subrogation, contribution, and deductible reimbursement. A recovery reduces net incurred but never what may be paid.

Business functions: Collect and Disburse Payments; Resolve Cases and Disputes.

| Entity | Level | What it is | Canonical concept |
|---|---|---|---|
| Recovery | Standard | Money coming back on a paid exposure (salvage, subrogation, contribution, deductible reimbursement); it reduces net incurred but never what may be paid, and the insured's deductible share is returned from it. | [Recovery](../model/subjects/coverage/loss-event/recovery.md) |
| Salvage | Enterprise | The total-loss vehicle or property the Insurer takes title to and sells; storage costs accrue daily, so the time from total loss to auction assignment is a key measure. | [Salvage](../model/subjects/coverage/loss-event/salvage.md) |
| Subrogation | Enterprise | Pursuit of the at-fault party or its insurer after paying the insured, by demand, inter-company arbitration or suit, against a statute-of-limitations date; it often recovers the insured's deductible too. | [Subrogation](../model/subjects/coverage/loss-event/subrogation.md) |

Relationships: a Claim may produce Recoveries (1:M), which are Salvage or Subrogation. A Recovery is credited to one Claim Exposure (M:1).

Lifecycles:

- Recovery: Identified → Pursuing → Recovered → Closed; Abandoned.

Rules:

- Salvage requires title before disposal. Subrogation respects waivers and the statute of limitations, and shares recoveries with the insured's deductible. Detail: [Salvage](../model/subjects/coverage/loss-event/salvage.md), [Subrogation](../model/subjects/coverage/loss-event/subrogation.md).

Events: Recovery Identified, Demanded, or Received.

Use cases: [Pursue Recovery](../model/subjects/coverage/use-cases/pursue-recovery.md) (pursue salvage or subrogation and apply receipts).

Questions:

1. Which payments, salvage, subrogation, contribution, and other recoveries are supported? **Default:** indemnity and expense payments with void and stop-payment; salvage and subrogation as recoveries; contribution between insurers only where the lines commonly share losses.
2. How are recoveries shared with the insured's deductible? **Default:** as the jurisdiction requires, commonly making the insured whole for the deductible before the Insurer keeps any subrogation recovery.

### Reinsurance

Passes a share of each policy's premium and each claim's loss to reinsurers under treaties and facultative certificates, and bills the reinsurer when a claim or catastrophe exceeds the retention.

Business functions: Manage Risk; Manage Contracts and Agreements; Produce Financial Reports.

| Entity | Level | What it is | Canonical concept |
|---|---|---|---|
| Reinsurance Contract | Enterprise | Treaties and facultative certificates, each risks-attaching or losses-occurring; the attachment basis decides which contract year a policy or a loss falls in. | [Reinsurance Contract](../model/subjects/coverage/reinsurance-contract/reinsurance-contract.md) |
| Reinsurance Coverage | Enterprise | The layer or share (quota share percentage, excess-of-loss retention and limit, reinstatements) that cessions and recoveries are computed from. | [Reinsurance Coverage](../model/subjects/coverage/reinsurance-contract/reinsurance-coverage.md) |
| Cession | Enterprise | The ceded share of each policy's premium and each claim's loss under a reinsurance coverage; ceded amounts are reported to reinsurers on bordereaux and reconciled to gross. | [Cession](../model/subjects/coverage/reinsurance-contract/cession.md) |
| Reinsurance Claim | Enterprise | Notice and recovery billing to the reinsurer when a claim or catastrophe exceeds the retention; notice thresholds come from each contract. | [Reinsurance Claim](../model/subjects/coverage/reinsurance-contract/reinsurance-claim.md) |

Relationships: a Reinsurance Contract contains Reinsurance Coverages (1:M). A Policy allocates through Cessions (1:M), and a Reinsurance Coverage receives Cessions (1:M). A Claim may produce Reinsurance Claims (1:M).

Events: Reinsurance Notice or Claim Submitted.

Candidate use cases: Submit Reinsurance Claim.

Questions:

1. Is reinsurance facultative, treaty, proportional, excess-of-loss, or a combination? **Default:** quota share or per-risk excess treaties plus a catastrophe excess treaty, with facultative certificates for large risks.

### Rules across capabilities

- Party access is governed by role, assignment, purpose, confidentiality, and minimum-necessary scope.
- Premium, reserve, payment, recovery, commission and reinsurance amounts carry statistical codes and accounting periods and reconcile to their source transactions. Detail: [Premium Transaction](../model/subjects/coverage/premium/premium-transaction.md), [Reserve](../model/subjects/coverage/loss-event/reserve.md), [Cession](../model/subjects/coverage/reinsurance-contract/cession.md).

## First slice

The first vertical slice to specify and build runs from the loss to the money:

1. Report Loss ([Claim Intake](#claim-intake))
2. Open Claim ([Claim Intake](#claim-intake))
3. Determine Coverage ([Claim Investigation and Coverage Decisions](#claim-investigation-and-coverage-decisions))
4. Change Reserve ([Reserves, Settlement and Payment](#reserves-settlement-and-payment))
5. Approve Settlement ([Reserves, Settlement and Payment](#reserves-settlement-and-payment))
6. Issue Claim Payment ([Reserves, Settlement and Payment](#reserves-settlement-and-payment))
7. Pursue Recovery ([Recovery](#recovery))
8. Issue Endorsement ([Policy Issuance and Servicing](#policy-issuance-and-servicing))

Use cases are canonical requirements of the [Insurance Coverage and Claims](../model/subjects/coverage/README.md) subject ([index](../model/subjects/coverage/use-cases/README.md)). Application-specific UI, architecture, and executable tests belong in the consuming application.

## Modeling guidance

- Reuse Cross-Industry Party and Party Role; do not create separate identities for Customer, Applicant, Policyholder, Insured, Claimant, Producer, and Payee.
- Keep Insurance Product, Product Version, Offering, Quote, Application, Policy, Coverage, and Policy Transaction distinct.
- Treat the Policy as a versioned Agreement and preserve the exact contractual terms applicable at any effective date. Keep the term (Policy Period) separate from the changes within it (Policy Transactions), and keep effective date, processed date and accounting period apart on every transaction.
- Keep Loss Event, Claim, Claim Exposure, Claim Assessment, Reserve, Settlement, Payment, and Recovery as separate concepts and lifecycles.
- Hold reserves as balances per exposure and cost category, changed only by Reserve Transactions; derive incurred and outstanding, never store them independently.
- Put eligibility, underwriting, coverage, authority, reserving, and payment rules on the entity operations they govern.
- Use cases orchestrate actor goals and branching but invoke authoritative entity operations for business decisions.
- Model external reports and data as sourced assertions with provenance, not automatically as verified truth.
- Add line-of-business specializations only where attributes, behavior, relationships, or regulation differ materially.
- Treat financial and regulatory projections as derived views with lineage to operational transactions.

## Anti-patterns

- **Policy Equals Product.** A Product defines reusable protection; a Policy is one effective-dated Agreement issued to particular Parties and risks.
- **Coverage as a Checkbox.** Coverage has terms, limits, deductibles, exclusions, effective dates, forms, insured interests, and behavior. A Boolean cannot explain contractual protection.
- **Term Equals Transaction.** A Policy Period is the term premium is written for; a Policy Transaction is a dated change within it. Putting a transaction effective date on the term, or a term on each change, makes out-of-sequence changes and earned premium impossible to compute.
- **One Claim, One Amount.** Claims commonly contain several Exposures, assessments, reserves, settlements, payments, expenses, and recoveries.
- **Claim Status as Everything.** Claim, Exposure, coverage position, Reserve, Settlement, Payment, litigation, fraud review, and recovery require independent states.
- **Current Policy Reconstructs Historical Coverage.** Endorsements and renewals change the contract. Claim decisions must use the contractual version effective for the Loss.
- **Reserve Equals Payment.** A Reserve estimates expected future cost; a Payment settles an approved obligation. They serve different operational and financial purposes.
- **Reserve as a Status Machine.** A reserve is a running balance changed by transactions, not a document that moves from proposed to approved to closed. Approval belongs to each Reserve Transaction.
- **Recoveries Net Against Payments.** Salvage and subrogation are inbound receipts. Netting them against payments understates paid loss, overstates what may still be paid, and breaks reinsurance and statistical reporting.
- **User Equals Adjuster or Underwriter.** Authenticated identity is not the business role, assignment, authority, license, or employment relationship.
- **Rules Hidden in Rating or Claim Code.** Opaque code without durable rule, version, source, and decision evidence prevents review, explanation, and reliable change.

## Concepts applications typically add

Not in the canonical model: needed by some insurance businesses only, or nothing an application could not define itself. An application adds them in its own Specs, specializing the canonical concept named. Enterprise applications usually add Rate Table, Producer Appointment, Distribution Agreement, Regulatory Filing, Statistical Code, Portfolio, Catastrophe Event, Litigation, Fraud Referral, Financial Posting and Actuarial Measure.

| Concept | Capability | What it is | Specializes |
|---|---|---|---|
| Premium Audit | Premium | The post-term audit of payroll, sales or other auditable exposure, with its schedule, auditor and non-compliance charge. | [Work Effort](../model/subjects/work/work-effort/work-effort.md); its result is an audit [Policy Transaction](../model/subjects/coverage/policy/policy-transaction.md) |
| Rate Table | Products and Rating | The base rates and factor tables of one Rating Plan version. | Part of [Rating Plan](../model/subjects/coverage/insurance-product/rating-plan.md) |
| Regulatory Filing | Products and Rating | A rate, rule or form filing with a jurisdiction, with its objections, approval and effective dates. | [Case](../model/subjects/case/case/case.md); approves [Policy Form](../model/subjects/coverage/insurance-product/policy-form.md) and [Rating Plan](../model/subjects/coverage/insurance-product/rating-plan.md) versions |
| Producer Appointment | Customers and Parties | The writing company's appointment of a licensed producer for a jurisdiction and lines. | [Authorization](../model/subjects/case/decision/authorization.md); the license itself is a [Qualification](../model/subjects/workforce/worker/qualification.md) |
| Distribution Agreement | Customers and Parties | The agency or broker agreement with its commission schedule and binding authority. | [Agreement](../model/subjects/agreement/agreement/agreement.md) |
| Statistical Code | Premium | The statistical-plan and annual-statement codes (line, subline, class, territory) assigned to coverages and transactions. | [Classification Assignment](../model/subjects/classification/classification/classification-assignment.md) |
| Portfolio | Reinsurance | A grouping of policies for treaty cession, portfolio transfer or management reporting. | [Classification](../model/subjects/classification/classification/classification.md) |
| Catastrophe Event | Claim Intake | A declared catastrophe that groups Loss Events by catastrophe code, with its event-level response and reserves. | [Incident](../model/subjects/case/case/incident.md) |
| Litigation | Claim Investigation and Coverage Decisions | A suit on a claim, with court, docket, defense counsel, trial dates and the defense and cost containment expense it drives. | [Dispute](../model/subjects/case/case/dispute.md) |
| Fraud Referral | Claim Investigation and Coverage Decisions | A referral to the special investigation unit, with indicators, findings and the report to the jurisdiction's fraud bureau. | [Case](../model/subjects/case/case/case.md) |
| Coverage Position Letter | Claim Investigation and Coverage Decisions | A reservation-of-rights or denial letter citing policy provisions. | [Communication](../model/subjects/document/evidence/communication.md) |
| Vendor Assignment | Claim Intake | An assignment of an appraiser, repair shop, independent adjuster or defense counsel to an exposure. | [Assignment](../model/subjects/work/work-effort/assignment.md) |
| Certificate of Insurance | Policy Issuance and Servicing | Evidence of coverage issued to a certificate holder (commonly on ACORD 25). | [Communication](../model/subjects/document/evidence/communication.md) |
| Financial Posting | Premium | The general-ledger entries generated from premium, reserve, payment and recovery transactions. | [Journal Entry](../model/subjects/accounting/journal-entry/journal-entry.md) |
| Actuarial Measure | Reserves, Settlement and Payment | Loss ratios, loss development triangles and IBNR estimates by line and accident year. | [Measure](../model/subjects/measurement/measure/measure.md) |
