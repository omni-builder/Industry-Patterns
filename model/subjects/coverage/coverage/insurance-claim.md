---
type: entity
title: "Insurance Claim"
---

# Insurance Claim

Subject: [Insurance Coverage and Claims](../README.md). ABE: [Coverage](README.md).

Specializes: [Claim](claim.md). Inherit its meaning; apply the refinements below in this context.

Also known as: Claim (Insurance).

## Definition and detail

A Claim arising from a [Loss Event](../loss-event/loss-event.md), seeking Policy benefits, defense, indemnity, service, or another contractual response to the loss. It is handled through its [Claim Exposures](../loss-event/claim-exposure.md), each assessed, reserved, and settled on its own; the claim itself records the loss, the policy invoked, who reported it and who handles it.

Logical attributes: Claim Identifier; Claim Number; Claim Type; Claim Status; Loss Event; Loss Date; Reported Date; Reported By; Report Channel; Policy; Policy Period; Jurisdiction (where the loss occurred); Date First Made (claims-made coverage); Catastrophe Code; Assigned Adjuster; Litigation Indicator; Fraud Referral Status; Acknowledgement Due Date; Coverage Decision Due Date; Opened Date; Closed Date; Reopened Date.

The first notice of loss is usually received on an ACORD loss notice (ACORD 1 property, ACORD 2 automobile, ACORD 3 liability) or its equivalent by telephone, portal or producer.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/insurance.md](../../../../industry-patterns/insurance.md#claim) | Claim |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Loss Event](../loss-event/loss-event.md) | gives rise to | Claim | 1:M | [insurance](../../../../industry-patterns/insurance.md) |
| [Policy](../policy/policy.md) | responds to | Claim | 1:M | [insurance](../../../../industry-patterns/insurance.md) |
| Claim | has | [Claim Party](../../party/party/party-role.md) | 1:M | [insurance](../../../../industry-patterns/insurance.md) |
| Claim | contains | [Claim Exposure](../loss-event/claim-exposure.md) | 1:M | [insurance](../../../../industry-patterns/insurance.md) |
| Claim | contains | [Evidence Item](../../document/evidence/evidence.md) | 1:M | [insurance](../../../../industry-patterns/insurance.md) |
| Claim | contains | [Claim Note](../../document/evidence/note.md) | 1:M | [insurance](../../../../industry-patterns/insurance.md) |
| Claim | may produce | [Recovery](../loss-event/recovery.md) | 1:M | [insurance](../../../../industry-patterns/insurance.md) |
| Claim | may produce | [Reinsurance Claim](../reinsurance-contract/reinsurance-claim.md) | 1:M | [insurance](../../../../industry-patterns/insurance.md) |

## Lifecycle

The claim status says only whether the claim is being handled. Coverage position, reserves, settlement, litigation, fraud review and recovery each have their own status, on the [Claim Exposure](../loss-event/claim-exposure.md), [Reserve](../loss-event/reserve.md), [Claim Settlement](../loss-event/claim-settlement.md) and [Recovery](../loss-event/recovery.md), or as a referral; none of them is a claim status.

- **Reported**: the first notice of loss is recorded against a Loss Event; the policy may not yet be confirmed.
- **Reported → Open**: the Policy and term are located and checked for the loss date, at least one Claim Exposure is set up, and an adjuster is assigned.
- **Reported → Closed**: the report is a duplicate, is withdrawn, or is recorded for information only ("notice only"); no exposure is opened.
- **Open → Closed**: every exposure is closed with zero outstanding reserve and no payment awaiting issue.
- **Closed → Reopened**: a supplemental demand, new damage, a recovery receipt, a suit, or a correction arrives. Reopening reopens the affected exposure and requires its reserve to be set again.

## Operations

- report
- open
- assign
- refer-for-investigation
- close
- reopen

## Integrity rules

1. A claim is opened for payment only if a [Policy Period](../policy/policy-period.md) of the [Policy](../policy/policy.md) covers the loss: the loss date is on or after the term effective date and before its expiration or cancellation effective date. For claims-made coverage, the claim must be first made during the term (or its extended reporting period) for an act on or after the Retroactive Date. Otherwise the claim may be opened only with coverage pending, for investigation, and no indemnity is paid.
2. Coverage is decided on the Policy version in force on the loss date. A [Policy Transaction](../policy/policy-transaction.md) processed after the loss date that is effective before it and increases coverage does not apply to the loss until underwriting confirms the change was requested before the loss.
3. If the term was cancelled for nonpayment effective before the loss date, the loss is not covered. A loss during a notice period, before the cancellation effective date, is covered.
4. Before opening, the claim is checked for duplicates: another claim on the same Policy with the same loss date and the same insured object or claimant is shown, and opening requires the handler to confirm it is a different loss.
5. Acknowledgement Due Date and Coverage Decision Due Date are set from the jurisdiction's claim-handling rules (commonly 10 to 15 days to acknowledge, and 15 to 40 days after proof of loss to accept or deny). When a due date passes without the action, the claim is flagged and the claimant is told in writing why more time is needed.
6. Reporting later than the policy's notice condition does not deny the claim by itself; the late notice is referred for a coverage decision on the exposure.
7. A claim cannot be closed while any exposure is open, any reserve has an outstanding amount, or any payment is approved but not issued. Posting a payment or recovery to a closed claim requires it to be reopened first.
8. A claim referred for investigation (special investigation unit) records the referral reason and date; the referral is reported to the jurisdiction's fraud bureau within its deadline where the suspicion meets its threshold. A referral does not by itself stop payment of an undisputed amount.
