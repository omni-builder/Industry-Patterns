---
type: entity
title: "Subrogation"
---

# Subrogation

Subject: [Insurance Coverage and Claims](../README.md). ABE: [Loss Event](README.md).

Specializes: [Recovery](recovery.md). Inherit its meaning; apply the refinements below in this context.

## Definition and detail

A Recovery pursued against a party legally responsible for the loss, in the Insurer's own right after it has paid its insured. It is usually pursued by demand to the responsible party's insurer, then by inter-company arbitration or suit, and it often recovers the insured's deductible alongside the Insurer's payments.

Logical attributes: Liable Party; Liable Party's Insurer and Claim Number; Liability Percentage; Amount Paid Subject to Recovery; Demand Amount (paid amount plus insured's deductible when pursued on the insured's behalf); Demand Date; Limitation Date; Arbitration Forum and Filing Date; Suit Filed Date; Collection Fee Percentage; Gross Recovered; Fees; Net Recovered; Insured's Deductible Share; Waiver Reference.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/insurance.md](../../../../industry-patterns/insurance.md#subrogation) | Subrogation |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| Subrogation | is pursued against | [Claim Party](../../party/party/party-role.md) | M:1 | [insurance](../../../../industry-patterns/insurance.md) |

## Lifecycle

- **Identified → Demand Sent**: a written demand goes to the liable party or its insurer.
- **Demand Sent → Negotiating**: liability or amount is disputed.
- **Negotiating → Arbitration Filed** or **→ Suit Filed**: the dispute goes to an inter-company arbitration forum or to court.
- **Any open state → Recovered**: payment is received, or an award or judgment is collected.
- **Recovered → Closed**: the insured's deductible share is paid and the fees are settled. Terminal.
- **Any open state → Abandoned**: the liable party is uncollectable, liability cannot be proven, or the cost exceeds the expected recovery. Terminal.
- **Identified → Waived**: a waiver of subrogation applies. Terminal.

## Operations

- send-demand
- file-arbitration
- file-suit
- record-receipt
- abandon
- close

## Integrity rules

1. Subrogation is not pursued where the policy or a contract signed before the loss waives it (a waiver of subrogation endorsement), or against a party insured under the same policy.
2. The Limitation Date is set from the jurisdiction's statute of limitations and the loss date. A subrogation still open a set period before it (commonly 90 days) is referred for suit or abandoned with approval; a demand is never left to lapse past the date.
3. The recoverable amount is the amount paid times the liable party's Liability Percentage; the demand never exceeds amounts paid plus the insured's deductible.
4. Net Recovered = Gross Recovered − Fees (collection counsel or agency fees). The insured's deductible share is computed under the jurisdiction's rule, either in full first or pro rata after a proportional share of the fees.
5. Arbitration is filed within the forum's filing deadline and only against a member insurer that has not refused the forum's jurisdiction for the matter.
