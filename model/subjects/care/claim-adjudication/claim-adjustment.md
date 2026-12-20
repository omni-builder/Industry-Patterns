---
type: entity
title: "Claim Adjustment"
---

# Claim Adjustment

Subject: [Health Care](../README.md). ABE: [Claim Adjudication](README.md).

## Definition and detail

One reason a Payer paid a claim or a claim line differently from what was charged: a group code saying who bears the amount, a reason code saying why, the amount, and where needed a quantity and remark codes. It is the Payer's explanation, recorded as received; the provider's own postings that follow from it (a contractual write-off, a transfer to patient balance) are [Adjustments](../../finance/invoice/adjustment.md) in billing.

Logical attributes: Claim Adjustment Identifier; Claim Adjudication; Claim Line (none for a claim-level adjustment); Group Code (CO contractual obligation; PR patient responsibility; OA other adjustment; PI payer-initiated reduction; CR correction or reversal); Claim Adjustment Reason Code (CARC); Amount; Quantity; Remark Codes (RARC); Code List Version.

### In industries

- **Claim Adjustment** (Health Care): Typical combinations: CO-45 (charge exceeds the fee schedule or contracted amount: written off), PR-1, PR-2 and PR-3 (deductible, coinsurance and copayment: patient responsibility), CO-97 (payment included in another service), CO-50 (not medically necessary), CO-197 (precertification or authorization absent), CO-29 (time limit for filing expired), CO-18 (duplicate), CO-16 with a remark code naming the missing information, OA-23 (impact of prior payer adjudication on a secondary claim).

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/health-care.md](../../../../industry-patterns/health-care.md#claim-adjustment) | Claim Adjustment |
| X12 835 (standard) | Claim Adjustment (CAS) with Claim Adjustment Group Code and Claim Adjustment Reason Code; Remittance Advice Remark Code |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Adjudication](claim-adjudication.md) | explains with | Claim Adjustment | 1:0..M | [health-care](../../../../industry-patterns/health-care.md) |

## Lifecycle

A Claim Adjustment is a received fact with no lifecycle of its own: it is recorded with its adjudication and never edited. A reversal brings its own opposite adjustments. What changes is how the billing office acts on it: **Recorded → Posted** (turned into billing Adjustments or patient balance) or **Recorded → Worked** (it opened or updated a [Claim Denial](claim-denial.md)).

## Operations

- record
- categorize
- post

## Integrity rules

1. Each adjustment has exactly one group code and one reason code from the code lists in effect on the adjudication date; a reason code the code list had retired before that date is refused at posting and the adjudication is held.
2. Group PR amounts move to patient responsibility by reason (deductible, coinsurance, copayment and other patient-responsibility reasons); group CO amounts are written off and may not be billed to the Patient or guarantor; OA and PI amounts are neither billed to the Patient nor written off without review.
3. A reason code that denies or reduces payment for a correctable cause (for example 16, 18, 29, 50, 96, 97, 197, 204, 22, 27) opens or updates a [Claim Denial](claim-denial.md) for the line. CO-45 and the PR deductible, coinsurance and copayment reasons are expected outcomes and open none.
4. A reason code that requires a remark (16 "claim lacks information" is the common one) without a remark code is flagged for follow-up with the Payer rather than guessed.
5. Amounts are non-zero; a negative amount appears only on a reversal or a correction.
