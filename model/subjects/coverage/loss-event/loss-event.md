---
type: entity
title: "Loss Event"
---

# Loss Event

Subject: [Insurance Coverage and Claims](../README.md). ABE: [Loss Event](README.md).

## Definition and detail

An occurrence or circumstance (a collision, a fire, a storm, an injury, an allegation of a wrongful act) that may give rise to one or more Claims, on one or several Policies. Its date and cause decide which policy term responds and which coverages and exclusions apply.

Logical attributes: Loss Event Identifier; Loss Date and Time (or Occurred Start and Occurred End for a continuing loss); Loss Cause (peril: wind, hail, fire, water, collision, theft, liability allegation); Loss Location; Jurisdiction; Description; First Reported Date; Catastrophe Code; Authority Report Reference (police, fire); Event Status.

ACORD loss notices and claim messages call the loss date the "date of loss"; a catastrophe code is the serial number an industry catastrophe service (in the US, Property Claim Services) assigns to a declared catastrophe.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/insurance.md](../../../../industry-patterns/insurance.md#loss-event) | Loss Event |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| Loss Event | gives rise to | [Claim](../coverage/insurance-claim.md) | 1:M | [insurance](../../../../industry-patterns/insurance.md) |

## Operations

- record
- assign-catastrophe

## Integrity rules

1. The loss date is not after the first reported date, and the first reported date is not in the future.
2. A loss in the area and period of a declared catastrophe carries its Catastrophe Code; catastrophe reinsurance recoveries and catastrophe reporting are built from it, so a loss coded after the fact updates every claim of the event.
3. One Loss Event may give rise to claims on several Policies of the same Insurer (two insured vehicles in one collision). Those claims share the Loss Event, so per-occurrence limits, deductibles and reinsurance retentions are applied once per occurrence and not once per claim.
