---
type: industry-pattern
title: "Insurance"
description: "Products and policies, underwriting, written and earned premium, claims, reserves, settlement, recovery, reinsurance."
---

# Insurance Model Pattern

Domain: [Insurance](../domains/function-matrix.md#insurance): the business functions to discover first ([all functions](../business-functions/functions.md)).

## Intent

Model insurers and intermediaries that define insurance products, evaluate risk, issue and maintain policies, collect premium, receive and investigate claims, determine coverage and liability, establish reserves, settle losses, recover amounts, and meet regulatory and financial obligations. The pattern is written from property and casualty practice; life, health and specialty lines reuse the same policy, premium and claim concepts with their own coverage definitions.

This pattern specializes the Cross-Industry Party, Role, Product, Offering, Agreement, Classification, Event, Status, Charge, Invoice, Payment, Work Effort, and Outcome concepts.

## Business overview

**Need/Risk → Product/Quote → Application → Underwriting → Policy/Coverage → Premium → Loss → Claim → Exposure → Coverage decision → Reserve → Settlement/Payment → Recovery**

An Insurer defines Insurance Products and Offerings. An Applicant supplies risk information through an Application and may receive one or more Quotes. Underwriting evaluates the risk and makes an explainable decision. An accepted Quote Option is bound into a Policy containing Coverages, limits, deductibles, insured Parties, and insured Objects, written for a Policy Period (term). Every later change is a dated Policy Transaction that produces premium transactions; premium is written when a transaction is issued and earned day by day over the term. A Loss Event may produce one or more Claims. Each Claim is split into Claim Exposures, one per claimant and coverage; each exposure gets its own coverage decision, reserves by cost category, settlement and payments. Payments draw the reserves down; salvage and subrogation bring money back without changing what was owed.

## Pattern variants

### Simple

Use for a focused prototype or one line of business.

Core concepts: Customer; Insurance Product; Quote; Policy; Policy Period; Coverage; Insured Object; Premium; Claim; Claim Exposure; Reserve; Claim Payment.

### Standard

Use as the default for an operational insurance application.

Adds: Insurer; Producer; Applicant; Insurance Application; Underwriting Case; Underwriting Decision; Policy Party; Coverage Term; Exclusion; Policy Transaction; Endorsement; Risk Item; Billing Account; Premium Transaction; Loss Event; Claim Party; Claim Assignment; Claim Assessment; Evidence Item; Claim Note; Reserve Transaction; Authority Limit; Settlement; Recovery.

### Enterprise

Use for multiple legal entities, products, jurisdictions, distribution channels, complex claims, reinsurance, or regulated financial reporting.

Adds: Product Version; Policy Form; Rating Plan; Rating Factor; Commission; Salvage; Subrogation; Reinsurance Contract; Reinsurance Coverage; Cession; Reinsurance Claim. Applications at this scale usually also add the concepts under [Concepts applications typically add](#concepts-applications-typically-add): Rate Table, Producer Appointment, Distribution Agreement, Regulatory Filing, Statistical Code, Portfolio, Catastrophe Event, Litigation, Fraud Referral, Financial Posting and Actuarial Measure.

## Insurance roles

See [canonical insurance roles](behavior/insurance.md#insurance-roles).

## Parties and roles

### Customer

Canonical concept: [Customer](../model/subjects/party/party/customer.md).

The policyholder or prospect the Insurer or agency keeps a relationship with across policies and lines; household and account views (all policies of one customer) are built on it, not on the Policy.

### Insurer

Canonical concept: [Party Role](../model/subjects/party/party/party-role.md) (as Insurer).

The legal entity (writing company) that carries the risk and issues the Policy. Groups usually hold several writing companies, and the writing company decides the licenses, filed rates and forms, and statutory reporting that apply.

### Producer

Canonical concept: [Party Role](../model/subjects/party/party/party-role.md) (as Producer).

The agent, broker or agency of record on a Policy. The producer must be licensed for the line in the policy's jurisdiction and appointed by the writing company, and earns commission on the premium transactions of its policies.

### Applicant

Canonical concept: [Party Role](../model/subjects/party/party/party-role.md) (as Applicant).

The party seeking insurance and answering the application; it becomes the first named insured when the policy is bound, and its answers are the representations on which the policy can later be rescinded if they were materially false.

## Product and offering concepts

### Insurance Product

Canonical concept: [Insurance Product](../model/subjects/coverage/insurance-product/insurance-product.md).

The line-of-business product (personal auto, homeowners, commercial package, term life) that the Insurer files and manages; it groups the coverage definitions, forms and rating plans that are approved together.

### Product Version

Canonical concept: [Product Version](../model/subjects/product/product/product-version.md).

Each filed revision of the product per jurisdiction, with separate new-business and renewal effective dates; a Policy term stays on the version it was written under even after a newer version is approved.

### Insurance Offering

Canonical concept: [Offering](../model/subjects/product/offering/offering.md) (as Insurance Offering).

How a product version is made available through a channel, program or affinity group (a direct online offering, an agency program); it decides who may quote and bind it, not what it covers.

### Coverage Definition

Canonical concept: [Coverage Definition](../model/subjects/coverage/insurance-product/coverage-definition.md).

The catalogue of coverages a product can include, with the allowed limits, deductibles and compulsory minimums; quoting and underwriting rules check every policy coverage against it, and statutory reporting takes its annual statement line from it.

### Policy Form

Canonical concept: [Policy Form](../model/subjects/coverage/insurance-product/policy-form.md).

Coverage forms and endorsement forms identified by number and edition date; the claim handler reads the exact edition attached to the policy on the loss date, so editions and their state approvals are kept.

### Rating Plan

Canonical concept: [Rating Plan](../model/subjects/coverage/insurance-product/rating-plan.md).

The filed rates and rating algorithm of a jurisdiction; it is versioned by new-business and renewal effective dates, and midterm changes rate on the term's version.

### Rating Factor

Canonical concept: [Rating Factor](../model/subjects/coverage/insurance-product/rating-factor.md).

The inputs the rating plan uses (territory, vehicle symbol, construction class, driver age, claims history); the values used on each quote and transaction are kept so the premium can be explained.

## Quote, application, and underwriting

### Quote

Canonical concept: [Quote](../model/subjects/request/quote/quote.md).

The priced proposal given to an applicant or producer for an effective date; it is valid for a limited period and is the record compared when the applicant asks why premium changed.

### Quote Option

Canonical concept: [Quote Option](../model/subjects/coverage/underwriting-case/quote-option.md).

Alternative packages within one quote (good, better, best; different deductibles); exactly one is bound, and that option's coverages become the policy's coverages.

### Insurance Application

Canonical concept: [Application](../model/subjects/request/request/application.md) (as Insurance Application).

The signed statements of risk (in commercial lines, typically the ACORD 125 and its line supplements) on which underwriting relies; material misrepresentation found later is grounds to rescind.

### Application Answer

Canonical concept: [Application Answer](../model/subjects/request/request/application-answer.md).

Each answer to an underwriting question (prior losses, prior cancellations, business operations); answers that trigger referral rules or eligibility declines are kept with the question version asked.

### Risk Item

Canonical concept: [Risk Item](../model/subjects/coverage/underwriting-case/risk-item.md).

The vehicle, building, location or operation being underwritten, with the characteristics rating and eligibility need; on binding it becomes an Insured Object on the Policy.

### Underwriting Case

Canonical concept: [Underwriting Case](../model/subjects/coverage/underwriting-case/underwriting-case.md).

The underwriter's work item for a new risk, a midterm change or a renewal that rules referred; it holds requirements, referrals and the decision, and its age is a service measure for producers.

### Underwriting Requirement

Canonical concept: [Underwriting Requirement](../model/subjects/coverage/underwriting-case/underwriting-requirement.md).

Inspections, motor-vehicle reports, loss runs and signed forms needed before deciding; those deferred past binding become binding conditions with due dates that drive cancellation if missed.

### Underwriting Decision

Canonical concept: [Decision](../model/subjects/case/decision/decision.md) (as Underwriting Decision).

Accept, accept with modified terms, or decline, with the authority used and the reasons; declines that used consumer reports require an adverse-action notice in many jurisdictions.

## Policy and coverage concepts

### Policy

Canonical concept: [Policy](../model/subjects/coverage/policy/policy.md).

The contract a claim is tested against and premium is billed for; it must reproduce what was in force on any past date, because claims are decided on the loss date and audits on the term.

### Policy Period

Canonical concept: [Policy Period](../model/subjects/coverage/policy/policy-period.md).

The policy term (commonly six or twelve months) that premium is written and earned over and that renewal, cancellation and expiration act on; it is distinct from the transactions that change the policy within it.

### Policy Party

Canonical concept: [Agreement Role](../model/subjects/agreement/agreement/agreement-role.md) (as Policy Party).

Named insureds, additional insureds, drivers, and additional interests (mortgagee, loss payee, lienholder) on the policy; additional interests must be named on payments and notified of cancellation.

### Coverage

Canonical concept: [Coverage](../model/subjects/coverage/coverage/coverage.md).

What each claim exposure is assessed against and premium is written for; it carries the statistical codes used for premium and loss reporting by line and state.

### Coverage Term

Canonical concept: [Coverage Term](../model/subjects/coverage/policy/coverage-term.md).

Limits, sublimits and deductibles with the basis they apply per (per occurrence, per person, aggregate); claim payments are capped by them and aggregate limits are eroded by them.

### Exclusion

Canonical concept: [Exclusion](../model/subjects/coverage/policy/exclusion.md).

The provisions a coverage denial cites by form and paragraph; they are kept per edition because a later endorsement cannot exclude an earlier loss.

### Insured Object

Canonical concept: [Insured Object](../model/subjects/coverage/policy/insured-object.md).

The scheduled vehicles, buildings and items, with valuation basis and additional interests; a claim exposure for damage names the insured object damaged.

### Policy Transaction

Canonical concept: [Policy Transaction](../model/subjects/coverage/policy/policy-transaction.md).

Every new business, change, renewal, cancellation, reinstatement and audit, each with its effective date, processed date and accounting period; out-of-sequence changes are reapplied under later ones, and premium is booked in the period the transaction was processed.

### Endorsement

Canonical concept: [Endorsement](../model/subjects/coverage/policy/endorsement.md).

The amending form attached to the policy; the midterm change that practitioners also call an endorsement is the Policy Transaction that attaches it.

## Premium, billing, and commission

### Premium

Canonical concept: [Premium](../model/subjects/coverage/premium/premium.md).

Written, earned and unearned premium per coverage and term; unearned premium is the return on cancellation and the liability on the balance sheet, and earned premium is the denominator of every loss ratio.

### Premium Transaction

Canonical concept: [Premium Transaction](../model/subjects/coverage/premium/premium-transaction.md).

The premium ledger entry each issued policy transaction produces, per coverage and accounting period, with taxes, fees, commission and statistical codes; billing, commission and statistical reporting read from it.

### Billing Account

Canonical concept: [Billing Account](../model/subjects/finance/invoice/billing-account.md).

The account that bills one or more policies, with the payment plan (full pay, installments) and the delinquency process; nonpayment on it drives the cancellation notice on the Policy.

### Invoice

Canonical concept: [Invoice](../model/subjects/finance/invoice/invoice.md).

Premium notices and installment bills, including the installment fees the payment plan charges; the billed amount is not the written premium, which is booked when the transaction is issued.

### Payment

Canonical concept: [Payment](../model/subjects/finance/payment/payment.md).

Premium received from the policyholder or agency (agency bill); allocation to installments decides whether a cancellation notice is cured.

### Commission

Canonical concept: [Commission](../model/subjects/finance/invoice/commission.md).

The producer's share of written premium at the rate in its agreement; returned premium on cancellation produces returned commission.

## Loss and claim concepts

### Loss Event

Canonical concept: [Loss Event](../model/subjects/coverage/loss-event/loss-event.md).

The occurrence, with date of loss, cause and location; per-occurrence limits, deductibles and reinsurance retentions apply once per loss event, and a catastrophe code groups the loss events of one storm.

### Claim

Canonical concept: [Insurance Claim](../model/subjects/coverage/coverage/insurance-claim.md) (as Claim).

The handling container opened from the first notice of loss against one policy; its status says only whether it is being handled, while coverage, reserves and recovery are tracked on its exposures.

### Claim Party

Canonical concept: [Party Role](../model/subjects/party/party/party-role.md) (as Claim Party).

Insureds, claimants, witnesses, attorneys and vendors on the claim; a claimant represented by an attorney is contacted through the attorney, and attorneys and lienholders must appear on payments.

### Claim Exposure

Canonical concept: [Claim Exposure](../model/subjects/coverage/loss-event/claim-exposure.md).

One claimant under one coverage: the unit that gets a coverage position, reserves, settlement, payments and statistical coding. A collision with an injured third party is at least two exposures.

### Claim Assignment

Canonical concept: [Assignment](../model/subjects/work/work-effort/assignment.md) (as Claim Assignment).

Assignment of the claim or an exposure to an adjuster, and of tasks to vendors (appraisers, independent adjusters, defense counsel); assignment rules use line, severity, jurisdiction license and authority.

### Claim Assessment

Canonical concept: [Claim Assessment](../model/subjects/coverage/coverage/claim-assessment.md).

Coverage, liability, damages and causation evaluations of an exposure; the coverage assessment sets the exposure's coverage position and the damages assessment drives the reserve and the settlement range.

### Evidence Item

Canonical concept: [Evidence](../model/subjects/document/evidence/evidence.md) (as Evidence Item).

Photos, estimates, police reports, recorded statements and medical records; items relied on in a coverage decision or denial are kept unchanged.

### Claim Note

Canonical concept: [Note](../model/subjects/document/evidence/note.md) (as Claim Note).

The adjuster's diary of contacts, decisions and reasons; regulators and courts read it in market-conduct exams and bad-faith suits, so notes are never edited after entry.

### Reserve

Canonical concept: [Reserve](../model/subjects/coverage/loss-event/reserve.md).

The case reserve per exposure and cost category (loss, and expense split into defense and cost containment and adjusting and other); incurred equals paid plus outstanding and feeds loss ratios and loss development.

### Reserve Transaction

Canonical concept: [Reserve Transaction](../model/subjects/coverage/loss-event/reserve-transaction.md).

Every change to a reserve, including the erosion each payment causes; changes above the handler's authority wait for approval, and the sequence is what incurred-loss reports are built from.

### Authority Limit

Canonical concept: [Authority Limit](../model/subjects/coverage/loss-event/authority-limit.md).

The reserve, payment and settlement amounts each adjuster (and the binding amounts each underwriter) may commit; anything above it is routed to someone with higher authority.

### Settlement

Canonical concept: [Claim Settlement](../model/subjects/coverage/loss-event/claim-settlement.md) (as Settlement).

The agreed amount for an exposure, net of deductible and prior payments, with the release; time-limited policy-limits demands and minor settlements carry deadlines and court approvals.

### Claim Payment

Canonical concept: [Disbursement](../model/subjects/finance/payment/disbursement.md) (as Claim Payment).

Indemnity and expense payments charged to an exposure and cost category; each erodes the reserve, names every party with an interest as payee, and can be voided or stopped, which restores the reserve.

### Recovery

Canonical concept: [Recovery](../model/subjects/coverage/loss-event/recovery.md).

Money coming back on a paid exposure (salvage, subrogation, contribution, deductible reimbursement); it reduces net incurred but never what may be paid, and the insured's deductible share is returned from it.

### Salvage

Canonical concept: [Salvage](../model/subjects/coverage/loss-event/salvage.md).

The total-loss vehicle or property the Insurer takes title to and sells; storage costs accrue daily, so the time from total loss to auction assignment is a key measure.

### Subrogation

Canonical concept: [Subrogation](../model/subjects/coverage/loss-event/subrogation.md).

Pursuit of the at-fault party or its insurer after paying the insured, by demand, inter-company arbitration or suit, against a statute-of-limitations date; it often recovers the insured's deductible too.

## Reinsurance concepts

### Reinsurance Contract

Canonical concept: [Reinsurance Contract](../model/subjects/coverage/reinsurance-contract/reinsurance-contract.md).

Treaties and facultative certificates, each risks-attaching or losses-occurring; the attachment basis decides which contract year a policy or a loss falls in.

### Reinsurance Coverage

Canonical concept: [Reinsurance Coverage](../model/subjects/coverage/reinsurance-contract/reinsurance-coverage.md).

The layer or share (quota share percentage, excess-of-loss retention and limit, reinstatements) that cessions and recoveries are computed from.

### Cession

Canonical concept: [Cession](../model/subjects/coverage/reinsurance-contract/cession.md).

The ceded share of each policy's premium and each claim's loss under a reinsurance coverage; ceded amounts are reported to reinsurers on bordereaux and reconciled to gross.

### Reinsurance Claim

Canonical concept: [Reinsurance Claim](../model/subjects/coverage/reinsurance-contract/reinsurance-claim.md).

Notice and recovery billing to the reinsurer when a claim or catastrophe exceeds the retention; notice thresholds come from each contract.

## Concepts applications typically add

Not in the canonical model: needed by some insurance businesses only, or nothing an application could not define itself. An application adds them in its own Specs, specializing the canonical concept named.

- **Premium Audit**: the post-term audit of payroll, sales or other auditable exposure, with its schedule, auditor and non-compliance charge; specializes [Work Effort](../model/subjects/work/work-effort/work-effort.md), and its result is an audit [Policy Transaction](../model/subjects/coverage/policy/policy-transaction.md).
- **Rate Table**: the base rates and factor tables of one Rating Plan version; part of [Rating Plan](../model/subjects/coverage/insurance-product/rating-plan.md).
- **Regulatory Filing**: a rate, rule or form filing with a jurisdiction, with its objections, approval and effective dates; specializes [Case](../model/subjects/case/case/case.md), and approves [Policy Form](../model/subjects/coverage/insurance-product/policy-form.md) and [Rating Plan](../model/subjects/coverage/insurance-product/rating-plan.md) versions.
- **Producer Appointment**: the writing company's appointment of a licensed producer for a jurisdiction and lines; specializes [Authorization](../model/subjects/case/decision/authorization.md). The license itself is a [Qualification](../model/subjects/workforce/worker/qualification.md).
- **Distribution Agreement**: the agency or broker agreement with its commission schedule and binding authority; specializes [Agreement](../model/subjects/agreement/agreement/agreement.md).
- **Statistical Code**: the statistical-plan and annual-statement codes (line, subline, class, territory) assigned to coverages and transactions; specializes [Classification Assignment](../model/subjects/classification/classification/classification-assignment.md).
- **Portfolio**: a grouping of policies for treaty cession, portfolio transfer or management reporting; specializes [Classification](../model/subjects/classification/classification/classification.md).
- **Catastrophe Event**: a declared catastrophe that groups Loss Events by catastrophe code, with its event-level response and reserves; specializes [Incident](../model/subjects/case/case/incident.md).
- **Litigation**: a suit on a claim, with court, docket, defense counsel, trial dates and the defense and cost containment expense it drives; specializes [Dispute](../model/subjects/case/case/dispute.md).
- **Fraud Referral**: a referral to the special investigation unit, with indicators, findings and the report to the jurisdiction's fraud bureau; specializes [Case](../model/subjects/case/case/case.md).
- **Coverage Position Letter**: a reservation-of-rights or denial letter citing policy provisions; specializes [Communication](../model/subjects/document/evidence/communication.md).
- **Vendor Assignment**: an assignment of an appraiser, repair shop, independent adjuster or defense counsel to an exposure; specializes [Assignment](../model/subjects/work/work-effort/assignment.md).
- **Certificate of Insurance**: evidence of coverage issued to a certificate holder (commonly on ACORD 25); specializes [Communication](../model/subjects/document/evidence/communication.md).
- **Financial Posting**: the general-ledger entries generated from premium, reserve, payment and recovery transactions; specializes [Journal Entry](../model/subjects/accounting/journal-entry/journal-entry.md).
- **Actuarial Measure**: loss ratios, loss development triangles and IBNR estimates by line and accident year; specializes [Measure](../model/subjects/measurement/measure/measure.md).

## Relationship model

See [canonical relationship model](behavior/insurance.md#relationship-model).

## Lifecycle models

See [canonical lifecycle models](behavior/insurance.md#lifecycle-models).

## Business events

See [canonical business events](behavior/insurance.md#business-events).

## Baseline business and integrity rules

See [canonical baseline business and integrity rules](behavior/insurance.md#baseline-business-and-integrity-rules).

## AI modeling questions

1. Which insurance lines are in scope: property, casualty, auto, liability, health, life, disability, travel, specialty, or another line? **Default:** one family of lines (personal or commercial property and casualty) — the policy, premium and claim concepts hold across lines, but coverage definitions, rating and claim exposures differ enough that each added line is a scoping decision.
2. Is the organization an Insurer, managing general agent, broker, third-party administrator, reinsurer, or a combination? **Default:** an Insurer with independent agents — a broker or agency needs the policy as reported by carriers rather than as the system of record, and a third-party administrator handles claims under someone else's authority limits.
3. Which jurisdictions, legal entities, currencies, languages, and regulatory regimes apply? **Default:** several writing companies and several states or provinces, one currency — jurisdiction drives filed rates and forms, notice periods, claim deadlines and statutory reporting, so it is an attribute of every policy and claim from the start.
4. Are Product, Product Version, Offering, Policy Form, Coverage Definition, and Rating Plan independently governed? **Default:** yes, each versioned with its own filing and effective dates per jurisdiction — rates are revised far more often than forms.
5. How are quotes generated, compared, referred, accepted, and expired? **Default:** rated on request, valid 30 days, referred when a rule or authority limit is exceeded, re-rated if bound after expiry or for another effective date.
6. Which Application questions, documents, inspections, external data, and disclosures are required? **Default:** the line's standard application questions plus motor-vehicle reports or property data at quote, inspections after binding as binding conditions — keep the source and date of all external data.
7. Which underwriting rules are automated and which require authority-based human decisions? **Default:** eligibility and pricing automated; anything above the producer's binding authority or an underwriter's [Authority Limit](../model/subjects/coverage/loss-event/authority-limit.md) referred, with the decision and reason recorded.
8. What Party roles exist on a Policy and a Claim, and may one Party perform several roles? **Default:** one Party record per person or organization, with roles per policy and claim (named insured, driver, claimant, attorney, vendor) — one party is often insured on one claim and claimant on another.
9. Which insured Objects and risk characteristics are needed for each line of business? **Default:** only those the rating plan, eligibility rules and claim valuation use (for auto: vehicle identification number, symbol, garaging territory, use).
10. Which Policy Transactions are supported, and how are effective-dated versions preserved? **Default:** new business, change, renewal, cancellation, reinstatement, rewrite, non-renewal, audit and reversal, each producing a new policy version from its effective date; nothing issued is edited.
11. How are premium, tax, fees, installments, commission, refunds, and cancellations calculated? **Default:** premium pro rata by day; taxes and fees beside premium; commission on written premium; insurer cancellations pro rata, insured requests short rate where the policy says so; minimum earned premium on commercial lines.
12. What constitutes a Loss Event and how may it create several Claims? **Default:** one occurrence with date, cause and location; one claim per policy involved, and exposures per claimant and coverage within it.
13. Which Claim Exposures, reserves, authority limits, assignments, and service providers are required? **Default:** exposures per claimant and coverage, reserves per exposure for loss and two expense categories, authority limits per person and line for reserve, payment and settlement, and vendor assignments for appraisal and defense.
14. How are coverage, liability, causation, damage, fraud, litigation, and settlement evaluated? **Default:** as Claim Assessments per exposure (coverage, liability percentage, damages), with fraud referral and litigation as separate cases linked to the claim, never as claim statuses.
15. Which payments, salvage, subrogation, contribution, and other recoveries are supported? **Default:** indemnity and expense payments with void and stop-payment; salvage and subrogation as recoveries; contribution between insurers only where the lines commonly share losses.
16. Is reinsurance facultative, treaty, proportional, excess-of-loss, or a combination? **Default:** quota share or per-risk excess treaties plus a catastrophe excess treaty, with facultative certificates for large risks.
17. Which operational, actuarial, regulatory, and financial measures must be retained? **Default:** written, earned and unearned premium, paid, outstanding and incurred loss and expense by line, state and accident year, and claim counts — enough for statutory statements and loss development.
18. What evidence must remain immutable and auditable? **Default:** issued policy versions, premium and reserve transactions, payments, assessments, claim notes, and coverage letters — corrected only by reversal or supersession, because market-conduct exams and bad-faith suits read them.
19. Is a renewal a new Policy or a new Policy Period of the same Policy? **Default:** a new Policy Period of the same Policy number — choose a new Policy when renewal moves to another writing company or product; keep the link to the prior term either way.
20. How are out-of-sequence changes handled? **Default:** later-effective issued transactions are reapplied automatically and re-rated, with conflicts referred to a processor — never by reversing and re-entering by hand.
21. Which cancellation bases and notice periods apply? **Default:** flat, pro rata and short rate as the policy provides, with a jurisdiction table of notice days for nonpayment, underwriting cancellation and non-renewal — the notice must reach every additional interest.
22. Can a payment exceed the outstanding reserve? **Default:** no — the reserve is increased first, within the payer's reserve authority; a payment marked final closes the reserve to zero.
23. How are recoveries shared with the insured's deductible? **Default:** as the jurisdiction requires, commonly making the insured whole for the deductible before the Insurer keeps any subrogation recovery.
24. Are coverages written on an occurrence or a claims-made basis? **Default:** occurrence for property, auto and general liability; claims-made with a retroactive date and extended reporting period for professional and management liability.
25. Which statistical plans and statutory reports apply? **Default:** the annual statement lines and the statistical plan of each state, with accident year taken from the loss date — code every coverage before the first transaction rather than at month end.
26. Which claim-handling deadlines apply? **Default:** a jurisdiction table of days to acknowledge, to request proof of loss and to accept or deny, applied when the claim is reported and monitored on every open claim.
27. Must payees be tax reported? **Default:** in the US, yes for payments to attorneys and medical providers (information returns) — collect the payee's taxpayer identification before the first reportable payment.

## MDE modeling guidance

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

### Policy Equals Product

A Product defines reusable protection; a Policy is one effective-dated Agreement issued to particular Parties and risks.

### Coverage as a Checkbox

Coverage has terms, limits, deductibles, exclusions, effective dates, forms, insured interests, and behavior. A Boolean cannot explain contractual protection.

### Term Equals Transaction

A Policy Period is the term premium is written for; a Policy Transaction is a dated change within it. Putting a transaction effective date on the term, or a term on each change, makes out-of-sequence changes and earned premium impossible to compute.

### One Claim, One Amount

Claims commonly contain several Exposures, assessments, reserves, settlements, payments, expenses, and recoveries.

### Claim Status as Everything

Claim, Exposure, coverage position, Reserve, Settlement, Payment, litigation, fraud review, and recovery require independent states.

### Current Policy Reconstructs Historical Coverage

Endorsements and renewals change the contract. Claim decisions must use the contractual version effective for the Loss.

### Reserve Equals Payment

A Reserve estimates expected future cost; a Payment settles an approved obligation. They serve different operational and financial purposes.

### Reserve as a Status Machine

A reserve is a running balance changed by transactions, not a document that moves from proposed to approved to closed. Approval belongs to each Reserve Transaction.

### Recoveries Net Against Payments

Salvage and subrogation are inbound receipts. Netting them against payments understates paid loss, overstates what may still be paid, and breaks reinsurance and statistical reporting.

### User Equals Adjuster or Underwriter

Authenticated identity is not the business role, assignment, authority, license, or employment relationship.

### Rules Hidden in Rating or Claim Code

Opaque code without durable rule, version, source, and decision evidence prevents review, explanation, and reliable change.

## Physical mapping examples

| Logical name | Example physical name |
|---|---|
| Product Version | `product_version` |
| Coverage Definition | `coverage_definition` |
| Insurance Application | `insurance_application` |
| Underwriting Case | `underwriting_case` |
| Underwriting Decision | `underwriting_decision` |
| Policy Period | `policy_period` |
| Policy Party | `policy_party` |
| Policy Transaction | `policy_transaction` |
| Claim Exposure | `claim_exposure` |
| Claim Assessment | `claim_assessment` |
| Reserve Transaction | `reserve_transaction` |
| Claim Payment | `claim_payment` |
| Reinsurance Contract | `reinsurance_contract` |

Logical names remain authoritative. Technology-stack and line-of-business rules generate physical names only after the logical model is accepted.

## Candidate capabilities and use cases

Use cases are canonical requirements of the [Insurance Coverage and Claims](../model/subjects/coverage/README.md) subject ([index](../model/subjects/coverage/use-cases/README.md)). The first vertical slice runs from the loss to the money:

1. [Report Loss](../model/subjects/coverage/use-cases/report-loss.md): record the first notice of loss.
2. [Open Claim](../model/subjects/coverage/use-cases/open-claim.md): verify the policy for the loss date, set up exposures and reserves, assign the adjuster.
3. [Determine Coverage](../model/subjects/coverage/use-cases/determine-coverage.md): accept, reserve rights, or deny each exposure.
4. [Change Reserve](../model/subjects/coverage/use-cases/change-reserve.md): establish or change a reserve within authority.
5. [Approve Settlement](../model/subjects/coverage/use-cases/approve-settlement.md): authorize, offer and record acceptance of a settlement.
6. [Issue Claim Payment](../model/subjects/coverage/use-cases/issue-claim-payment.md): pay indemnity or expense against an exposure, eroding its reserve.
7. [Pursue Recovery](../model/subjects/coverage/use-cases/pursue-recovery.md): pursue salvage or subrogation and apply receipts.
8. [Issue Endorsement](../model/subjects/coverage/use-cases/issue-endorsement.md): change a policy midterm, including out-of-sequence changes.

Further candidates, not yet written: Configure Product Version, Generate Quote, Submit Application, Make Underwriting Decision, Bind Policy, Renew Policy, Cancel Policy, Reinstate Policy, Conduct Premium Audit, and Submit Reinsurance Claim. Application-specific UI, architecture, and executable tests belong in the consuming application.

## Canonical model bindings

This pattern selects and connects concepts in the [coherent model](../model/README.md). The sections below are views of those definitions. Follow the canonical business definitions for relationships, roles, lifecycles, events, and rules; use the variant guidance here to select the relevant detail.

| Source term | Canonical concept | Subject |
|---|---|---|
| Customer | [Customer](../model/subjects/party/party/customer.md) | [Parties and Roles](../model/subjects/party/README.md) |
| Insurer | [Insurer](../model/subjects/party/party/party-role.md) | [Parties and Roles](../model/subjects/party/README.md) |
| Producer | [Producer](../model/subjects/party/party/party-role.md) | [Parties and Roles](../model/subjects/party/README.md) |
| Applicant | [Applicant](../model/subjects/party/party/party-role.md) | [Parties and Roles](../model/subjects/party/README.md) |
| Insurance Product | [Insurance Product](../model/subjects/coverage/insurance-product/insurance-product.md) | [Insurance Coverage and Claims](../model/subjects/coverage/README.md) |
| Product Version | [Product Version](../model/subjects/product/product/product-version.md) | [Products, Offerings, and Prices](../model/subjects/product/README.md) |
| Insurance Offering | [Insurance Offering](../model/subjects/product/offering/offering.md) | [Products, Offerings, and Prices](../model/subjects/product/README.md) |
| Coverage Definition | [Coverage Definition](../model/subjects/coverage/insurance-product/coverage-definition.md) | [Insurance Coverage and Claims](../model/subjects/coverage/README.md) |
| Policy Form | [Policy Form](../model/subjects/coverage/insurance-product/policy-form.md) | [Insurance Coverage and Claims](../model/subjects/coverage/README.md) |
| Rating Plan | [Rating Plan](../model/subjects/coverage/insurance-product/rating-plan.md) | [Insurance Coverage and Claims](../model/subjects/coverage/README.md) |
| Rating Factor | [Rating Factor](../model/subjects/coverage/insurance-product/rating-factor.md) | [Insurance Coverage and Claims](../model/subjects/coverage/README.md) |
| Quote | [Quote](../model/subjects/request/quote/quote.md) | [Requests, Quotes, and Orders](../model/subjects/request/README.md) |
| Quote Option | [Quote Option](../model/subjects/coverage/underwriting-case/quote-option.md) | [Insurance Coverage and Claims](../model/subjects/coverage/README.md) |
| Insurance Application | [Insurance Application](../model/subjects/request/request/application.md) | [Requests, Quotes, and Orders](../model/subjects/request/README.md) |
| Application Answer | [Application Answer](../model/subjects/request/request/application-answer.md) | [Requests, Quotes, and Orders](../model/subjects/request/README.md) |
| Risk Item | [Risk Item](../model/subjects/coverage/underwriting-case/risk-item.md) | [Insurance Coverage and Claims](../model/subjects/coverage/README.md) |
| Underwriting Case | [Underwriting Case](../model/subjects/coverage/underwriting-case/underwriting-case.md) | [Insurance Coverage and Claims](../model/subjects/coverage/README.md) |
| Underwriting Requirement | [Underwriting Requirement](../model/subjects/coverage/underwriting-case/underwriting-requirement.md) | [Insurance Coverage and Claims](../model/subjects/coverage/README.md) |
| Underwriting Decision | [Underwriting Decision](../model/subjects/case/decision/decision.md) | [Cases and Decisions](../model/subjects/case/README.md) |
| Policy | [Policy](../model/subjects/coverage/policy/policy.md) | [Insurance Coverage and Claims](../model/subjects/coverage/README.md) |
| Policy Period | [Policy Period](../model/subjects/coverage/policy/policy-period.md) | [Insurance Coverage and Claims](../model/subjects/coverage/README.md) |
| Policy Party | [Policy Party](../model/subjects/agreement/agreement/agreement-role.md) | [Agreements and Entitlements](../model/subjects/agreement/README.md) |
| Coverage | [Coverage](../model/subjects/coverage/coverage/coverage.md) | [Insurance Coverage and Claims](../model/subjects/coverage/README.md) |
| Coverage Term | [Coverage Term](../model/subjects/coverage/policy/coverage-term.md) | [Insurance Coverage and Claims](../model/subjects/coverage/README.md) |
| Exclusion | [Exclusion](../model/subjects/coverage/policy/exclusion.md) | [Insurance Coverage and Claims](../model/subjects/coverage/README.md) |
| Insured Object | [Insured Object](../model/subjects/coverage/policy/insured-object.md) | [Insurance Coverage and Claims](../model/subjects/coverage/README.md) |
| Policy Transaction | [Policy Transaction](../model/subjects/coverage/policy/policy-transaction.md) | [Insurance Coverage and Claims](../model/subjects/coverage/README.md) |
| Endorsement | [Endorsement](../model/subjects/coverage/policy/endorsement.md) | [Insurance Coverage and Claims](../model/subjects/coverage/README.md) |
| Premium | [Premium](../model/subjects/coverage/premium/premium.md) | [Insurance Coverage and Claims](../model/subjects/coverage/README.md) |
| Premium Transaction | [Premium Transaction](../model/subjects/coverage/premium/premium-transaction.md) | [Insurance Coverage and Claims](../model/subjects/coverage/README.md) |
| Billing Account | [Billing Account](../model/subjects/finance/invoice/billing-account.md) | [Billing and Payments](../model/subjects/finance/README.md) |
| Invoice | [Invoice](../model/subjects/finance/invoice/invoice.md) | [Billing and Payments](../model/subjects/finance/README.md) |
| Payment | [Payment](../model/subjects/finance/payment/payment.md) | [Billing and Payments](../model/subjects/finance/README.md) |
| Commission | [Commission](../model/subjects/finance/invoice/commission.md) | [Billing and Payments](../model/subjects/finance/README.md) |
| Loss Event | [Loss Event](../model/subjects/coverage/loss-event/loss-event.md) | [Insurance Coverage and Claims](../model/subjects/coverage/README.md) |
| Claim | [Claim](../model/subjects/coverage/coverage/insurance-claim.md) | [Insurance Coverage and Claims](../model/subjects/coverage/README.md) |
| Claim Party | [Claim Party](../model/subjects/party/party/party-role.md) | [Parties and Roles](../model/subjects/party/README.md) |
| Claim Exposure | [Claim Exposure](../model/subjects/coverage/loss-event/claim-exposure.md) | [Insurance Coverage and Claims](../model/subjects/coverage/README.md) |
| Claim Assignment | [Claim Assignment](../model/subjects/work/work-effort/assignment.md) | [Work and Projects](../model/subjects/work/README.md) |
| Claim Assessment | [Claim Assessment](../model/subjects/coverage/coverage/claim-assessment.md) | [Insurance Coverage and Claims](../model/subjects/coverage/README.md) |
| Evidence Item | [Evidence Item](../model/subjects/document/evidence/evidence.md) | [Documents and Evidence](../model/subjects/document/README.md) |
| Claim Note | [Claim Note](../model/subjects/document/evidence/note.md) | [Documents and Evidence](../model/subjects/document/README.md) |
| Reserve | [Reserve](../model/subjects/coverage/loss-event/reserve.md) | [Insurance Coverage and Claims](../model/subjects/coverage/README.md) |
| Reserve Transaction | [Reserve Transaction](../model/subjects/coverage/loss-event/reserve-transaction.md) | [Insurance Coverage and Claims](../model/subjects/coverage/README.md) |
| Authority Limit | [Authority Limit](../model/subjects/coverage/loss-event/authority-limit.md) | [Insurance Coverage and Claims](../model/subjects/coverage/README.md) |
| Settlement | [Settlement](../model/subjects/coverage/loss-event/claim-settlement.md) | [Insurance Coverage and Claims](../model/subjects/coverage/README.md) |
| Claim Payment | [Claim Payment](../model/subjects/finance/payment/disbursement.md) | [Billing and Payments](../model/subjects/finance/README.md) |
| Recovery | [Recovery](../model/subjects/coverage/loss-event/recovery.md) | [Insurance Coverage and Claims](../model/subjects/coverage/README.md) |
| Salvage | [Salvage](../model/subjects/coverage/loss-event/salvage.md) | [Insurance Coverage and Claims](../model/subjects/coverage/README.md) |
| Subrogation | [Subrogation](../model/subjects/coverage/loss-event/subrogation.md) | [Insurance Coverage and Claims](../model/subjects/coverage/README.md) |
| Reinsurance Contract | [Reinsurance Contract](../model/subjects/coverage/reinsurance-contract/reinsurance-contract.md) | [Insurance Coverage and Claims](../model/subjects/coverage/README.md) |
| Reinsurance Coverage | [Reinsurance Coverage](../model/subjects/coverage/reinsurance-contract/reinsurance-coverage.md) | [Insurance Coverage and Claims](../model/subjects/coverage/README.md) |
| Cession | [Cession](../model/subjects/coverage/reinsurance-contract/cession.md) | [Insurance Coverage and Claims](../model/subjects/coverage/README.md) |
| Reinsurance Claim | [Reinsurance Claim](../model/subjects/coverage/reinsurance-contract/reinsurance-claim.md) | [Insurance Coverage and Claims](../model/subjects/coverage/README.md) |
