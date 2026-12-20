---
type: entity
title: "Health Care Claim"
---

# Health Care Claim

Subject: [Insurance Coverage and Claims](../README.md). ABE: [Coverage](README.md).

Specializes: [Claim](claim.md). Inherit its meaning; apply the refinements below in this context.

Also known as: Claim (Health Care), Claim (Physical Therapy).

## Definition and detail

A Claim a Provider submits to a Payer for adjudication and payment of covered health-care services delivered to a Patient, itemized in [Claim Lines](claim-line.md). Each submission to each Payer is its own claim: a secondary payer's claim, a replacement and a void are separate claims linked to the one they follow or change.

Logical attributes: Claim Identifier; Patient Control Number; Payer Claim Control Number; Claim Form (professional or institutional); Claim Frequency (original, replacement of a prior claim, void or cancel of a prior claim); Original Claim reference; Claim Status; Health Coverage billed; Payer Responsibility Sequence (primary, secondary, tertiary); Patient; Subscriber; Billing Provider (NPI, tax identifier, address); Rendering Provider; Referring or Ordering Provider; Service Facility Location; Place of Service; Diagnoses (up to 12 on a professional claim, each with a pointer position); Prior Authorization Number; Referral Number; Accident or Injury Indicator and Date; Service Period Start; Service Period End; Total Charge Amount; Patient Amount Paid; Prior Payer Adjudications (on secondary claims); Submitted Date; Timely Filing Deadline.

### In industries

- **Claim** (Physical Therapy): Usually a professional claim (CMS-1500 or X12 837P) from a private practice; a hospital outpatient or rehabilitation agency bills therapy on the institutional claim (UB-04 or 837I) with revenue codes. The certifying physician or non-physician practitioner is reported as the referring provider for Medicare. Attributes: Claim Identifier; Claim Number; Claim Status; Submitted Date; Patient; Provider; Payer; Service Period; Total Claimed Amount; Plan of Care Certification Date; Onset or Injury Date.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/health-care.md](../../../../industry-patterns/health-care.md#claim) | Claim |
| [industry-patterns/physical-therapy-clinic.md](../../../../industry-patterns/physical-therapy-clinic.md#claim) | Claim |
| X12 837P / 837I (standard) | Health Care Claim: Professional / Institutional |
| HL7 FHIR (standard) | Claim |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| Claim | contains | [Claim Line](claim-line.md) | 1:M | [health-care](../../../../industry-patterns/health-care.md) |
| Claim | receives | [Adjudication](../../care/claim-adjudication/claim-adjudication.md) | 1:0..M | [health-care](../../../../industry-patterns/health-care.md) |
| Claim | contains | [Claim Line](claim-line.md) | 1:M | [physical-therapy-clinic](../../../../industry-patterns/physical-therapy-clinic.md) |
| Claim | receives | [Adjudication](../../care/claim-adjudication/claim-adjudication.md) | 1:0..M | [physical-therapy-clinic](../../../../industry-patterns/physical-therapy-clinic.md) |
| Claim | bills | [Coverage](health-coverage.md) | M:1 | [health-care](../../../../industry-patterns/health-care.md) |
| Claim | replaces | Claim | 0..1:0..1 | [health-care](../../../../industry-patterns/health-care.md) |

## Lifecycle

Two status dimensions are tracked separately: where the claim is in submission, and what the Payer decided. A claim can be accepted by the clearinghouse and later denied.

- **Draft → Ready**: claim scrubbing passes (rules 1–6); a claim that fails stays in Draft with its edits listed.
- **Ready → Submitted**: sent to the Payer or clearinghouse; the submitted content is kept as sent.
- **Submitted → Rejected**: the clearinghouse or Payer front end refuses it as unprocessable (invalid member identifier, missing NPI); it never entered adjudication, so it is corrected and submitted again as an original claim. Terminal for this submission.
- **Submitted → Accepted**: acknowledged into the Payer's adjudication; the Payer claim control number is recorded.
- **Accepted → Pended**: the Payer requests medical records or other information; the clinic answers within the Payer's deadline.
- **Accepted or Pended → Adjudicated**: a [Claim Adjudication](../../care/claim-adjudication/claim-adjudication.md) is posted: paid, partly paid, or denied.
- **Adjudicated → Closed**: no balance remains for this Payer (paid, written off, or moved to the next payer or the Patient); terminal unless an appeal or reprocessing reopens it.
- **Adjudicated → Replaced** or **Voided**: a replacement (frequency 7) or void (frequency 8) claim referencing its Payer claim control number is submitted; terminal for this claim.

## Operations

- assemble
- scrub
- submit
- record-acknowledgment
- record-rejection
- respond-to-records-request
- record-adjudication
- bill-secondary
- replace
- void
- close

## Integrity rules

1. Every Claim Line traces to a signed, documented service and its Charges ([claim-line-must-trace-to-delivered-service](../../care/rules/claim-line-must-trace-to-delivered-service.md)); the claim's total charge equals the sum of its line charges ([claim-totals-must-reconcile](../../care/rules/claim-totals-must-reconcile.md)).
2. The billed [Health Coverage](health-coverage.md) is effective on every line's date of service and is the coverage in the Payer Responsibility Sequence position the claim states; a secondary claim cannot be submitted before the primary Payer's adjudication of the same services is posted, and it carries that adjudication.
3. Billing, rendering and referring providers are identified by NPI; the rendering provider held an active role and the Payer enrollment required on the date of service.
4. A claim cannot be submitted after the Payer's timely-filing limit, counted from the date of service (Medicare: 12 months; commercial payers: per contract, often 90 to 180 days), unless the business records proof of an earlier timely submission or a Payer-accepted exception.
5. When a Payer requires authorization or a referral for a line's service, the claim carries the approved authorization or referral number, and the line's date and units fall within it.
6. Each line points to one to four of the claim's diagnoses, the first being the primary reason for that service; every diagnosis listed is pointed to by at least one line.
7. A change to a claim the Payer has accepted is submitted as a replacement claim, and a claim sent in error as a void, both referencing the Payer claim control number of the original; a second original for the same services is a duplicate and is refused.
8. Amounts in group CO on any adjudication of the claim are never billed to the Patient or guarantor; the Patient is billed only the patient-responsibility amounts after the last applicable Payer has adjudicated.
