---
type: entity
title: "Network Endpoint"
---

# Network Endpoint

Subject: [Service Provisioning and Networks](../README.md). ABE: [Network Resource](README.md).

## Definition and detail

A termination or attachment point through which a Service or Connection participates in a Network: a customer premises demarcation point, a port, a logical interface.

Logical attributes: Endpoint Identifier; Endpoint Type; Status; Resource; Location; Address or Identifier; Capacity; Direction.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/telecommunications.md](../../../../industry-patterns/telecommunications.md#network-endpoint) | Network Endpoint |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Circuit](circuit.md) | terminates at A end | Network Endpoint | M:1 | [telecommunications](../../../../industry-patterns/telecommunications.md) |
| [Circuit](circuit.md) | terminates at Z end | Network Endpoint | M:1 | [telecommunications](../../../../industry-patterns/telecommunications.md) |

## Integrity rules

1. An endpoint belongs to exactly one Network Resource and one location; a customer-site endpoint is at the service location of the services that terminate on it.
