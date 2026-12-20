---
type: entity
title: "Reinsurance Claim"
---

# Reinsurance Claim

Subject: [Insurance Coverage and Claims](../README.md). ABE: [Reinsurance Contract](README.md).

Specializes: [Claim](../coverage/claim.md). Inherit its meaning; apply the refinements below in this context.

## Definition and detail

A request to a Reinsurer for recoverable amounts.

Logical attributes: Reinsurance Claim Identifier; Status; Reported Date; Gross Loss; Retention; Recoverable Amount; Paid Amount.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/insurance.md](../../../../industry-patterns/insurance.md#reinsurance-claim) | Reinsurance Claim |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Claim](../coverage/insurance-claim.md) | may produce | Reinsurance Claim | 1:M | [insurance](../../../../industry-patterns/insurance.md) |

## Integrity rules

1. A claim is notified to the reinsurer when its incurred amount reaches the contract’s reporting threshold (commonly a stated percentage of the retention), or when it involves a class of loss the contract names (death, serious injury, litigation over policy limits).
2. The recoverable amount is computed from the ceding Insurer’s paid loss (and expense, where the contract covers it) for the occurrence, less the retention, up to the layer limit; catastrophe recoveries aggregate all claims with the same catastrophe code within the contract’s hours clause.
3. Salvage and subrogation received after a reinsurance recovery is shared with the reinsurer in the proportion it paid.
