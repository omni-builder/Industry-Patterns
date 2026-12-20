---
type: entity
title: "Agreement Term"
---

# Agreement Term

Subject: [Agreements and Entitlements](../README.md). ABE: [Agreement](README.md).

Also known as: Billing Milestone (Professional Services).

## Definition and detail

A structured condition of an Agreement.

Logical attributes: Agreement Term Identifier; Term Type; Term Value; Unit; Effective From; Effective Through.

### In industries

- **Agreement Term** (Equipment Service): Structured clause: payment schedule, renewal, warranty, penalty, insurance, return, with value, unit, and effective period.
- **Rental Rate** (Crane Rental): the charging basis of a rental line; see [Rental Rate](rental-rate.md).
- **Billing Milestone** (Professional Services): An amount of an Engagement's fixed fee that becomes billable when its condition is met (the Client's acceptance of a named Deliverable, or a date); the milestones of an Engagement add up to its fee (see [Engagement](engagement.md) rules 4–5). Attributes: Milestone Identifier; Milestone Name; Amount or Percentage of Fee; Condition Type (deliverable acceptance, date); Deliverable; Planned Date; Billable Date; Status (planned, billable, billed).

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/cross-industry.md](../../../../industry-patterns/cross-industry.md#agreement-term) | Agreement Term |
| [industry-patterns/equipment-service.md](../../../../industry-patterns/equipment-service.md#agreement-term) | Agreement Term |
| [industry-patterns/professional-services.md](../../../../industry-patterns/professional-services.md#billing-milestone) | Billing Milestone |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Agreement](agreement.md) | contains | Agreement Term | 1:M | [cross-industry](../../../../industry-patterns/cross-industry.md) |
| [Engagement](engagement.md) | has | Billing Milestone | 1:M | [professional-services](../../../../industry-patterns/professional-services.md) |
| Billing Milestone | depends on | [Deliverable](../../work/project/deliverable.md) | M:0..1 | [professional-services](../../../../industry-patterns/professional-services.md) |
| Billing Milestone | produces | [Billing Event](../../finance/invoice/charge.md) | 1:0..1 | [professional-services](../../../../industry-patterns/professional-services.md) |
| [Equipment Agreement](agreement.md) | has | Agreement Term | 1:M | [equipment-service](../../../../industry-patterns/equipment-service.md) |

## Operations

- add-term
- amend-term
- end-term

## Integrity rules

1. A term with a quantity states its unit and, for money, its currency.
2. Two versions of the same term type on one Agreement may not have overlapping effective periods, unless the type is tiered (for example volume price breaks) and the tiers do not overlap.
3. An event (a charge, a service-level measurement, a renewal) is evaluated against the term version in force on the event date, not the version in force when it is processed.
