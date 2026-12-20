---
type: entity
title: "Customer-Facing Service"
---

# Customer-Facing Service

Subject: [Service Provisioning and Networks](../README.md). ABE: [Service Instance](README.md).

Specializes: [Service Instance](service-instance.md). Inherit its meaning; apply the refinements below in this context.

## Definition and detail

A Service Instance that realizes all or part of a [Product Instance](../../product/product-instance/product-instance.md) and that the customer knows about: a voice line, a broadband access service, a mobile data service, an internet access VPN site. The customer can order changes to it, report trouble on it, and hold the provider to an SLA for it.

Logical attributes: Service Identifier; Service Number; Service Status; Specification Version; Product Instance; Service Location; Customer-Visible Characteristics; Start Date; End Date.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/telecommunications.md](../../../../industry-patterns/telecommunications.md#customer-facing-service) | Customer-Facing Service |
| TM Forum SID | CustomerFacingService |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Product Instance](../../product/product-instance/product-instance.md) | is realized by | Customer-Facing Service | M:M | [telecommunications](../../../../industry-patterns/telecommunications.md) |
| Customer-Facing Service | is implemented by | [Resource-Facing Service](resource-facing-service.md) | M:M | [telecommunications](../../../../industry-patterns/telecommunications.md) |

## Integrity rules

1. An active Customer-Facing Service realizes at least one active or suspended Product Instance. A Customer-Facing Service left with none after an order completes is terminated by that order.
2. A Customer-Facing Service cannot be activated until every Resource-Facing Service that implements it is active.
3. Trouble Tickets, SLA measurements, and customer outage notifications are stated against Customer-Facing Services, never directly against resources.
4. The activation date of the Customer-Facing Service is the billing start date of the Product Instance it realizes, unless the agreement sets billing from customer acceptance.
