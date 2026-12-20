---
type: entity
title: "Warranty or Service Entitlement"
---

# Warranty or Service Entitlement

Subject: [Agreements and Entitlements](../README.md). ABE: [Agreement](README.md).

Specializes: [Entitlement](entitlement.md). Inherit its meaning; apply the refinements below in this context.

Also known as: Warranty (Manufacturing).

## Definition and detail

A right to service for specific equipment items, granted by a manufacturer's or dealer's warranty, an extended warranty, or a service contract term: which kinds of work it covers, which costs (parts, labor, travel) it pays and in what share, for what period or usage, with which response commitment, and who pays the provider for the covered work. It is what a service organization checks to decide whether a job is covered or billable.

Logical attributes: Entitlement Identifier; Entitlement Source (manufacturer warranty, extended warranty, service contract, goodwill policy); Granting Agreement and Term; Covered Equipment (one item, or the list of a fleet contract); Covered Work Types; Parts Coverage Percent; Labor Coverage Percent; Travel Coverage Percent; Exclusions (causes such as misuse or accident, and wear and consumable parts); Start Basis (sale, shipment, installation); Effective From; Effective Through; Usage Limit and Meter Type; Included Quantity (visits or hours) and Quantity Used; Deductible per Job; Service Level Agreement; Payer (customer contract, manufacturer, provider); Status.

### In industries

- **Warranty or Service Entitlement** (Equipment Service): The installed base's coverage: the manufacturer warranty that starts at installation, an extended warranty, or a full-service or parts-and-labor contract, checked when a service request is logged and again when the cause of the failure is known.
- **Warranty** (Manufacturing): The manufacturer's warranty on a shipped Serialized Unit, which decides whether a field failure is paid by the manufacturer, and against which dealers and service providers submit warranty claims.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/equipment-service.md](../../../../industry-patterns/equipment-service.md#warranty-or-service-entitlement-standard) | Warranty or Service Entitlement (Standard) |
| [industry-patterns/manufacturing.md](../../../../industry-patterns/manufacturing.md#warranty) | Warranty |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Equipment Agreement](agreement.md) | grants | Warranty or Service Entitlement | 1:M | [equipment-service](../../../../industry-patterns/equipment-service.md) |
| Warranty or Service Entitlement | covers | [Equipment](../../resource/equipment-model/equipment.md) | M:M | [equipment-service](../../../../industry-patterns/equipment-service.md) |
| [Service Level Agreement](service-level-agreement.md) | sets targets for | Warranty or Service Entitlement | 1:M | [equipment-service](../../../../industry-patterns/equipment-service.md) |
| [Service Work Order](../../work/work-effort/service-work-order.md) | is covered by | Warranty or Service Entitlement | M:M | [equipment-service](../../../../industry-patterns/equipment-service.md) |

## Lifecycle

- **Pending → Active**: the start event occurs (installation, shipment, or the contract start date).
- **Active → Suspended**: the granting contract is suspended, for example for non-payment; no coverage while suspended.
- **Suspended → Active**: the suspension is lifted.
- **Active → Expired**: the end date passes, the usage limit is reached, or the included quantity is used up. Terminal.
- **Pending, Active, or Suspended → Cancelled**: the granting agreement is cancelled. Terminal.

## Operations

- activate
- check-coverage
- consume
- suspend
- reinstate
- expire
- cancel

## Integrity rules

1. A coverage check uses the failure date (or the planned service date) and the accepted meter reading at that date: the entitlement applies only if the date is within its effective period, usage is within its usage limit, and its status is Active on that date.
2. A manufacturer warranty starts at the installation date where one is recorded, otherwise at the shipment or sale date; where neither is known, the registration date is used and the check is flagged for review.
3. When several entitlements cover the same work, they apply in this order: manufacturer warranty, extended warranty, service contract, goodwill. Each cost element (parts, labor, travel) is paid by at most one entitlement.
4. Work whose cause code is excluded (misuse, accident, unauthorized modification) or whose parts are excluded wear or consumable parts is billable even inside the period. If the technician's cause code changes covered work into billable work, the customer must approve the charge before it is billed.
5. A Suspended entitlement gives no coverage; the work is billable unless a service manager approves goodwill, recording the reason.
6. An entitlement with an included quantity (for example four preventive visits a year) is consumed when the covered work is completed; once used up, further work of that kind is billable.
