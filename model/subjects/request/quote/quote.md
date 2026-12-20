---
type: entity
title: "Quote"
---

# Quote

Subject: [Requests, Quotes, and Orders](../README.md). ABE: [Quote](README.md).

Also known as: Service Estimate (Service Management), Quote (Crane Rental), Quote (Insurance), Telecommunications Quote (Telecommunications).

## Definition and detail

A time-bounded, versioned proposal of what would be supplied, at what price, and on what terms and assumptions, which the customer may accept to create an Order or Agreement. A Quote is not an Invoice and not a Work Order: it commits nothing until accepted.

Logical attributes: Quote Identifier; Quote Number; Quote Status; Version; Issued Date; Expiration Date; Customer; Currency; Total Amount; Assumptions; Accepted Date.

### In industries

- **Service Estimate** (Service Management): A versioned pre-work proposal describing service scope, labor, material, price, assumptions, validity, and customer acceptance.

- **Quote** (Crane Rental): A time-bounded commercial proposal responding to a Lift Request. Attributes: Quote Identifier; Quote Number; Quote Status; Issued Date; Expiration Date; Customer; Request; Currency; Estimated Total; Prepared By; Assumptions; Exclusions.
- **Quote** (Insurance): A time-bounded proposed combination of Coverages, terms, premium, conditions, and assumptions. Attributes: Quote Identifier; Quote Number; Quote Status; Requested Date; Quoted Date; Expiration Date; Currency; Total Premium; Producer; Product Version.
- **Telecommunications Quote** (Telecommunications): A time-bounded proposal of products, services, installation, recurring charges, usage rates, commitments, and assumptions. Attributes: Quote Identifier; Quote Number; Quote Status; Issued Date; Expiration Date; Customer; Currency; Total One-Time Charge; Estimated Recurring Charge.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/crane-rental-orchestration.md](../../../../industry-patterns/crane-rental-orchestration.md#quote) | Quote |
| [industry-patterns/insurance.md](../../../../industry-patterns/insurance.md#quote) | Quote |
| [industry-patterns/telecommunications.md](../../../../industry-patterns/telecommunications.md#telecommunications-quote) | Telecommunications Quote |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| Lift Request (review) | produces | Quote | 1:M | [crane-rental-orchestration](../../../../industry-patterns/crane-rental-orchestration.md) |
| Quote | contains | [Quote Line](quote-line.md) | 1:M | [crane-rental-orchestration](../../../../industry-patterns/crane-rental-orchestration.md) |
| Quote | contains | [Quote Option](../../coverage/underwriting-case/quote-option.md) | 1:M | [insurance](../../../../industry-patterns/insurance.md) |

## Integrity rules

1. An accepted Quote is not changed: a revision creates a new version, and the accepted version remains the record of what the customer accepted.
