# Insurance Model Pattern

## Intent

Model insurers and intermediaries that define insurance products, evaluate risk, issue and maintain policies, collect premium, receive and investigate claims, determine coverage and liability, establish reserves, settle losses, recover amounts, and meet regulatory and financial obligations.

This pattern specializes the Cross-Industry Party, Role, Product, Offering, Agreement, Classification, Event, Status, Charge, Invoice, Payment, Work Effort, and Outcome concepts.

## Business overview

**Need/Risk → Product/Quote → Application → Underwriting → Policy/Coverage → Premium → Loss → Claim → Assessment → Reserve → Settlement/Recovery**

An Insurer defines Insurance Products and Offerings. An Applicant supplies risk information through an Application and may receive one or more Quotes. Underwriting evaluates the risk and makes an explainable decision. An accepted offer produces a Policy containing Coverages, terms, limits, deductibles, insured Parties, and insured Objects. Premium and billing obligations arise during the Policy period. A Loss Event may produce one or more Claims. Each Claim evaluates policy status, coverage, causation, liability, damages, fraud indicators, and required evidence. The Insurer establishes reserves, approves or denies covered amounts, makes payments, and may pursue recovery or subrogation.

## Pattern variants

### Simple

Use for a focused prototype or one line of business.

Core concepts: Customer; Insurance Product; Quote; Policy; Coverage; Insured Object; Premium; Claim; Claim Assessment; Claim Payment.

### Standard

Use as the default for an operational insurance application.

Adds: Insurer; Producer; Applicant; Application; Underwriting Case; Underwriting Decision; Policy Party; Policy Term; Coverage Term; Exclusion; Endorsement; Risk Item; Billing Account; Premium Transaction; Loss Event; Claim Party; Claim Exposure; Claim Assignment; Claim Note; Evidence Item; Reserve; Settlement; Recovery.

### Enterprise

Use for multiple legal entities, products, jurisdictions, distribution channels, complex claims, reinsurance, or regulated financial reporting.

Adds: Product Version; Rating Plan; Rating Factor; Rate Table; Distribution Agreement; Commission; Authority Limit; Portfolio; Catastrophe Event; Litigation; Fraud Referral; Salvage; Subrogation; Reinsurance Contract; Reinsurance Coverage; Cession; Reinsurance Claim; Regulatory Classification; Financial Posting; Actuarial Measure.

## Insurance roles

See [canonical insurance roles](behavior/insurance.md#insurance-roles).

## Product and offering concepts

### Insurance Product

Canonical concept: [Insurance Product](../model/subjects/coverage/insurance-product/insurance-product.md).

### Product Version

Canonical concept: [Product Version](../model/subjects/product/product/product-version.md).

### Insurance Offering

Canonical concept: [Offering](../model/subjects/product/offering/offering.md) (as Insurance Offering).

### Coverage Definition

Canonical concept: [Coverage Definition](../model/subjects/coverage/insurance-product/coverage-definition.md).

### Policy Form

Canonical concept: [Policy Form](../model/subjects/coverage/insurance-product/policy-form.md).

### Rating Plan

Canonical concept: [Rating Plan](../model/subjects/coverage/insurance-product/rating-plan.md).

### Rating Factor

Canonical concept: [Rating Factor](../model/subjects/coverage/insurance-product/rating-factor.md).

## Quote, application, and underwriting

### Quote

Canonical concept: [Quote](../model/subjects/request/quote/quote.md).

### Quote Option

Canonical concept: [Quote Option](../model/subjects/coverage/underwriting-case/quote-option.md).

### Insurance Application

Canonical concept: [Application](../model/subjects/request/request/application.md) (as Insurance Application).

### Application Answer

Canonical concept: [Application Answer](../model/subjects/request/request/application-answer.md).

### Risk Item

Canonical concept: [Risk Item](../model/subjects/coverage/underwriting-case/risk-item.md).

### Underwriting Case

Canonical concept: [Underwriting Case](../model/subjects/coverage/underwriting-case/underwriting-case.md).

### Underwriting Requirement

Canonical concept: [Underwriting Requirement](../model/subjects/coverage/underwriting-case/underwriting-requirement.md).

### Underwriting Decision

Canonical concept: [Decision](../model/subjects/case/decision/decision.md) (as Underwriting Decision).

## Policy and coverage concepts

### Policy

Canonical concept: [Policy](../model/subjects/coverage/policy/policy.md).

### Policy Period

Canonical concept: [Policy Period](../model/subjects/coverage/policy/policy-period.md).

### Policy Party

Canonical concept: [Agreement Role](../model/subjects/agreement/agreement/agreement-role.md) (as Policy Party).

### Coverage

Canonical concept: [Coverage](../model/subjects/coverage/coverage/coverage.md).

### Coverage Term

Canonical concept: [Coverage Term](../model/subjects/coverage/policy/coverage-term.md).

### Exclusion

Canonical concept: [Exclusion](../model/subjects/coverage/policy/exclusion.md).

### Insured Object

Canonical concept: [Insured Object](../model/subjects/coverage/policy/insured-object.md).

### Policy Transaction

Canonical concept: [Policy Transaction](../model/subjects/coverage/policy/policy-transaction.md).

### Endorsement

Canonical concept: [Endorsement](../model/subjects/coverage/policy/endorsement.md).

## Premium, billing, and commission

### Premium

Canonical concept: [Premium](../model/subjects/coverage/premium/premium.md).

### Premium Transaction

Canonical concept: [Premium Transaction](../model/subjects/coverage/premium/premium-transaction.md).

### Billing Account

Canonical concept: [Billing Account](../model/subjects/finance/invoice/billing-account.md).

### Invoice

Canonical concept: [Invoice](../model/subjects/finance/invoice/invoice.md).

### Payment

Canonical concept: [Payment](../model/subjects/finance/payment/payment.md).

### Commission

Canonical concept: [Commission](../model/subjects/finance/invoice/commission.md).

## Loss and claim concepts

### Loss Event

Canonical concept: [Loss Event](../model/subjects/coverage/loss-event/loss-event.md).

### Claim

Canonical concept: [Insurance Claim](../model/subjects/coverage/coverage/insurance-claim.md) (as Claim).

### Claim Party

Canonical concept: [Party Role](../model/subjects/party/party/party-role.md) (as Claim Party).

### Claim Exposure

Canonical concept: [Claim Exposure](../model/subjects/coverage/loss-event/claim-exposure.md).

### Claim Assignment

Canonical concept: [Assignment](../model/subjects/work/work-effort/assignment.md) (as Claim Assignment).

### Claim Assessment

Canonical concept: [Claim Assessment](../model/subjects/coverage/coverage/claim-assessment.md).

### Evidence Item

Canonical concept: [Evidence](../model/subjects/document/evidence/evidence.md) (as Evidence Item).

### Claim Note

Canonical concept: [Note](../model/subjects/document/evidence/note.md) (as Claim Note).

### Reserve

Canonical concept: [Reserve](../model/subjects/coverage/loss-event/reserve.md).

### Settlement

Canonical concept: [Claim Settlement](../model/subjects/coverage/loss-event/claim-settlement.md) (as Settlement).

### Claim Payment

Canonical concept: [Disbursement](../model/subjects/finance/payment/disbursement.md) (as Claim Payment).

### Recovery

Canonical concept: [Recovery](../model/subjects/coverage/loss-event/recovery.md).

## Reinsurance concepts

### Reinsurance Contract

Canonical concept: [Reinsurance Contract](../model/subjects/coverage/reinsurance-contract/reinsurance-contract.md).

### Reinsurance Coverage

Canonical concept: [Reinsurance Coverage](../model/subjects/coverage/reinsurance-contract/reinsurance-coverage.md).

### Cession

Canonical concept: [Cession](../model/subjects/coverage/reinsurance-contract/cession.md).

### Reinsurance Claim

Canonical concept: [Reinsurance Claim](../model/subjects/coverage/reinsurance-contract/reinsurance-claim.md).

## Relationship model

See [canonical relationship model](behavior/insurance.md#relationship-model).

## Lifecycle models

See [canonical lifecycle models](behavior/insurance.md#lifecycle-models).

## Business events

See [canonical business events](behavior/insurance.md#business-events).

## Baseline business and integrity rules

See [canonical baseline business and integrity rules](behavior/insurance.md#baseline-business-and-integrity-rules).

## AI modeling questions

1. Which insurance lines are in scope: property, casualty, auto, liability, health, life, disability, travel, specialty, or another line?
2. Is the organization an Insurer, managing general agent, broker, third-party administrator, reinsurer, or a combination?
3. Which jurisdictions, legal entities, currencies, languages, and regulatory regimes apply?
4. Are Product, Product Version, Offering, Policy Form, Coverage Definition, and Rating Plan independently governed?
5. How are quotes generated, compared, referred, accepted, and expired?
6. Which Application questions, documents, inspections, external data, and disclosures are required?
7. Which underwriting rules are automated and which require authority-based human decisions?
8. What Party roles exist on a Policy and a Claim, and may one Party perform several roles?
9. Which insured Objects and risk characteristics are needed for each line of business?
10. Which Policy Transactions are supported, and how are effective-dated versions preserved?
11. How are premium, tax, fees, installments, commission, refunds, and cancellations calculated?
12. What constitutes a Loss Event and how may it create several Claims?
13. Which Claim Exposures, reserves, authority limits, assignments, and service providers are required?
14. How are coverage, liability, causation, damage, fraud, litigation, and settlement evaluated?
15. Which payments, salvage, subrogation, contribution, and other recoveries are supported?
16. Is reinsurance facultative, treaty, proportional, excess-of-loss, or a combination?
17. Which operational, actuarial, regulatory, and financial measures must be retained?
18. What evidence must remain immutable and auditable?

## MDE modeling guidance

- Reuse Cross-Industry Party and Party Role; do not create separate identities for Customer, Applicant, Policyholder, Insured, Claimant, Producer, and Payee.
- Keep Insurance Product, Product Version, Offering, Quote, Application, Policy, Coverage, and Policy Transaction distinct.
- Treat the Policy as a versioned Agreement and preserve the exact contractual terms applicable at any effective date.
- Keep Loss Event, Claim, Claim Exposure, Claim Assessment, Reserve, Settlement, Payment, and Recovery as separate concepts and lifecycles.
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

### One Claim, One Amount

Claims commonly contain several Exposures, assessments, reserves, settlements, payments, expenses, and recoveries.

### Claim Status as Everything

Claim, Exposure, Reserve, Settlement, Payment, litigation, fraud review, and recovery require independent states.

### Current Policy Reconstructs Historical Coverage

Endorsements and renewals change the contract. Claim decisions must use the contractual version effective for the Loss.

### Reserve Equals Payment

A Reserve estimates expected future cost; a Payment settles an approved obligation. They serve different operational and financial purposes.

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
| Claim Payment | `claim_payment` |
| Reinsurance Contract | `reinsurance_contract` |

Logical names remain authoritative. Technology-stack and line-of-business rules generate physical names only after the logical model is accepted.

## Future behavioral expansion

Future behavior belongs in the canonical domain and references existing entities. Application-specific UI, architecture, and executable tests belong in the consuming application.

Expand the existing canonical domain with reusable capabilities, roles, rules, use cases, and workflows for Product Management, Quote and Application, Underwriting, Policy Administration, Billing, Claims, Recovery, and Reinsurance. Candidate actor-goal use cases include Configure Product Version, Generate Quote, Submit Application, Make Underwriting Decision, Bind Policy, Issue Endorsement, Renew Policy, Report Loss, Open Claim, Determine Coverage, Assess Claim Exposure, Establish Reserve, Approve Settlement, Issue Claim Payment, Pursue Recovery, and Submit Reinsurance Claim.

## Canonical model bindings

This pattern selects and connects concepts in the [coherent model](../model/README.md). The sections below are views of those definitions. Follow the canonical business definitions for relationships, roles, lifecycles, events, and rules; use the variant guidance here to select the relevant detail.

| Source term | Canonical concept | ABE |
|---|---|---|
| Insurance Product | [Insurance Product](../model/subjects/coverage/insurance-product/insurance-product.md) | [Insurance Product](../model/subjects/coverage/insurance-product/README.md) |
| Product Version | [Product Version](../model/subjects/product/product/product-version.md) | [Product](../model/subjects/product/product/README.md) |
| Insurance Offering | [Insurance Offering](../model/subjects/product/offering/offering.md) | [Offering](../model/subjects/product/offering/README.md) |
| Coverage Definition | [Coverage Definition](../model/subjects/coverage/insurance-product/coverage-definition.md) | [Insurance Product](../model/subjects/coverage/insurance-product/README.md) |
| Policy Form | [Policy Form](../model/subjects/coverage/insurance-product/policy-form.md) | [Insurance Product](../model/subjects/coverage/insurance-product/README.md) |
| Rating Plan | [Rating Plan](../model/subjects/coverage/insurance-product/rating-plan.md) | [Insurance Product](../model/subjects/coverage/insurance-product/README.md) |
| Rating Factor | [Rating Factor](../model/subjects/coverage/insurance-product/rating-factor.md) | [Insurance Product](../model/subjects/coverage/insurance-product/README.md) |
| Quote | [Quote](../model/subjects/request/quote/quote.md) | [Quote](../model/subjects/request/quote/README.md) |
| Quote Option | [Quote Option](../model/subjects/coverage/underwriting-case/quote-option.md) | [Underwriting Case](../model/subjects/coverage/underwriting-case/README.md) |
| Insurance Application | [Insurance Application](../model/subjects/request/request/application.md) | [Request](../model/subjects/request/request/README.md) |
| Application Answer | [Application Answer](../model/subjects/request/request/application-answer.md) | [Request](../model/subjects/request/request/README.md) |
| Risk Item | [Risk Item](../model/subjects/coverage/underwriting-case/risk-item.md) | [Underwriting Case](../model/subjects/coverage/underwriting-case/README.md) |
| Underwriting Case | [Underwriting Case](../model/subjects/coverage/underwriting-case/underwriting-case.md) | [Underwriting Case](../model/subjects/coverage/underwriting-case/README.md) |
| Underwriting Requirement | [Underwriting Requirement](../model/subjects/coverage/underwriting-case/underwriting-requirement.md) | [Underwriting Case](../model/subjects/coverage/underwriting-case/README.md) |
| Underwriting Decision | [Underwriting Decision](../model/subjects/case/decision/decision.md) | [Decision](../model/subjects/case/decision/README.md) |
| Policy | [Policy](../model/subjects/coverage/policy/policy.md) | [Policy](../model/subjects/coverage/policy/README.md) |
| Policy Period | [Policy Period](../model/subjects/coverage/policy/policy-period.md) | [Policy](../model/subjects/coverage/policy/README.md) |
| Policy Party | [Policy Party](../model/subjects/agreement/agreement/agreement-role.md) | [Agreement](../model/subjects/agreement/agreement/README.md) |
| Coverage | [Coverage](../model/subjects/coverage/coverage/coverage.md) | [Coverage](../model/subjects/coverage/coverage/README.md) |
| Coverage Term | [Coverage Term](../model/subjects/coverage/policy/coverage-term.md) | [Policy](../model/subjects/coverage/policy/README.md) |
| Exclusion | [Exclusion](../model/subjects/coverage/policy/exclusion.md) | [Policy](../model/subjects/coverage/policy/README.md) |
| Insured Object | [Insured Object](../model/subjects/coverage/policy/insured-object.md) | [Policy](../model/subjects/coverage/policy/README.md) |
| Policy Transaction | [Policy Transaction](../model/subjects/coverage/policy/policy-transaction.md) | [Policy](../model/subjects/coverage/policy/README.md) |
| Endorsement | [Endorsement](../model/subjects/coverage/policy/endorsement.md) | [Policy](../model/subjects/coverage/policy/README.md) |
| Premium | [Premium](../model/subjects/coverage/premium/premium.md) | [Premium](../model/subjects/coverage/premium/README.md) |
| Premium Transaction | [Premium Transaction](../model/subjects/coverage/premium/premium-transaction.md) | [Premium](../model/subjects/coverage/premium/README.md) |
| Billing Account | [Billing Account](../model/subjects/finance/invoice/billing-account.md) | [Invoice](../model/subjects/finance/invoice/README.md) |
| Invoice | [Invoice](../model/subjects/finance/invoice/invoice.md) | [Invoice](../model/subjects/finance/invoice/README.md) |
| Payment | [Payment](../model/subjects/finance/payment/payment.md) | [Payment](../model/subjects/finance/payment/README.md) |
| Commission | [Commission](../model/subjects/finance/invoice/commission.md) | [Invoice](../model/subjects/finance/invoice/README.md) |
| Loss Event | [Loss Event](../model/subjects/coverage/loss-event/loss-event.md) | [Loss Event](../model/subjects/coverage/loss-event/README.md) |
| Claim | [Claim](../model/subjects/coverage/coverage/insurance-claim.md) | [Coverage](../model/subjects/coverage/coverage/README.md) |
| Claim Party | [Claim Party](../model/subjects/party/party/party-role.md) | [Party](../model/subjects/party/party/README.md) |
| Claim Exposure | [Claim Exposure](../model/subjects/coverage/loss-event/claim-exposure.md) | [Loss Event](../model/subjects/coverage/loss-event/README.md) |
| Claim Assignment | [Claim Assignment](../model/subjects/work/work-effort/assignment.md) | [Work Effort](../model/subjects/work/work-effort/README.md) |
| Claim Assessment | [Claim Assessment](../model/subjects/coverage/coverage/claim-assessment.md) | [Coverage](../model/subjects/coverage/coverage/README.md) |
| Evidence Item | [Evidence Item](../model/subjects/document/evidence/evidence.md) | [Evidence](../model/subjects/document/evidence/README.md) |
| Claim Note | [Claim Note](../model/subjects/document/evidence/note.md) | [Evidence](../model/subjects/document/evidence/README.md) |
| Reserve | [Reserve](../model/subjects/coverage/loss-event/reserve.md) | [Loss Event](../model/subjects/coverage/loss-event/README.md) |
| Settlement | [Settlement](../model/subjects/coverage/loss-event/claim-settlement.md) | [Loss Event](../model/subjects/coverage/loss-event/README.md) |
| Claim Payment | [Claim Payment](../model/subjects/finance/payment/disbursement.md) | [Payment](../model/subjects/finance/payment/README.md) |
| Recovery | [Recovery](../model/subjects/coverage/loss-event/recovery.md) | [Loss Event](../model/subjects/coverage/loss-event/README.md) |
| Reinsurance Contract | [Reinsurance Contract](../model/subjects/coverage/reinsurance-contract/reinsurance-contract.md) | [Reinsurance Contract](../model/subjects/coverage/reinsurance-contract/README.md) |
| Reinsurance Coverage | [Reinsurance Coverage](../model/subjects/coverage/reinsurance-contract/reinsurance-coverage.md) | [Reinsurance Contract](../model/subjects/coverage/reinsurance-contract/README.md) |
| Cession | [Cession](../model/subjects/coverage/reinsurance-contract/cession.md) | [Reinsurance Contract](../model/subjects/coverage/reinsurance-contract/README.md) |
| Reinsurance Claim | [Reinsurance Claim](../model/subjects/coverage/reinsurance-contract/reinsurance-claim.md) | [Reinsurance Contract](../model/subjects/coverage/reinsurance-contract/README.md) |
