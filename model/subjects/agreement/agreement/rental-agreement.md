---
type: entity
title: "Rental Agreement"
---

# Rental Agreement

Subject: [Agreements and Entitlements](../README.md).

Specializes: [Agreement](agreement.md). Inherit its meaning; apply the refinements below in this context.

## Definition and detail

An Agreement under which a provider gives a customer the use of equipment for a period, at agreed rates, with stated responsibility for its custody, operation, insurance, maintenance, and return. Each rented item is a [Rental Agreement Line](rental-agreement-line.md) with its own rates and on-rent and off-rent dates.

Logical attributes: Agreement Identifier; Agreement Number; Agreement Type; Agreement Status; Customer; Provider; Direction (hire-out to a customer, or hire-in from another rental company); Service Model (bare, operated, or managed); Delivery Site; Effective Date; Expiration Date; Currency; Billing Terms; Billing Cycle; Charging Start Basis; Off-Hire Notice Terms; Cancellation Terms; Insurance Requirement; Damage Waiver Elected; Customer Purchase Order Reference; Master Agreement Reference.

### In industries

- **Rental Agreement** (Crane Rental): The rental contract for cranes and lifting services. Three service models carry different duties. In **bare rental** (dry hire) the customer supplies the operator and directs the work; the provider supplies a released machine. In **operated rental** (wet hire, operated and maintained, CPA hire in the UK) the provider supplies the crane and a qualified operator, while the customer plans and directs the lift. In a **managed lift** (contract lift) the provider also plans and supervises the lift and supplies the rigging crew. A **cross-hire** is a hire-in Rental Agreement under which the provider rents a crane from another rental company to supply its own customer. Attributes: Service Model; Lift Planning Responsibility; Rigging Responsibility; Ground Preparation Responsibility; Permit Responsibility; Named Customer Operators (bare rental); Certificate of Insurance Reference; Project; Job Order.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/crane-rental-orchestration.md](../../../../industry-patterns/crane-rental-orchestration.md#quotes-and-rental-agreements) | Rental Agreement |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| Rental Agreement | governs | [Job Order](../../work/work-effort/work-order.md) | 1:M | [crane-rental-orchestration](../../../../industry-patterns/crane-rental-orchestration.md) |
| Rental Agreement | contains | [Rental Line](rental-agreement-line.md) | 1:M | [crane-rental-orchestration](../../../../industry-patterns/crane-rental-orchestration.md) |
| [Quote](../../request/quote/quote.md) | establishes | Rental Agreement | 1:0..1 | [crane-rental-orchestration](../../../../industry-patterns/crane-rental-orchestration.md) |
| Rental Agreement | requires | [Certificate of Insurance](../../document/evidence/evidence.md) | 1:0..M | [crane-rental-orchestration](../../../../industry-patterns/crane-rental-orchestration.md) |

## Lifecycle

- **Draft → Executed**: the customer signs the agreement or issues a purchase order that accepts the quoted terms; rates and responsibilities are fixed from this point.
- **Executed → Active**: the first line goes on rent.
- **Active → Suspended → Active**: the customer account goes on credit hold; no further line may go on rent until the hold is lifted, while lines already on rent keep accruing.
- **Active → Completed**: every line is off rent and closed and the final invoice is issued.
- **Completed → Closed**: all charges are paid or written off and no dispute is open; terminal.
- **Draft or Executed → Cancelled**: cancelled before any line goes on rent, with the cancellation charge the terms provide; terminal.
- A change of rate, period, or scope during the agreement is an amendment (a Change Order), recorded as new term versions effective from a stated date; it never rewrites periods already invoiced.

## Operations

- draft
- execute
- amend
- suspend
- reinstate
- cancel
- complete
- close

## Integrity rules

1. No [Rental Agreement Line](rental-agreement-line.md) may go on rent before the agreement is executed; a delivery against an unexecuted agreement is refused unless an authorized person records an override with a reason.
2. Rates are copied from the [Price List](../../product/offering/price-list.md) into [Rental Rates](rental-rate.md) at execution. A later price-list change does not change an executed agreement; a rate change on an active agreement needs an amendment effective from a stated date that is not earlier than the last invoiced period.
3. For bare rental, before a line goes on rent the agreement must hold either a [certificate of insurance](../../document/evidence/evidence.md) valid through the line's planned off-rent date, covering physical damage to the rented equipment for at least its stated replacement value and naming the provider as loss payee, or an elected damage waiver; otherwise put-on-rent is refused. When the certificate lapses during the rental, the damage waiver applies from the lapse date unless a renewed certificate is received.
4. For bare rental of equipment whose operation the jurisdiction restricts to certified operators (in the US, cranes over 2,000 lb capacity used in construction require an operator certified for the crane's type and capacity), the customer names its operators and confirms their certification; the provider records the confirmation before the line goes on rent.
5. For operated rental and managed lifts, the agreement assigns each of these responsibilities to a named party before execution: lift planning, rigging, signal person, ground preparation and bearing capacity, permits, and site traffic control. Execution is refused while any of them is unassigned. Under a managed lift, lift planning is always the provider's.
6. No line may go on rent while the customer account is on credit hold or over its [credit limit](../../party/customer-account/credit-limit.md), unless a credit authority records an override for that line.
7. A cancellation after the cut-off in the Cancellation Terms incurs the cancellation charge stated there. **Default:** cut-off 24 hours before scheduled dispatch for a crane that travels assembled; once mobilization has started for a crane that is assembled on site. The charge is the minimum call charge plus the mobilization costs already incurred.
8. A hire-in (cross-hire) agreement names the provider as customer and the other rental company as provider; each of its lines must be linked to the hire-out line it supplies (see [Rental Agreement Line](rental-agreement-line.md#integrity-rules)). Where the customer's agreement forbids subcontracting, cross-hire needs the customer's written consent before the hire-in line goes on rent.
