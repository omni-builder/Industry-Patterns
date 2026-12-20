---
type: entity
title: "Rental Agreement Line"
---

# Rental Agreement Line

Subject: [Agreements and Entitlements](../README.md). ABE: [Agreement](README.md).

Also known as: Rental Line (Crane Rental).

## Definition and detail

One item of equipment rented under a [Rental Agreement](rental-agreement.md), with its own rates, its on-rent and off-rent dates, and its own status. A line may be booked for a requested model or capacity before a specific unit is assigned, and the unit may be exchanged while the line continues.

Logical attributes: Line Identifier; Line Number; Rental Agreement; Requested Equipment Model or Capacity; Assigned Equipment; Supply Source (own fleet or cross-hire); Linked Hire-In Line; Planned On-Rent; Planned Off-Rent; On-Rent At; Off-Hire Requested At; Off-Hire Reference; Off-Rent At; Minimum Rental Period; Billed Through; Line Status.

### In industries

- **Rental Line** (Crane Rental): A crane, attachment, or support unit (counterweight truck, mats, man basket) on the rental contract. For operated rental the operator's time is charged on the same line or on a labor line linked to it. Attributes: Equipment Model or Capacity Class; Fleet Number; Service Model; Charging Start Basis; Off-Hire Reference; Collection Site; Hour Meter at On-Rent; Hour Meter at Off-Rent.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/crane-rental-orchestration.md](../../../../industry-patterns/crane-rental-orchestration.md#rental-line) | Rental Line |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Rental Agreement](rental-agreement.md) | contains | Rental Line | 1:M | [crane-rental-orchestration](../../../../industry-patterns/crane-rental-orchestration.md) |
| Rental Line | is charged by | [Rental Rate](rental-rate.md) | 1:M | [crane-rental-orchestration](../../../../industry-patterns/crane-rental-orchestration.md) |
| Rental Line | rents | [Crane Asset](../../resource/equipment-model/equipment.md) | M:0..1 at a time | [crane-rental-orchestration](../../../../industry-patterns/crane-rental-orchestration.md) |
| Rental Line | is supplied by | Rental Line | 0..1:0..1 (cross-hire) | [crane-rental-orchestration](../../../../industry-patterns/crane-rental-orchestration.md) |
| Rental Line | produces | [Charge Event](../../finance/invoice/charge.md) | 1:M | [crane-rental-orchestration](../../../../industry-patterns/crane-rental-orchestration.md) |

## Lifecycle

- **Booked → On Rent**: the equipment is delivered to the site, or leaves the yard when the agreement charges from dispatch; the actual on-rent time is recorded.
- **On Rent → Suspended → On Rent**: the unit breaks down through no fault of the customer; rent is suspended from the reported time until the unit is repaired or exchanged.
- **On Rent → Called Off**: the customer gives off-hire notice; the provider issues an off-hire reference and records the notice time.
- **Called Off → Off Rent**: rent stops (see rule 4) and the unit is collected or returned.
- **Off Rent → Closed**: the return inspection is complete and the final rent, damage, fuel, and cleaning charges are raised; terminal.
- **Booked → Cancelled**: cancelled before going on rent, with any cancellation charge; terminal.
- An exchange of unit keeps the line On Rent and records each unit's period on it.

## Operations

- book
- assign-unit
- put-on-rent
- exchange-unit
- suspend-rent
- resume-rent
- call-off
- take-off-rent
- bill-period
- close
- cancel

## Integrity rules

1. A line cannot go on rent until an [Equipment](../../resource/equipment-model/equipment.md) unit is assigned that meets the requested model or capacity, and that unit has a current [Release for Service](../../case/decision/release-for-service.md) for the line's configuration.
2. One unit cannot be on rent on two lines with overlapping on-rent periods; the second put-on-rent is refused.
3. The on-rent time is the actual time from delivery or dispatch evidence, never the planned time. **Default:** bare rental goes on rent at delivery to the site; operated rental is charged portal to portal, from leaving the yard until returning to it.
4. Rent stops at the off-hire notice time when the unit is available for collection at the agreed place. When the customer prevents collection (site locked, unit not accessible or not cleared), rent continues until the unit can be collected. Off-rent can never precede on-rent.
5. A line is charged at least its Minimum Rental Period, even when called off earlier. **Default:** 4 hours per call for operated cranes rented by the hour; 1 day for bare rental.
6. Time suspended for a breakdown not caused by the customer is not charged, neither for the equipment nor for operator standby. A breakdown caused by misuse is charged and is recorded as a [Damage Report](../../case/case/incident.md).
7. An exchanged unit must satisfy the same [Resource Requirement](../../scheduling/demand/requirement.md) and, for a planned lift, the configuration and capacity of the approved [Lift Plan](../../document/controlled-document/lift-plan.md). A smaller or different unit needs the customer's acceptance as a change order and a revised Lift Plan; otherwise the exchange is refused.
8. A line supplied by cross-hire references the hire-in line with the supplier. When the hire-out line is called off, the hire-in line must be called off with the supplier on the same day or reallocated to another hire-out line; a hire-in line on rent with no hire-out line for more than one working day is reported for decision. The cross-hired unit's current inspection and certification evidence from the supplier must be on file before it goes on rent to the customer.
9. Rent is billed by period up to Billed Through, and a period is never billed twice; corrections to an invoiced period are made by credit and re-bill. **Default:** a 28-day cycle from the on-rent date for long-term rentals; weekly, or on off-rent when sooner, for short rentals.
