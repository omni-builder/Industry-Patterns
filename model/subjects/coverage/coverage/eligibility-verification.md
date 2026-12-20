---
type: entity
title: "Eligibility Verification"
---

# Eligibility Verification

Subject: [Insurance Coverage and Claims](../README.md). ABE: [Coverage](README.md).

## Definition and detail

Evidence that a Payer, asked on a date about a [Health Coverage](health-coverage.md) for planned services, reported whether the member was covered and which benefits applied, recorded as received so that the clinic's estimate and collection can be traced to it.

Logical attributes: Verification Identifier; Coverage; Patient; Payer; Requested Date; Response Date; Method (electronic inquiry, payer portal, phone call with representative name and reference number); Service Date Inquired; Service Types Inquired; Coverage Status Reported (active, inactive, not found); Plan Effective From and Through reported; Benefits; Payer Reference; Verified By; Discrepancies (for example member identifier or date of birth corrected by the Payer).

Each **Benefit** reported is one row with: Service Type (for example health benefit plan coverage, physical therapy, office visit); Benefit Kind (active coverage, copayment, coinsurance, deductible, out-of-pocket maximum, limitation, non-covered); Coverage Level (individual or family); Network (in or out of network); Time Period (benefit year, remaining); Amount or Percentage; Quantity and unit for limitations (for example 20 visits per calendar year, 12 used); Authorization or Certification Required indicator; Message text.

### In industries

- **Eligibility Verification** (Health Care): Usually an X12 270 inquiry and 271 response, at scheduling and again before or at check-in; deductible and out-of-pocket remaining are as of the response date and may not include claims still in process.
- **Eligibility Verification** (Physical Therapy): Ask for the physical therapy service type, not only general plan coverage: therapy visit limits, therapy-specific copayments, the visit after which authorization is required, and (for Medicare) the therapy amount already accrued toward the annual threshold.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/health-care.md](../../../../industry-patterns/health-care.md#eligibility-verification) | Eligibility Verification |
| [industry-patterns/physical-therapy-clinic.md](../../../../industry-patterns/physical-therapy-clinic.md#eligibility-verification) | Eligibility Verification |
| X12 270/271 (standard) | Eligibility, Coverage or Benefit Inquiry and Information; Eligibility or Benefit Information (EB) |
| HL7 FHIR (standard) | CoverageEligibilityRequest; CoverageEligibilityResponse |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| Eligibility Verification | evaluates | [Coverage](health-coverage.md) | M:1 | [health-care](../../../../industry-patterns/health-care.md) |
| Eligibility Verification | evaluates | [Coverage](health-coverage.md) | M:1 | [physical-therapy-clinic](../../../../industry-patterns/physical-therapy-clinic.md) |
| Eligibility Verification | supports | [Patient Responsibility Estimate](../../request/quote/quote.md) | 1:0..M | [health-care](../../../../industry-patterns/health-care.md) |

## Lifecycle

- **Requested → Responded**: the Payer's answer is recorded as received, benefits included.
- **Requested → Failed**: no answer, or the Payer rejected the inquiry (for example member not found, or subscriber date of birth mismatch); the reason is kept and the inquiry is corrected and sent again as a new verification.
- **Responded → Reviewed**: staff confirmed the coverage order and copied the benefits that matter into the estimate; discrepancies are resolved.
- **Responded or Reviewed → Superseded**: a newer verification for the same coverage and service type replaces it for decisions; terminal. A verification is never edited after the response.

## Operations

- request
- record-response
- review
- supersede

## Integrity rules

1. A verification is valid for decisions only for the service date it asked about and for the period the business sets after the response (commonly 30 days, and never across a change of benefit year); an older one must be repeated before the estimate, the collection at check-in, or the claim relies on it.
2. A response reporting coverage inactive or not found prevents billing that coverage for the date until a new verification or the Payer's written confirmation shows it active; the Patient is asked for other coverage or offered self-pay terms.
3. When a benefit for the service type reports authorization required, a [Prior Authorization](../../case/decision/prior-authorization.md) must be approved, or the business's documented exception recorded, before the first service it applies to.
4. When the response corrects the member identifier, name or date of birth, the coverage is updated from it before any claim is submitted, and the change is kept with its source.
5. A visit limitation reported for the service type (visits allowed and used) is compared with the visits scheduled in the episode; scheduling beyond the remaining visits is flagged to the scheduler and the Patient before the visit.
