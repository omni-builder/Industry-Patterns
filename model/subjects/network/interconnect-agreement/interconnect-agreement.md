---
type: entity
title: "Interconnect Agreement"
---

# Interconnect Agreement

Subject: [Service Provisioning and Networks](../README.md). ABE: [Interconnect Agreement](README.md).

Specializes: [Agreement](../../agreement/agreement/agreement.md). Inherit its meaning; apply the refinements below in this context.

## Definition and detail

An Agreement governing network interconnection, roaming, wholesale traffic exchange, rates, quality, and settlement with another Provider.

Logical attributes: Agreement Identifier; Agreement Number; Agreement Type (interconnect, roaming, wholesale); Status; Partner; Effective Date; Expiration Date; Settlement Currency; Traffic Scope; Rate Schedule; Settlement Period; Dispute Window; Reconciliation Tolerance.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/telecommunications.md](../../../../industry-patterns/telecommunications.md#interconnect-agreement) | Interconnect Agreement |
| GSMA | International Roaming Agreement |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| Interconnect Agreement | governs | [Partner Service](partner-service.md) | 1:M | [telecommunications](../../../../industry-patterns/telecommunications.md) |
| Interconnect Agreement | governs | [Settlement](../../finance/payment/settlement.md) | 1:M | [telecommunications](../../../../industry-patterns/telecommunications.md) |

## Integrity rules

1. Partner usage is rated with the rate schedule version effective at the usage event time, in the agreement's settlement currency with its exchange-rate rule.
2. The agreement states the settlement period (default monthly), the dispute window (default 60 days from the partner's invoice), and the reconciliation tolerance; disputes raised after the window are refused.
