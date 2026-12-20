---
type: entity
title: "Circuit"
---

# Circuit

Subject: [Service Provisioning and Networks](../README.md). ABE: [Network Resource](README.md).

## Definition and detail

A managed end-to-end or segment connectivity construct between two Network Endpoints, its A end and its Z end.

Logical attributes: Circuit Identifier; Circuit Number; Circuit Type; Circuit Status; Bandwidth; A-End Endpoint; Z-End Endpoint; Protection Type; Path; Diverse From; Effective From; Effective Through.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/telecommunications.md](../../../../industry-patterns/telecommunications.md#circuit) | Circuit |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| Circuit | terminates at A end | [Network Endpoint](network-endpoint.md) | M:1 | [telecommunications](../../../../industry-patterns/telecommunications.md) |
| Circuit | terminates at Z end | [Network Endpoint](network-endpoint.md) | M:1 | [telecommunications](../../../../industry-patterns/telecommunications.md) |

## Lifecycle

- **Designed → Installed**: the path is built and both ends are connected.
- **Installed → In Service**: end-to-end tests pass and the circuit carries a service.
- **In Service → Disconnected**: the last service using it is terminated or moved; terminal, the identifier is kept for history.

## Operations

- design
- install
- place-in-service
- reroute
- disconnect

## Integrity rules

1. The A end and Z end are different endpoints, and the circuit bandwidth does not exceed the capacity of either endpoint.
2. A circuit ordered with route diversity shares no component, duct, or node with the circuit it must be diverse from; a design that does is refused.
3. Rerouting keeps the circuit identifier and records the old and new path with effective dates.
