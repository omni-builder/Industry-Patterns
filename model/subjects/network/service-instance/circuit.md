---
type: entity
title: "Circuit"
---

# Circuit

Subject: [Service Provisioning and Networks](../README.md). ABE: [Service Instance](README.md).

## Definition and detail

A managed end-to-end or segment connectivity construct between two Network Endpoints, its A end and its Z end.

Logical attributes: Circuit Identifier; Circuit Number; Circuit Type; Circuit Status; Bandwidth; A-End Endpoint; Z-End Endpoint; Protection Type; Effective From; Effective Through.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/telecommunications.md](../../../../industry-patterns/telecommunications.md#circuit) | Circuit |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| Circuit | terminates at A end | [Network Endpoint](network-endpoint.md) | M:1 | [telecommunications](../../../../industry-patterns/telecommunications.md) |
| Circuit | terminates at Z end | [Network Endpoint](network-endpoint.md) | M:1 | [telecommunications](../../../../industry-patterns/telecommunications.md) |
