---
type: entity
title: "Partner Usage"
---

# Partner Usage

Subject: [Service Provisioning and Networks](../README.md). ABE: [Interconnect Agreement](README.md).

## Definition and detail

Usage exchanged with or attributed to an interconnect, roaming, wholesale, or content Partner: inbound roamers' usage on this network, own subscribers' usage abroad, or traffic terminated on another network.

Logical attributes: Partner Usage Identifier; Partner; Direction; Service Type; Period; Event Count; Quantity; Unit; Rated Amount; Currency; Source File or Batch; Reconciliation Status; Difference Amount.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/telecommunications.md](../../../../industry-patterns/telecommunications.md#partner-usage) | Partner Usage |
| GSMA TAP / RAP | Transferred Account Procedure records |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| Partner Usage | is settled by | [Settlement](../../finance/payment/settlement.md) | M:1 | [telecommunications](../../../../industry-patterns/telecommunications.md) |

## Lifecycle

- **Received → Validated**: the batch passes format, sequence, and duplicate checks; a rejected batch or record is returned to the partner with the reason.
- **Validated → Reconciled**: own records and the partner's records are matched for the period.
- **Reconciled → Disputed**: differences exceed the tolerance; **Disputed → Reconciled** when agreed.
- **Reconciled → Settled**: included in a Settlement. Terminal.

## Operations

- receive
- validate
- reject
- reconcile
- dispute
- settle

## Integrity rules

1. A batch is processed once: a batch with a sequence number already received from the same partner is refused as a duplicate, and a gap in sequence numbers is reported to the partner.
2. Roaming records presented by the visited network after the agreed presentation deadline (GSMA practice: 30 days from the event) may be rejected and are not charged to the subscriber.
3. Differences within the agreement's reconciliation tolerance (default 1% of the period's value) are accepted; larger differences become a dispute before settlement.
