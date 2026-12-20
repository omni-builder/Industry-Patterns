---
type: entity
title: "Claim Adjudication"
---

# Claim Adjudication

Subject: [Health Care](../README.md). ABE: [Claim Adjudication](README.md).

Specializes: [Claim Assessment](../../coverage/coverage/claim-assessment.md). Inherit its meaning; apply the refinements below in this context.

Also known as: Adjudication (Health Care); Adjudication (Physical Therapy).

## Definition and detail

A Payer's decision on one submission of a [Health Care Claim](../../coverage/coverage/health-care-claim.md): for the claim and for each of its lines, what the Payer allowed, paid and adjusted, for which reasons, and what the Patient owes. A claim can receive several adjudications over time (the original decision, a reversal and a corrected decision, a decision after appeal, a secondary payer's decision); each is kept as received.

Logical attributes: Adjudication Identifier; Health Care Claim; Payer; Payer Claim Control Number; Claim Status (processed as primary, secondary or tertiary; processed and forwarded to another payer; denied; reversal of a previous payment); Adjudication Date; Total Charge Amount; Allowed Amount; Paid Amount; Patient Responsibility Amount; Line Decisions (Claim Line; adjudicated service code and modifiers; paid units; allowed amount; paid amount; remark codes); Remittance Advice; Reversed Adjudication reference; Posting Status.

### In industries

- **Adjudication** (Health Care): Received from the Payer as a claim payment entry of a remittance (an X12 835 claim and its service lines), as a paper remittance, or as a FHIR ExplanationOfBenefit. The billing office posts it to the patient account: payments to the claim lines, contractual adjustments as write-offs, and patient responsibility to the guarantor's balance or to the next payer.
- **Adjudication** (Physical Therapy): Therapy lines are often paid at fewer units than billed, bundled under national correct-coding edits (for example manual therapy with therapeutic activities without a distinct-service modifier), denied for a missing therapy modifier (GP) or missing KX modifier above the annual therapy threshold, or reduced by 15 % for assistant-furnished services (CQ). The line decisions show each of these separately.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/health-care.md](../../../../industry-patterns/health-care.md#adjudication) | Adjudication |
| [industry-patterns/physical-therapy-clinic.md](../../../../industry-patterns/physical-therapy-clinic.md#adjudication) | Adjudication |
| X12 835 (standard) | Claim Payment Information; Service Payment Information |
| HL7 FHIR (standard) | ExplanationOfBenefit; ClaimResponse |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Claim](../../coverage/coverage/health-care-claim.md) | receives | Adjudication | 1:0..M | [health-care](../../../../industry-patterns/health-care.md) |
| [Claim](../../coverage/coverage/health-care-claim.md) | receives | Adjudication | 1:0..M | [physical-therapy-clinic](../../../../industry-patterns/physical-therapy-clinic.md) |
| [Remittance Advice](remittance-advice.md) | reports | Adjudication | 1:1..M | [health-care](../../../../industry-patterns/health-care.md) |
| Adjudication | decides | [Claim Line](../../coverage/coverage/claim-line.md) | M:M | [health-care](../../../../industry-patterns/health-care.md) |
| Adjudication | explains with | [Claim Adjustment](claim-adjustment.md) | 1:0..M | [health-care](../../../../industry-patterns/health-care.md) |
| [Claim Denial](claim-denial.md) | arises from | Adjudication | M:1 | [health-care](../../../../industry-patterns/health-care.md) |
| [Appeal](appeal.md) | contests | Adjudication | M:0..1 | [health-care](../../../../industry-patterns/health-care.md) |

## Lifecycle

- **Received → Posted**: the adjudication is matched to exactly one Health Care Claim and its payments, adjustments and patient responsibility are posted to the patient account.
- **Received → Unmatched**: no claim matches the patient control number and payer claim control number; the adjudication and its money wait in suspense on the Remittance Advice until matched.
- **Unmatched → Posted**: a biller matches it to the claim (for example after a patient merge or a corrected member identifier).
- **Received → Held**: it does not balance (rule 1) or conflicts with an adjudication already posted; a biller reviews it before posting.
- **Posted → Reversed**: the Payer sends a reversal of a previous payment; the original stays on record and the reversal's opposite amounts are posted against it. A corrected adjudication normally follows as a new Claim Adjudication. Reversed is terminal.
- Posted is otherwise terminal. Disagreement with a posted decision is worked as a [Claim Denial](claim-denial.md) or an [Appeal](appeal.md), never by editing the adjudication.

## Operations

- receive
- match-to-claim
- post
- hold
- reverse

## Integrity rules

1. An adjudication balances or it is not posted: for each line decision, the line charge minus the sum of its [Claim Adjustments](claim-adjustment.md) equals the line paid amount; for the claim, the total charge minus all claim-level and line-level adjustments equals the claim paid amount. One that does not balance is held.
2. Patient Responsibility Amount equals the sum of the adjustments in group PR (deductible, coinsurance, copayment and other patient-responsibility reasons). Amounts the Payer adjusted under group CO are contractual and are never transferred to the Patient or guarantor.
3. A reversal references the adjudication it reverses and carries equal and opposite amounts; posting it reverses the payments and adjustments posted from the original without deleting them.
4. An adjudication is posted against exactly one Health Care Claim, and each line decision against one [Claim Line](../../coverage/coverage/claim-line.md) of that claim (matched by line control number, or by service code, modifiers and date when the Payer returns none). A paid service code, modifier or unit count different from the billed one is posted as returned and flagged; the billed line is not rewritten.
5. When the claim status says the Payer forwarded the claim to another payer (a crossover, typically Medicare to a supplemental plan), the patient-responsibility amount is held for the secondary Payer's adjudication and is not billed again to that payer, nor to the guarantor, during the crossover wait the business sets (commonly 30 days).
6. A paid amount lower than the contracted allowed amount for the service in the Payer's fee schedule, by more than the tolerance the business sets, opens a [Claim Denial](claim-denial.md) of category underpayment even when no denial reason code was sent.
