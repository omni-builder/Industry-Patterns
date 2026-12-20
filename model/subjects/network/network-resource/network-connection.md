---
type: entity
title: "Network Connection"
---

# Network Connection

Subject: [Service Provisioning and Networks](../README.md). ABE: [Network Resource](README.md).

## Definition and detail

A relationship connecting two or more Endpoints or Resources, such as a link in the topology or a cross-connect.

Logical attributes: Connection Identifier; Connection Type; Status; Endpoint A; Endpoint B; Capacity; Technology; Effective From; Effective Through.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/telecommunications.md](../../../../industry-patterns/telecommunications.md#network-connection) | Network Connection |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| Network Connection | connects | [Network Endpoint](network-endpoint.md) | M:M | [telecommunications](../../../../industry-patterns/telecommunications.md) |

## Integrity rules

1. Both endpoints of a connection use compatible technology and the connection capacity does not exceed the smaller endpoint capacity.
