---
type: entity
title: "Duty of Care Case"
---

# Duty of Care Case

Subject: [Travel](../README.md). ABE: [Disruption](README.md).

Specializes: [Case](../../case/case/case.md). Inherit its meaning; apply the refinements below in this context.

## Definition and detail

A managed safety or traveler-support case caused by risk, disruption, emergency, or policy concern.

Logical attributes: Case Identifier; Case Type; Case Status; Priority; Opened At; Traveler; Location; Coordinator; Resolution.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/travel.md](../../../../industry-patterns/travel.md#duty-of-care-case) | Duty of Care Case |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Disruption](disruption.md) | may produce | Duty of Care Case | 1:M | [travel](../../../../industry-patterns/travel.md) |

## Integrity rules

1. A Duty of Care Case names each Traveler it concerns and their last known location, and stays open until every one of them is confirmed safe or handed over to another responsible Party.
2. Traveler location and contact details used for the case are disclosed only to the coordinators and responders working it.
