---
type: entity
title: "Health Coverage"
---

# Health Coverage

Subject: [Insurance Coverage and Claims](../README.md).

Specializes: [Coverage](coverage.md). Inherit its meaning; apply the refinements below in this context.

Also known as: Coverage (Health Care), Coverage (Physical Therapy).

## Definition and detail

A Patient's entitlement to health-care services funded by a Payer: an insurer, a public program, an employer, or another third party. A Patient can hold several at once; their order of responsibility decides which Payer is billed first.

Logical attributes: Coverage Identifier; Coverage Type (commercial, Medicare, Medicare Advantage, Medicaid, workers' compensation, auto or no-fault, self-pay); Coverage Status; Payer; Plan and Product (HMO, PPO, EPO, indemnity); Group Number; Member Identifier; Subscriber; Patient's Relationship to Subscriber (self, spouse, child, other); Coverage Order (primary, secondary, tertiary) and its basis; Effective From; Effective Through; Copayment; Deductible (individual and family); Coinsurance Percentage; Out-of-Pocket Maximum; Referral Required Indicator; Network Status of the treating Provider; Card Images; Last Verified Date.

### In industries

- **Coverage** (Physical Therapy): Besides the cost-sharing terms, therapy coverage is limited by visit or unit maximums per benefit year, authorization requirements after an initial number of visits, and for Medicare Part B by the annual therapy threshold (physical therapy and speech-language pathology combined; for example $2,410 in 2025) above which claims need the KX modifier and documented medical necessity, with targeted medical review above $3,000. Workers' compensation and auto coverage are tied to one injury: claim number, date of injury, adjuster, employer, and the body parts accepted. Attributes: Coverage Identifier; Coverage Type; Coverage Status; Payer; Plan; Member Identifier; Effective From; Effective Through; Visit or Unit Limit and Used; Authorization Required After (visits); Therapy Threshold Amount Accrued; Injury Claim Number; Date of Injury; Adjuster; Employer; Accepted Body Parts.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/health-care.md](../../../../industry-patterns/health-care.md#coverage-eligibility-and-authorization) | Coverage |
| [industry-patterns/physical-therapy-clinic.md](../../../../industry-patterns/physical-therapy-clinic.md#coverage-and-authorization) | Coverage |
| HL7 FHIR (standard) | Coverage |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| Coverage | covers | [Patient](../../care/patient/patient.md) | M:1 | [health-care](../../../../industry-patterns/health-care.md) |
| Coverage | is held by | [Subscriber](../../party/party/person.md) | M:1 | [health-care](../../../../industry-patterns/health-care.md) |
| [Eligibility Verification](eligibility-verification.md) | evaluates | Coverage | M:1 | [health-care](../../../../industry-patterns/health-care.md) |
| [Eligibility Verification](eligibility-verification.md) | evaluates | Coverage | M:1 | [physical-therapy-clinic](../../../../industry-patterns/physical-therapy-clinic.md) |
| [Claim](health-care-claim.md) | bills | Coverage | M:1 | [health-care](../../../../industry-patterns/health-care.md) |

## Lifecycle

- **Recorded → Verified**: an [Eligibility Verification](eligibility-verification.md) confirms the member is active on the planned service date.
- **Verified → Recorded** (re-verification needed): the verification is older than the period the business sets (commonly before each new episode and monthly during it, and at every new benefit year), or the Patient reports a change.
- **Recorded or Verified → Inactive**: the Payer reports the coverage terminated or not found; claims for later dates go to the next coverage in order or to the Patient.
- **Inactive → Verified**: retroactive reinstatement is confirmed by the Payer.
- **Any → Entered in Error**: the coverage belongs to another person or was never valid; terminal.

## Operations

- record
- verify
- set-order
- terminate
- mark-entered-in-error

## Integrity rules

1. A coverage is billed for a service only if it is effective on the date of service and verified ([coverage-must-be-effective-on-service-date](../../care/rules/coverage-must-be-effective-on-service-date.md)); retroactive coverage stays pending until the Payer confirms it.
2. Among a Patient's coverages active on a date, each order position (primary, secondary, tertiary) is held by at most one, and the order records its basis: Medicare Secondary Payer screening for Medicare beneficiaries (for example an employer group plan of an employer with 20 or more employees is primary for a working aged beneficiary), the birthday rule for a dependent child covered by both parents, workers' compensation or auto coverage primary for services related to the injury, and Medicaid always last.
3. Coverage with relationship to subscriber other than self names a subscriber whose date of birth and member identifier are recorded; the Patient's own member identifier is used where the Payer issues one.
4. Workers' compensation and auto coverage applies only to services for the accepted injury and body parts, and only with the Payer's claim number; other services are billed to the Patient's health coverage.
5. A secondary coverage is billed only after the primary Payer's adjudication of the same services is posted, and the secondary claim carries that adjudication.
