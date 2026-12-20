---
type: entity
title: "Recovery"
---

# Recovery

Subject: [Insurance Coverage and Claims](../README.md). ABE: [Loss Event](README.md).

## Definition and detail

Money or value the Insurer expects or receives back toward what it has paid on a [Claim Exposure](claim-exposure.md): from the damaged property ([Salvage](salvage.md)), from a responsible party ([Subrogation](subrogation.md)), from another insurer sharing the loss (contribution), or from the insured under a large-deductible or reimbursement arrangement. Recoveries are inbound receipts; they never change what is owed to the claimant. Recoveries from reinsurers are [Reinsurance Claims](../reinsurance-contract/reinsurance-claim.md), not Recoveries.

Logical attributes: Recovery Identifier; Recovery Type (salvage, subrogation, contribution, deductible reimbursement); Recovery Status; Claim Exposure; Cost Category Credited; Responsible Party; Expected Amount; Recovered to Date; Recovery Costs; Insured's Share Paid; Opened Date; Closed Date; Abandonment Reason.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/insurance.md](../../../../industry-patterns/insurance.md#recovery) | Recovery |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Claim](../coverage/insurance-claim.md) | may produce | Recovery | 1:M | [insurance](../../../../industry-patterns/insurance.md) |
| Recovery | is credited to | [Claim Exposure](claim-exposure.md) | M:1 | [insurance](../../../../industry-patterns/insurance.md) |

## Lifecycle

- **Identified**: recovery potential is recorded with an expected amount.
- **Identified → Pursuing**: demand, title transfer, or billing is under way.
- **Pursuing → Recovered**: receipts reach the expected amount, or the matter is settled for less. Partial receipts keep it Pursuing.
- **Recovered → Closed**: all receipts are applied and any insured's share is paid. Terminal.
- **Identified or Pursuing → Abandoned**: not collectable or not worth the cost; reason and approval recorded. Terminal.

## Operations

- identify
- record-receipt
- abandon
- close

## Integrity rules

1. A recovery receipt is credited to the exposure and cost category it reimburses and increases that [Reserve](reserve.md)'s Recovered to Date; it never erodes outstanding and never reduces a payment.
2. The Insurer keeps no more than it has paid on the exposure for the cost category. Where the insured bore a deductible, the insured's share is reimbursed from the recovery under the jurisdiction's rule (insured made whole first, or pro rata) before the Insurer keeps the rest.
3. A receipt is booked in the open accounting period with the exposure's annual statement line and accident year, reducing net incurred and net paid.
4. Abandoning a recovery whose Expected Amount exceeds the handler's authority needs approval by someone whose [Authority Limit](authority-limit.md) covers it.
