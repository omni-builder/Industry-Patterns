---
type: entity
title: "Equipment Meter"
---

# Equipment Meter

Subject: [Resources and Assets](../README.md). ABE: [Equipment Model](README.md).

## Definition and detail

A counter on one equipment item that accumulates its use in one unit (operating hours, distance, cycles, starts, throughput), from which readings are taken. Meter-based maintenance and usage-based charging rely on its readings ([Usage Records](../../measurement/usage-record/usage-record.md)), so the meter's own facts (its unit, where it rolls over, when it was replaced) decide whether a reading is believable.

Logical attributes: Meter Identifier; Equipment; Meter Type; Unit; Rollover Value; Installed Date; Starting Reading; Replaced Date; Last Accepted Reading; Last Reading Time; Lifetime Use; Average Daily Use; Status.

### In industries

- **Equipment Meter** (Equipment Service): The hour meter, odometer, or cycle counter whose readings, taken by technicians or customers or received from the machine, drive meter-based preventive maintenance and usage limits of warranties.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/equipment-service.md](../../../../industry-patterns/equipment-service.md#equipment-meter-standard) | Equipment Meter (Standard) |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Equipment](equipment.md) | has | Equipment Meter | 1:M | [equipment-service](../../../../industry-patterns/equipment-service.md) |
| Equipment Meter | records | [Meter Reading](../../measurement/usage-record/usage-record.md) | 1:M | [equipment-service](../../../../industry-patterns/equipment-service.md) |

## Lifecycle

- **Active → Replaced**: the physical meter is changed; a new meter is installed with its starting reading, and lifetime use carries over. Terminal for the old meter.
- **Active → Retired**: the equipment is retired. Terminal.

## Operations

- install
- record-reading
- accept-reading
- replace
- retire

## Integrity rules

1. A reading lower than the last accepted reading is refused unless it is recorded as a rollover (the last reading was within 10 percent of the rollover value; use since then is rollover value minus last reading plus new reading) or follows a meter replacement.
2. A reading that implies use above the plausible maximum for the meter type (for operating hours: more than 24 hours per elapsed calendar day since the last reading) is held for review and is not used for maintenance due dates or charging until a supervisor accepts or corrects it.
3. A reading's time cannot be in the future or before the meter's installation. A backdated reading must lie between the accepted readings before and after it in time.
4. Lifetime use is the sum of use across the equipment's successive meters of the same type; replacing a meter never resets the equipment's accumulated use.
5. Only accepted readings move a [Maintenance Requirement](maintenance-requirement.md)'s due point or consume a usage-limited entitlement.
