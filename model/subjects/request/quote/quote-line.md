---
type: entity
title: "Quote Line"
---

# Quote Line

Subject: [Requests, Quotes, and Orders](../README.md). ABE: [Quote](README.md).

Also known as: Estimate Line (Service Management), Quote Line (Crane Rental).

## Definition and detail

One proposed item of a Quote: a product, service, labor, material, equipment, travel, or fixed-fee element with its quantity and price.

Logical attributes: Quote Line Identifier; Line Number; Line Type; Description; Quantity; Unit; Unit Price; Amount; Optional Indicator.

### In industries

- **Estimate Line** (Service Management): A priced component of a Service Estimate describing labor, material, equipment, travel, or fixed-fee work.

- **Quote Line** (Crane Rental): A proposed equipment, labor, transport, accessory, permit, planning, or other charge. Attributes: Quote Line Identifier; Line Type; Description; Quantity; Unit; Rate; Amount; Rate Card Reference; Tax Treatment; Optional Indicator.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/crane-rental-orchestration.md](../../../../industry-patterns/crane-rental-orchestration.md#quote-line) | Quote Line |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Quote](quote.md) | contains | Quote Line | 1:M | [crane-rental-orchestration](../../../../industry-patterns/crane-rental-orchestration.md) |

## Integrity rules

1. The lines of an accepted Quote are not changed; planned, actual, and invoiced quantities are recorded on the work and billing records, not by editing the Quote Line.
