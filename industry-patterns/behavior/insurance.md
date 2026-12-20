---
type: industry-behavior
title: "Insurance: behavior"
description: "The roles, relationships, lifecycles, business events and baseline rules of insurance, linking to the definitions in the model."
---

# Insurance Model Pattern: business definitions

This page is the overview of insurance behavior. The rules, lifecycles and operations themselves live on the canonical concept pages in [Insurance Coverage and Claims](../../model/subjects/coverage/README.md), linked below; the [industry pattern](../insurance.md) supplies context, variants, selection guidance, and modeling questions. Applications select and specialize these requirements and define their own architecture.

Relationships retain their source expressions and original cardinalities; consult [the manifest](../../model/model.json) and [semantic review](../../model/integration-review.md) before interpreting unresolved compound endpoints. Lifecycle descriptions are business guidance, not implementation state machines.

## Insurance roles

| Role | Meaning |
|---|---|
| Insurer | Party accepting insurance risk and issuing the Policy (the writing company). |
| Applicant | Party seeking insurance and supplying underwriting information. |
| Policyholder | Party that owns or controls the Policy (the first named insured). |
| Named Insured | Party explicitly granted insured status by the Policy. |
| Additional Insured | Party receiving defined protection without being the primary Policyholder. |
| Additional Interest | Mortgagee, loss payee or lienholder with a financial interest in an Insured Object; named on payments and notified of cancellation. |
| Beneficiary | Party entitled to receive a benefit under defined conditions. |
| Producer | Agent, broker, or other intermediary distributing or servicing insurance; licensed and appointed. |
| Underwriter | Role evaluating risk and deciding whether and on what terms to insure it, within an [Authority Limit](../../model/subjects/coverage/loss-event/authority-limit.md). |
| Policy Service Representative | Role processing policy changes, cancellations and reinstatements within delegated authority. |
| First Notice of Loss Representative | Role recording a reported loss and its first facts. |
| Claimant | Party seeking compensation or another benefit. |
| Claim Adjuster | Role investigating, evaluating, reserving and settling claim exposures within an Authority Limit. |
| Claims Supervisor | Role approving reserve changes, payments and settlements above an adjuster's authority. |
| Recovery Specialist | Role pursuing salvage and subrogation. |
| Service Provider | Repairer, medical provider, appraiser, independent adjuster, investigator, defense counsel, or other claim participant. |
| Reinsurer | Party accepting a portion of an Insurer's risk. |

Rule: Party identity is independent of role. One Party may perform several roles, and roles may change over time or by Policy and Claim.

## Relationship model

| Source | Relationship | Target | Cardinality |
|---|---|---|---|
| Insurer | defines | Insurance Product | 1:M |
| Insurance Product | has | Product Version | 1:M |
| Product Version | contains | Coverage Definition | 1:M |
| Insurance Offering | makes available | Product Version | M:1 |
| Quote | contains | Quote Option | 1:M |
| Quote Option | proposes | Coverage | 1:M |
| Applicant | submits | Insurance Application | 1:M |
| Insurance Application | describes | Risk Item | 1:M |
| Underwriting Case | evaluates | Insurance Application, Quote, or Policy Transaction (exactly one) | M:0..1 each |
| Underwriting Case | contains | Underwriting Requirement | 1:M |
| Underwriting Case | produces | Underwriting Decision | 1:M |
| Quote Option | is bound as | Policy | 1:0..1 |
| Insurance Application | produces | Policy | 1:0..1 |
| Policy | contains | Policy Period | 1:M |
| Policy | has | Policy Party | 1:M |
| Policy | covers | Insured Object | M:M through Coverage |
| Policy | contains | Coverage | 1:M |
| Coverage | derives from | Coverage Definition | M:1 |
| Coverage | has | Coverage Term | 1:M |
| Coverage | is subject to | Exclusion | 1:M |
| Coverage | protects | Insured Object | M:0..1 |
| Policy | changes through | Policy Transaction | 1:M |
| Policy Transaction | applies to | Policy Period | M:1 |
| Policy Transaction | may create | Endorsement | 1:0..M |
| Endorsement | uses | Policy Form | M:1 |
| Policy Transaction | produces | Premium Transaction | 1:M |
| Premium Transaction | changes | Premium | M:1 |
| Coverage | produces | Premium | 1:M |
| Policy Period | accumulates | Premium | 1:M |
| Billing Account | bills | Policy | 1:M |
| Billing Account | receives | Invoice | 1:M |
| Billing Account | receives | Payment | 1:M |
| Producer | earns | Commission | 1:M |
| Loss Event | gives rise to | Claim | 1:M |
| Policy | responds to | Claim | 1:M |
| Claim | has | Claim Party | 1:M |
| Claim | contains | Claim Exposure | 1:M |
| Claim Exposure | is claimed by | Claim Party | M:1 |
| Claim Exposure | evaluates | Coverage | M:1 |
| Claim or Exposure | receives | Claim Assignment | 1:M |
| Claim Exposure | receives | Claim Assessment | 1:M |
| Claim | contains | Evidence Item | 1:M |
| Claim | contains | Claim Note | 1:M |
| Claim Exposure | has | Reserve (one per cost category) | 1:M |
| Reserve | changes through | Reserve Transaction | 1:M |
| Claim Exposure | resolves through | Settlement | 1:M |
| Claim Settlement | produces | Claim Payment | 1:M |
| Claim Exposure | is charged with | Claim Payment | 1:M |
| Claim Payment | draws down through | Reserve Transaction | 1:M |
| Claim | may produce | Recovery (Salvage, Subrogation) | 1:M |
| Recovery | is credited to | Claim Exposure | M:1 |
| Reinsurance Contract | contains | Reinsurance Coverage | 1:M |
| Policy | allocates through | Cession | 1:M |
| Reinsurance Coverage | receives | Cession | 1:M |
| Claim | may produce | Reinsurance Claim | 1:M |

```mermaid
erDiagram
    INSURER ||--o{ INSURANCE_PRODUCT : defines
    INSURANCE_PRODUCT ||--o{ PRODUCT_VERSION : versions
    PRODUCT_VERSION ||--o{ COVERAGE_DEFINITION : offers
    APPLICANT ||--o{ INSURANCE_APPLICATION : submits
    INSURANCE_APPLICATION ||--o{ RISK_ITEM : describes
    UNDERWRITING_CASE ||--o{ UNDERWRITING_REQUIREMENT : requires
    UNDERWRITING_CASE ||--o{ UNDERWRITING_DECISION : decides
    QUOTE_OPTION |o--o| POLICY : bound_as
    POLICY ||--o{ POLICY_PERIOD : contains
    POLICY ||--o{ POLICY_PARTY : involves
    POLICY ||--o{ COVERAGE : contains
    COVERAGE_DEFINITION ||--o{ COVERAGE : instantiated_as
    INSURED_OBJECT |o--o{ COVERAGE : protected_by
    COVERAGE ||--o{ COVERAGE_TERM : has
    POLICY ||--o{ POLICY_TRANSACTION : changes_through
    POLICY_PERIOD ||--o{ POLICY_TRANSACTION : within
    POLICY_TRANSACTION ||--o{ PREMIUM_TRANSACTION : produces
    PREMIUM ||--o{ PREMIUM_TRANSACTION : changed_by
    COVERAGE ||--o{ PREMIUM : produces
    POLICY ||--o{ CLAIM : responds_to
    LOSS_EVENT ||--o{ CLAIM : causes
    CLAIM ||--o{ CLAIM_PARTY : involves
    CLAIM ||--o{ CLAIM_EXPOSURE : contains
    COVERAGE ||--o{ CLAIM_EXPOSURE : evaluated_by
    CLAIM_EXPOSURE ||--o{ CLAIM_ASSESSMENT : assessed_by
    CLAIM_EXPOSURE ||--o{ RESERVE : reserved_by
    RESERVE ||--o{ RESERVE_TRANSACTION : changed_by
    CLAIM_EXPOSURE ||--o{ SETTLEMENT : resolved_by
    SETTLEMENT ||--o{ CLAIM_PAYMENT : paid_by
    CLAIM_PAYMENT ||--o{ RESERVE_TRANSACTION : erodes
    CLAIM_EXPOSURE ||--o{ RECOVERY : credited_by
```

The Policy covers its Insured Objects through its Coverages: there is no direct Policy-to-Insured-Object ownership.

## Lifecycle models

Each lifecycle is defined on its concept page; this section shows which states the business tracks and how they relate.

| Concept | States the business tracks | Detail |
|---|---|---|
| Quote | Draft → Rated → Offered → Accepted; Referred, Declined, Expired, Withdrawn, Superseded | [Quote Option](../../model/subjects/coverage/underwriting-case/quote-option.md) |
| Insurance application | Draft → Submitted → In Review → Decision Made (Accepted, Accepted with Conditions, Declined, Withdrawn) | [Underwriting Case](../../model/subjects/coverage/underwriting-case/underwriting-case.md) |
| Policy | Bound → Issued → Pending Cancellation → Cancelled → Reinstated; Renewed; Non-Renewed → Expired; Rewritten | [Policy](../../model/subjects/coverage/policy/policy.md) |
| Policy Period (term) | Bound → In Force → Expired or Cancelled | [Policy Period](../../model/subjects/coverage/policy/policy-period.md) |
| Policy Transaction | Draft → Quoted → Issued → Reversed; Withdrawn | [Policy Transaction](../../model/subjects/coverage/policy/policy-transaction.md) |
| Claim | Reported → Open → Closed → Reopened | [Insurance Claim](../../model/subjects/coverage/coverage/insurance-claim.md) |
| Claim Exposure, handling | Open → Closed → Reopened | [Claim Exposure](../../model/subjects/coverage/loss-event/claim-exposure.md) |
| Claim Exposure, coverage position | Pending → Accepted, Reserved Rights, Denied, Partially Denied | [Claim Exposure](../../model/subjects/coverage/loss-event/claim-exposure.md) |
| Reserve | a balance: Open → Closed → Reopened, changed only by Reserve Transactions | [Reserve](../../model/subjects/coverage/loss-event/reserve.md) |
| Reserve Transaction | Pending Approval → Approved or Rejected | [Reserve Transaction](../../model/subjects/coverage/loss-event/reserve-transaction.md) |
| Settlement | Proposed → Authorized → Offered → Accepted → Paid; Rejected, Withdrawn, Voided | [Claim Settlement](../../model/subjects/coverage/loss-event/claim-settlement.md) |
| Recovery | Identified → Pursuing → Recovered → Closed; Abandoned | [Recovery](../../model/subjects/coverage/loss-event/recovery.md), [Subrogation](../../model/subjects/coverage/loss-event/subrogation.md), [Salvage](../../model/subjects/coverage/loss-event/salvage.md) |

The claim status is not a summary of everything else. Coverage position, reserve, settlement, payment, litigation, fraud referral and recovery are separate dimensions with their own states; a claim can be Open with one exposure denied, another under reservation of rights, a suit pending and subrogation under way.

## Business events

- Quote Requested, Rated, Offered, Accepted, Declined, or Expired
- Application Submitted
- Underwriting Requirement Requested or Satisfied
- Underwriting Decision Made
- Policy Bound, Issued, Endorsed, Renewed, Cancelled, Reinstated, or Expired
- Policy Transaction Issued Out of Sequence (later transactions reapplied)
- Premium Written, Earned, Returned, or Audited
- Payment Received, Reversed, or Allocated
- Cancellation Notice Sent or Rescinded
- Loss Reported (first notice of loss)
- Claim Opened, Assigned, Closed, or Reopened
- Evidence Received
- Coverage Accepted, Reserved, or Denied
- Liability or Damage Assessed
- Reserve Established, Increased, Decreased, Eroded, or Closed
- Settlement Authorized, Offered, Accepted, or Voided
- Claim Payment Issued, Voided, or Stopped
- Fraud Referral Opened or Resolved
- Recovery Identified, Demanded, or Received
- Reinsurance Notice or Claim Submitted

## Baseline business and integrity rules

The rules are stated, testably, on the concept they govern. The main ones:

1. Binding requires a writing company, an effective product version, a licensed and appointed producer, and at least one coverage: [Policy](../../model/subjects/coverage/policy/policy.md) rules 1–2.
2. Forms and rates are used only where approved and effective: [Policy Form](../../model/subjects/coverage/insurance-product/policy-form.md), [Rating Plan](../../model/subjects/coverage/insurance-product/rating-plan.md).
3. Term and transaction are separate; every transaction has an effective date, a processed date and an accounting period; out-of-sequence changes reapply later transactions: [Policy Period](../../model/subjects/coverage/policy/policy-period.md), [Policy Transaction](../../model/subjects/coverage/policy/policy-transaction.md).
4. Cancellation bases (flat, pro rata, short rate), notice periods and reinstatement with or without lapse: [Policy](../../model/subjects/coverage/policy/policy.md) rules 4–7; return premium: [Premium](../../model/subjects/coverage/premium/premium.md).
5. Written, earned and unearned premium, and the premium ledger: [Premium](../../model/subjects/coverage/premium/premium.md), [Premium Transaction](../../model/subjects/coverage/premium/premium-transaction.md).
6. Coverage is verified on the loss date against the policy version in force then, including transactions processed later: [Insurance Claim](../../model/subjects/coverage/coverage/insurance-claim.md) rules 1–3.
7. Coverage is decided per exposure; denials and reservations of rights cite provisions in writing within the jurisdiction's deadline: [Claim Exposure](../../model/subjects/coverage/loss-event/claim-exposure.md).
8. Reserves are balances per exposure and cost category; incurred = paid + outstanding; payments erode outstanding and may not exceed it: [Reserve](../../model/subjects/coverage/loss-event/reserve.md), [Reserve Transaction](../../model/subjects/coverage/loss-event/reserve-transaction.md).
9. Reserve changes, payments, settlements and denials are made within the actor's [Authority Limit](../../model/subjects/coverage/loss-event/authority-limit.md); no one approves their own transaction.
10. Claim Payments cannot exceed the approved Settlement or payable amount net of prior payments, the deductible, and the remaining limit; recoveries are separate inbound transactions and do not reduce what may be paid: [Claim Settlement](../../model/subjects/coverage/loss-event/claim-settlement.md), [Coverage Term](../../model/subjects/coverage/policy/coverage-term.md), [Recovery](../../model/subjects/coverage/loss-event/recovery.md).
11. Payments name every party with an interest (mortgagee, lienholder, attorney): [Insured Object](../../model/subjects/coverage/policy/insured-object.md), [Claim Settlement](../../model/subjects/coverage/loss-event/claim-settlement.md).
12. Finalized claim evidence, assessments and decisions are corrected by supersession, not overwrite: [Claim Assessment](../../model/subjects/coverage/coverage/claim-assessment.md).
13. Duplicate claims are checked before opening: [Insurance Claim](../../model/subjects/coverage/coverage/insurance-claim.md) rule 4.
14. Salvage requires title before disposal; subrogation respects waivers and the statute of limitations, and shares recoveries with the insured's deductible: [Salvage](../../model/subjects/coverage/loss-event/salvage.md), [Subrogation](../../model/subjects/coverage/loss-event/subrogation.md).
15. Party access is governed by role, assignment, purpose, confidentiality, and minimum-necessary scope.
16. Premium, reserve, payment, recovery, commission and reinsurance amounts carry statistical codes and accounting periods and reconcile to their source transactions: [Premium Transaction](../../model/subjects/coverage/premium/premium-transaction.md), [Reserve](../../model/subjects/coverage/loss-event/reserve.md), [Cession](../../model/subjects/coverage/reinsurance-contract/cession.md).
