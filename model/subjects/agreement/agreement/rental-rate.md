---
type: entity
title: "Rental Rate"
---

# Rental Rate

Subject: [Agreements and Entitlements](../README.md). ABE: [Agreement](README.md).

Specializes: [Agreement Term](agreement-term.md). Inherit its meaning; apply the refinements below in this context.

## Definition and detail

The agreed basis on which a [Rental Agreement Line](rental-agreement-line.md) is charged: an amount per period, per hour, per occurrence, or as a percentage, with its minimum, the usage it includes, and the multiplier for usage beyond it. It is fixed on the agreement; the published rate it came from stays on the [Price List](../../product/offering/price-list.md).

Logical attributes: Rate Identifier; Rental Agreement Line; Charge Type; Rate Basis (hour, day, week, 4-week, month, occurrence, percentage); Amount; Currency; Minimum Quantity; Included Usage per Period; Shift Basis (single, double, triple); Overtime Multiplier; Premium-Time Multiplier; Travel Basis; Capping Applies; Source Price List Entry; Effective From; Effective Through.

Charge types commonly include time rental, operator labor, travel, mobilization, demobilization, assembly, dismantle, standby, cancellation, and damage waiver.

### In industries

- **Rental Rate** (Crane Rental): Operated cranes are usually rated by the hour with a minimum call (commonly 4 hours), travel charged portal to portal, and operator overtime at 1.5 times after 8 hours on a weekday or outside the normal shift and 2 times on Sundays and public holidays, as the operator's labor agreement sets. Bare rental is rated by the day, week, and 4-week period on a single-shift allowance of 8 hours a day, 40 a week, and 160 per 4 weeks. Tower cranes are rated monthly with separate lump sums for erection, climbing, and dismantling. Mobilization and demobilization of large cranes include the counterweight and boom trucks, permits, and escorts. Attributes: Crane Capacity Class; Operator Included; Counterweight Trucks Included; Permit and Escort Included.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/crane-rental-orchestration.md](../../../../industry-patterns/crane-rental-orchestration.md#rental-rate) | Rental Rate |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Rental Line](rental-agreement-line.md) | is charged by | Rental Rate | 1:M | [crane-rental-orchestration](../../../../industry-patterns/crane-rental-orchestration.md) |

## Integrity rules

1. A line has at most one rate of each charge type and basis in force on any date; rates of the same type and basis with overlapping effective periods on one line are refused.
2. When Capping Applies, the time charge for a span is the lowest that the line's rates allow: daily charges within a week never exceed the weekly rate, and weekly charges within a 4-week period never exceed the 4-week rate. **Default:** capping applies to bare rental and not to hourly operated rental.
3. Usage beyond the Included Usage per Period, measured by the hour meter in [Usage Records](../../measurement/usage-record/usage-record.md), is charged at the period rate divided by the included hours, times the Overtime Multiplier. Usage without meter or timesheet evidence is not charged as overtime.
4. The billed quantity for a call or line is the greater of the actual quantity and the Minimum Quantity.
5. Standby (crane and crew on site and available but held by the customer, the site, or weather) is charged at the standby rate where the agreement has one and at the operating rate otherwise. Delay caused by the provider and breakdown time are never charged as standby.
6. A one-time charge (mobilization, demobilization, assembly, dismantle, permit, escort) is raised once per occurrence and must reference the event that evidences it: the transport movement, setup activity, or permit.
7. A damage waiver is a percentage of the time-rental charges of the lines it covers, and applies only while no valid certificate of insurance is on file for those lines.
