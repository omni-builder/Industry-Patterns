---
type: entity
title: "Partner Service"
---

# Partner Service

Subject: [Service Provisioning and Networks](../README.md). ABE: [Interconnect Agreement](README.md).

## Definition and detail

A Service supplied by or to another Provider: wholesale access, transit, roaming, a leased line from another carrier.

Logical attributes: Partner Service Identifier; Service Type; Direction (bought or sold); Status; Partner; External Reference; Effective From; Effective Through; Related Service.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/telecommunications.md](../../../../industry-patterns/telecommunications.md#partner-service) | Partner Service |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Interconnect Agreement](interconnect-agreement.md) | governs | Partner Service | 1:M | [telecommunications](../../../../industry-patterns/telecommunications.md) |

## Integrity rules

1. A bought Partner Service used in a customer service is linked to that service, so a partner fault and its SLA credit can be traced to the affected customers.
