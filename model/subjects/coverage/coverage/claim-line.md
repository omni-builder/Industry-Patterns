---
type: entity
title: "Claim Line"
---

# Claim Line

Subject: [Insurance Coverage and Claims](../README.md). ABE: [Coverage](README.md).

## Definition and detail

One billed service within a [Health Care Claim](health-care-claim.md), adjudicated on its own: a service code with its modifiers, a date, units and a charge, pointing to the diagnoses that justify it.

Logical attributes: Claim Line Identifier; Line Number; Line Control Number; Service Code (CPT or HCPCS on professional claims; revenue code with CPT or HCPCS on institutional claims); Modifiers (up to four); Service Date; Units; Charge Amount; Diagnosis Pointers (one to four); Place of Service; Rendering Provider; Prior Authorization reference; National Drug Code (for drugs); Charges billed; Status.

### In industries

- **Claim Line** (Health Care): Modifiers carry billing meaning a Payer adjudicates on: 59 or the X modifiers (XE separate encounter, XS separate structure, XP separate practitioner, XU unusual non-overlapping service) for distinct procedures under correct-coding edits; 25 for a separately identifiable evaluation and management service; GA when an Advance Beneficiary Notice is on file, GZ when one was expected but not obtained, GX when it was voluntary for a statutorily excluded service.
- **Claim Line** (Physical Therapy): Every line under a physical therapy plan carries the GP modifier; KX when the Patient's Medicare therapy amount exceeds the annual threshold and the service is medically necessary; CQ when furnished in whole or in part by a physical therapist assistant. Units come from the [Therapy Visit](../../care/encounter/therapy-visit.md)'s unit derivation. Attributes: Claim Line Identifier; Line Number; Service Code; Modifiers; Service Date; Units; Claimed Amount; Diagnosis Pointers; Authorization Reference; Rendering Provider; Charge Reference.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/health-care.md](../../../../industry-patterns/health-care.md#claim-line) | Claim Line |
| [industry-patterns/physical-therapy-clinic.md](../../../../industry-patterns/physical-therapy-clinic.md#claim-line) | Claim Line |
| X12 837 (standard) | Service Line |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Claim](health-care-claim.md) | contains | Claim Line | 1:M | [health-care](../../../../industry-patterns/health-care.md) |
| Claim Line | bills | [Charge](../../finance/invoice/charge.md) | M:M | [health-care](../../../../industry-patterns/health-care.md) |
| Claim Line | points to | [Diagnosis](../../care/observation/diagnosis.md) | M:M | [health-care](../../../../industry-patterns/health-care.md) |
| Claim Line | cites | [Authorization](../../case/decision/prior-authorization.md) | M:0..1 | [health-care](../../../../industry-patterns/health-care.md) |
| [Adjudication](../../care/claim-adjudication/claim-adjudication.md) | decides | Claim Line | M:M | [health-care](../../../../industry-patterns/health-care.md) |
| [Claim](health-care-claim.md) | contains | Claim Line | 1:M | [physical-therapy-clinic](../../../../industry-patterns/physical-therapy-clinic.md) |
| Claim Line | references | [Therapy Charge](../../finance/invoice/charge.md) | M:M | [physical-therapy-clinic](../../../../industry-patterns/physical-therapy-clinic.md) |

## Lifecycle

A line follows its claim's submission status; its own decision status is set by each adjudication: **Billed → Paid**, **Partly Paid** (reduced units or amount), **Denied**, or **Bundled** (paid as part of another line). A line is never edited after submission; a change is made on a replacement claim.

## Operations

- add
- validate
- adjust
- remove-before-submission

## Integrity rules

1. A line traces to signed documentation of the service and to the Charges it bills; its units equal the units those Charges carry ([claim-line-must-trace-to-delivered-service](../../care/rules/claim-line-must-trace-to-delivered-service.md)).
2. The service code is valid in the code set version in effect on the service date, and each modifier is valid for that code; a line using a deleted code is refused at scrubbing.
3. Units do not exceed the Payer's medically unlikely edit for the code and date unless the Payer's override rule and documentation apply.
4. A pair of codes that correct-coding edits bundle on the same date is billed with a distinct-service modifier only when the documentation shows a separate encounter, structure, practitioner or non-overlapping time; otherwise only the column-one code is billed.
5. A line for a service the Payer is expected not to cover carries GA only when a signed Advance Beneficiary Notice dated before the service is on file; otherwise GZ, and the amount cannot later be billed to the Patient.
6. The charge amount is the organization's standard charge from its fee schedule for the code on the date, whatever the Payer's contracted amount.
