---
type: entity
title: "Agreement"
---

# Agreement

Subject: [Agreements and Entitlements](../README.md).

Also known as: Master Service Agreement (Crane Rental), Equipment Agreement (Equipment Service), Service Agreement (Professional Services), Customer Agreement (Telecommunications), Supplier Agreement (Travel), Distribution Agreement (Travel).

## Definition and detail

A recorded understanding among Parties that establishes rights, obligations, terms, or constraints.

Logical attributes: Agreement Identifier; Agreement Number; Agreement Type; Agreement Status; Effective Date; Expiration Date; Description.

### In industries

- **Equipment Agreement** (Equipment Service): Sale or Lease of an Equipment item to a Customer, with effective and expiration dates and lifecycle.
- **Service Agreement** (Professional Services): Contractual terms governing the professional service. Attributes: Service Agreement Identifier; Agreement Number; Agreement Type; Agreement Status; Effective Date; Expiration Date; Payment Terms; Billing Frequency; Retainer Amount; Fixed Fee Amount.
- **Customer Agreement** (Telecommunications): An Agreement defining products, terms, commitments, pricing, service levels, responsibilities, and effective periods. Attributes: Agreement Identifier; Agreement Number; Agreement Type; Agreement Status; Provider; Customer; Effective Date; Expiration Date; Currency; Renewal Policy.
- **Master Service Agreement** (Crane Rental): the framework agreed with a large customer (rates, insurance requirements, liability caps, payment terms) under which each rental is issued as its own Rental Agreement referencing it; the rental takes the framework's terms unless it states otherwise. Attributes: Agreement Identifier; Customer; Rate Schedule; Insurance Requirements; Liability Cap; Payment Terms; Effective Date; Expiration Date.
- **Rental Agreement** (Crane Rental): equipment rental with custody, rates, and on-rent and off-rent dates per line; see [Rental Agreement](rental-agreement.md).
- **Supplier Agreement** (Travel): The contract between a distributor or corporate customer and a Supplier for negotiated fares and rates, allotments, commission, and payment terms. Attributes: Agreement Identifier; Supplier; Negotiated Fare or Rate Codes; Commission Terms; Allotment Terms; Effective Date; Expiration Date.
- **Distribution Agreement** (Travel): The terms under which an agency may sell and issue a Supplier's documents: the right to ticket, the commission, and the settlement plan used. Attributes: Agreement Identifier; Supplier; Agency; Ticketing Authority; Commission Terms; Settlement Plan; Effective Date; Expiration Date.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/cross-industry.md](../../../../industry-patterns/cross-industry.md#agreement) | Agreement |
| [industry-patterns/equipment-service.md](../../../../industry-patterns/equipment-service.md#equipment-sales-and-lease) | Equipment Agreement |
| [industry-patterns/professional-services.md](../../../../industry-patterns/professional-services.md#clients-and-engagements) | Service Agreement |
| [industry-patterns/telecommunications.md](../../../../industry-patterns/telecommunications.md#customers-accounts-and-subscriptions) | Customer Agreement |
| [industry-patterns/travel.md](../../../../industry-patterns/travel.md#distribution-and-settlement) | Supplier Agreement |
| [industry-patterns/travel.md](../../../../industry-patterns/travel.md#distribution-and-settlement) | Distribution Agreement |
| [industry-patterns/crane-rental-orchestration.md](../../../../industry-patterns/crane-rental-orchestration.md#quotes-and-rental-agreements) | Master Service Agreement |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| Agreement | includes | [Agreement Role](agreement-role.md) | 1:M | [cross-industry](../../../../industry-patterns/cross-industry.md) |
| Agreement | contains | [Agreement Term](agreement-term.md) | 1:M | [cross-industry](../../../../industry-patterns/cross-industry.md) |
| Agreement | establishes | [Commitment](commitment.md) | 1:M | [cross-industry](../../../../industry-patterns/cross-industry.md) |
| Agreement | establishes | [Entitlement](entitlement.md) | 1:M | [cross-industry](../../../../industry-patterns/cross-industry.md) |
| Service Agreement | governs | [Engagement](engagement.md) | 1:M | [professional-services](../../../../industry-patterns/professional-services.md) |
| Customer Agreement | governs | [Subscription](subscription.md) | 1:M | [telecommunications](../../../../industry-patterns/telecommunications.md) |
| Equipment Agreement | grants | [Warranty or Service Entitlement](warranty-or-service-entitlement.md) | 1:M | [equipment-service](../../../../industry-patterns/equipment-service.md) |
| Equipment Agreement | covers | [Equipment](../../resource/equipment-model/equipment.md) | M:M | [equipment-service](../../../../industry-patterns/equipment-service.md) |

## Lifecycle

- **Draft → Executed**: every party the agreement type requires has accepted it (signature, accepted purchase order, or recorded consent).
- **Executed → In Force**: the effective date is reached.
- **In Force → Suspended → In Force**: performance is paused under the agreement's own terms (for example non-payment); obligations already accrued continue.
- **In Force → Renewed**: a renewal starts a new term period, recorded as new versions of the dated terms; the earlier period's terms remain the record of what happened in it.
- **In Force → Expired**: the expiration date passes without renewal; terminal.
- **Draft, Executed, or In Force → Terminated**: a party ends the agreement under its termination terms, with a reason and an effective date; terminal.
- An amendment changes terms from a stated date by adding new term versions; it does not return the agreement to Draft.

## Operations

- draft
- execute
- amend
- suspend
- reinstate
- renew
- terminate
- expire

## Integrity rules

1. Effective-through dates cannot precede effective-from dates.
2. An Agreement cannot be executed until each [Agreement Role](agreement-role.md) its type requires (for example both provider and customer) is filled by a Party whose acceptance is recorded.
3. Executed terms are never overwritten. An amendment adds [Agreement Term](agreement-term.md) versions effective from a stated date; what was performed, charged, or decided before that date stays governed by the version then in force.
4. Orders, work, entitlements, and charges raised under an Agreement must fall within its effective period and scope; one outside them is refused or needs an amendment first.
5. Termination records the terminating party, the reason, and the effective date. Obligations accrued before that date (final billing, return of property, notice periods) survive it.
