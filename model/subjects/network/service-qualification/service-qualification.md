---
type: entity
title: "Service Qualification"
---

# Service Qualification

Subject: [Service Provisioning and Networks](../README.md). ABE: [Service Qualification](README.md).

## Definition and detail

A controlled evaluation of whether and how a requested Service can be delivered at a location or to an endpoint, by when, and at what characteristics.

Logical attributes: Qualification Identifier; Qualification Type; Status; Requested At; Completed At; Offering; Location; Requested Characteristics; Result; Valid Through.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/telecommunications.md](../../../../industry-patterns/telecommunications.md#service-qualification) | Service Qualification |
| TM Forum Open API TMF645 | Check Service Qualification |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Service Request](../../request/request/service-request.md) | receives | Service Qualification | 1:M | [telecommunications](../../../../industry-patterns/telecommunications.md) |
| Service Qualification | produces | [Qualification Result](qualification-result.md) | 1:M | [telecommunications](../../../../industry-patterns/telecommunications.md) |

## Lifecycle

- **Requested → In Progress → Done**: every result is set (qualified, unqualified, conditionally qualified, or build required).
- **Done → Expired**: the validity date passes. Terminal.
- **In Progress → Failed**: a source of evidence (coverage, capacity, address) could not be reached; the qualification is repeated, not assumed.

## Operations

- request
- evaluate
- complete
- expire

## Integrity rules

1. A qualification is valid until its Valid Through date (default 30 days for fixed access, the same day for capacity-dependent results); a Product Order submitted after that relies on a new qualification.
2. Commercial eligibility, geographic coverage, technical feasibility, available capacity, and committed delivery date are separate results; a positive result on one does not imply the others.
3. The address or location is validated against the address reference before evaluation; an unmatched address gives an unqualified result with that reason, not a guess.
