---
type: entity
title: "Salvage"
---

# Salvage

Subject: [Insurance Coverage and Claims](../README.md). ABE: [Loss Event](README.md).

Specializes: [Recovery](recovery.md). Inherit its meaning; apply the refinements below in this context.

## Definition and detail

A Recovery from the damaged property itself: after paying a total loss on an [Insured Object](../policy/insured-object.md), the Insurer takes ownership, disposes of the property (usually through a salvage auction) and keeps the net proceeds. When the owner keeps the property instead, its salvage value is deducted from the settlement and there is nothing to dispose of.

Logical attributes: Insured Object; Total Loss Date; Title Received Date; Title Branding (salvage, non-repairable); Storage Location; Storage, Towing and Disposal Costs; Disposal Method (auction, scrap, owner retained); Assigned for Disposal Date; Sale Date; Gross Proceeds; Net Proceeds; Owner-Retained Salvage Value.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/insurance.md](../../../../industry-patterns/insurance.md#salvage) | Salvage |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| Salvage | recovers | [Insured Object](../policy/insured-object.md) | M:1 | [insurance](../../../../industry-patterns/insurance.md) |

## Lifecycle

- **Identified → Title Obtained**: the owner signs over title (or, for property without title, a bill of sale), and any lienholder releases its interest.
- **Title Obtained → Assigned for Disposal**: the property is assigned to a salvage buyer or auction.
- **Assigned for Disposal → Sold**: the property is sold; gross proceeds are known.
- **Sold → Closed**: net proceeds are received and credited. Terminal.
- **Identified → Owner Retained → Closed**: the owner keeps the property and the settlement is reduced by its salvage value. Terminal.

## Operations

- obtain-title
- assign-for-disposal
- record-sale
- record-receipt
- close

## Integrity rules

1. Property is not assigned for disposal before title (or the owner's signed transfer) and every lienholder's release are received.
2. A vehicle declared a total loss is reported for title branding to the motor-vehicle authority within the jurisdiction's deadline, whether the Insurer or the owner keeps it.
3. When the owner retains the property, the settlement's Gross Amount is reduced by the Owner-Retained Salvage Value and no salvage receipt is recorded.
4. Net Proceeds = Gross Proceeds − storage, towing and disposal costs. Storage is charged daily, so the time from total loss to assignment is tracked against the business's target (commonly a few days).
5. Proceeds are credited to the loss cost category of the [Claim Exposure](claim-exposure.md) that paid the total loss.
