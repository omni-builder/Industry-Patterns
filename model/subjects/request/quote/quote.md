---
type: entity
title: "Quote"
---

# Quote

Subject: [Requests, Quotes, and Orders](../README.md). ABE: [Quote](README.md).

Also known as: Service Estimate (Service Management), Quote (Crane Rental), Quote (Insurance), Telecommunications Quote (Telecommunications), Travel Offer (Travel), Service Quote (Equipment Service), Patient Responsibility Estimate (Health Care).

## Definition and detail

A time-bounded, versioned proposal of what would be supplied, at what price, and on what terms and assumptions, which the customer may accept to create an Order or Agreement. A Quote is not an Invoice and not a Work Order: it commits nothing until accepted.

Logical attributes: Quote Identifier; Quote Number; Quote Status; Version; Issued Date; Expiration Date; Customer; Currency; Total Amount; Assumptions; Accepted Date.

### In industries

- **Service Estimate** (Service Management): A versioned pre-work proposal describing service scope, labor, material, price, assumptions, validity, and customer acceptance.
- **Service Quote** (Equipment Service): The estimate of labor, parts, and travel for billable repair work found on diagnosis or requested before a depot repair, which the customer must accept before the work goes ahead; acceptance sets the work order's approved amount. Attributes: Quote Identifier; Service Work Order; Equipment; Labor Hours; Parts; Travel; Total Amount; Valid Until; Accepted By; Accepted At.

- **Quote** (Crane Rental): A time-bounded commercial proposal responding to a Lift Request. Attributes: Quote Identifier; Quote Number; Quote Status; Issued Date; Expiration Date; Customer; Request; Currency; Estimated Total; Prepared By; Assumptions; Exclusions.
- **Quote** (Insurance): A time-bounded proposed combination of Coverages, terms, premium, conditions, and assumptions. Attributes: Quote Identifier; Quote Number; Quote Status; Requested Date; Quoted Date; Expiration Date; Currency; Total Premium; Producer; Product Version.
- **Telecommunications Quote** (Telecommunications): A time-bounded proposal of products, services, installation, recurring charges, usage rates, commitments, and assumptions. Attributes: Quote Identifier; Quote Number; Quote Status; Issued Date; Expiration Date; Customer; Currency; Total One-Time Charge; Estimated Recurring Charge.
- **Travel Offer** (Travel): A time-limited, priced proposal returned to a shopping request for stated Travelers or occupancy, built by the Supplier itself (in air, an NDC offer) or assembled by a distributor; its expiry is the price guarantee, and acceptance creates the [Booking](../../travel/booking/booking.md). Lifecycle: Priced → Accepted, or Expired, Repriced, or Withdrawn. Attributes: Offer Identifier; Offer Status; Created At; Expires At; Currency; Total Price; Channel; Supplier; Travelers or Occupancy; Offer Source.
- **Patient Responsibility Estimate** (Health Care): Before a scheduled service, the amount the Patient is expected to owe after coverage (copayment, remaining deductible, coinsurance), from the verified benefits and the contracted rate. For uninsured or self-pay Patients it is the No Surprises Act good-faith estimate, due within one business day of scheduling a service three or more business days ahead (three business days when scheduled ten or more business days ahead); a bill $400 or more above it can be disputed. See [Patient Responsibility Estimate](../../../../industry-patterns/health-care.md#patient-responsibility-estimate).

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/travel.md](../../../../industry-patterns/travel.md#travel-offer) | Travel Offer |
| [industry-patterns/crane-rental-orchestration.md](../../../../industry-patterns/crane-rental-orchestration.md#quote) | Quote |
| [industry-patterns/insurance.md](../../../../industry-patterns/insurance.md#quote) | Quote |
| [industry-patterns/telecommunications.md](../../../../industry-patterns/telecommunications.md#telecommunications-quote) | Telecommunications Quote |
| [industry-patterns/equipment-service.md](../../../../industry-patterns/equipment-service.md#service-quote-standard) | Service Quote (Standard) |
| [industry-patterns/health-care.md](../../../../industry-patterns/health-care.md#patient-responsibility-estimate) | Patient Responsibility Estimate |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| Quote | establishes | [Job Order](../../work/work-effort/work-order.md) | 1:M | [crane-rental-orchestration](../../../../industry-patterns/crane-rental-orchestration.md) |
| Quote | establishes | [Rental Agreement](../../agreement/agreement/rental-agreement.md) | 1:0..1 | [crane-rental-orchestration](../../../../industry-patterns/crane-rental-orchestration.md) |
| [Lift Request](../request/service-request.md) | produces | Quote | 1:M | [crane-rental-orchestration](../../../../industry-patterns/crane-rental-orchestration.md) |
| Quote | contains | [Quote Line](quote-line.md) | 1:M | [crane-rental-orchestration](../../../../industry-patterns/crane-rental-orchestration.md) |
| Quote | contains | [Quote Option](../../coverage/underwriting-case/quote-option.md) | 1:M | [insurance](../../../../industry-patterns/insurance.md) |
| Travel Offer | contains | [Offer Item](../../travel/booking/offer-item.md) | 1:M | [travel](../../../../industry-patterns/travel.md) |
| Travel Offer | is accepted as | [Booking](../../travel/booking/booking.md) | 1:0..1 | [travel](../../../../industry-patterns/travel.md) |
| [Service Work Order](../../work/work-effort/service-work-order.md) | may require | Service Quote | 1:M | [equipment-service](../../../../industry-patterns/equipment-service.md) |

## Lifecycle

- **Draft → Priced**: the lines are priced against the price list, rules, and discounts in force; the price basis is recorded.
- **Priced → Pending Approval → Priced**: a price, discount, margin, or term outside the preparer's authority waits for approval.
- **Priced → Issued**: the Quote is sent to the customer with its validity date; from then on its content is fixed.
- **Issued → Revised**: a change of scope, price, or terms creates a new version (Draft); the earlier version becomes Superseded.
- **Issued → Accepted**: the customer accepts it before it expires. Terminal; it establishes the Order or Agreement.
- **Issued → Rejected**: the customer declines it, with a reason. Terminal.
- **Issued → Expired**: the validity date passes without acceptance. Terminal; a later request needs a new or revised Quote.
- **Draft, Priced, or Issued → Withdrawn**: the supplier withdraws it before acceptance. Terminal.

## Operations

- draft
- price
- issue
- revise
- accept
- reject
- expire
- withdraw

## Integrity rules

1. An accepted Quote is not changed: a revision creates a new version, and the accepted version remains the record of what the customer accepted.
2. Only one version of a Quote is open (Draft, Priced, or Issued) at a time; issuing a revision supersedes the earlier version, which can no longer be accepted.
3. A Quote can be accepted only while Issued and on or before its Expiration Date, and only by a person authorized to commit the customer; acceptance records who accepted, when, and the version accepted.
4. An Issued Quote's lines, prices, assumptions, and exclusions are not edited; any change is a revision.
5. A Quote is issued only after required approvals are recorded: a discount, margin, or term outside the preparer's authority needs approval by the role that holds it.
6. Accepting a Quote creates at most one Order or Agreement from it; the accepted prices and terms carry over unchanged, and differences are a new Quote or an amendment.
