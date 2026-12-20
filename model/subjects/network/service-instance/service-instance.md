---
type: entity
title: "Service Instance"
---

# Service Instance

Subject: [Service Provisioning and Networks](../README.md). ABE: [Service Instance](README.md).

## Definition and detail

An individually managed realization of a Service Specification: a service actually designed, provisioned, or running for a customer or for the network, with its own characteristics, resource assignments, status, and dates.

Logical attributes: Service Identifier; Service Number; Service Type; Service Status; Specification Version; Service Location; Start Date; End Date; Provider; Suspension Reason.

A Service Instance is either a [Customer-Facing Service](customer-facing-service.md), which realizes what the customer bought, or a [Resource-Facing Service](resource-facing-service.md), which implements customer-facing services on network resources. The two are specializations because their rules differ: only customer-facing services carry customer trouble, SLAs, and commercial links.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/telecommunications.md](../../../../industry-patterns/telecommunications.md#service-instance) | Service Instance |
| TM Forum SID / Open API TMF638 | Service (Service Inventory) |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Service Order Item](../service-order/service-order-item.md) | creates or changes | Service Instance | M:1 | [telecommunications](../../../../industry-patterns/telecommunications.md) |
| Service Instance | instantiates | [Service Specification](../service-specification/service-specification.md) | M:1 | [telecommunications](../../../../industry-patterns/telecommunications.md) |
| Service Instance | has | [Service Characteristic](service-characteristic.md) | 1:M | [telecommunications](../../../../industry-patterns/telecommunications.md) |
| Service Instance | uses | [Network Resource](../network-resource/network-resource.md) | M:M through assignment | [telecommunications](../../../../industry-patterns/telecommunications.md) |
| [Service Activation](../service-activation/service-activation.md) | activates | Service Instance | M:1 | [telecommunications](../../../../industry-patterns/telecommunications.md) |
| [Trouble Ticket](../../case/case/case.md) | concerns | Service Instance | M:1 | [telecommunications](../../../../industry-patterns/telecommunications.md) |
| Service Instance | produces | [Usage Event](../../measurement/usage-record/usage-record.md) | 1:M | [telecommunications](../../../../industry-patterns/telecommunications.md) |

## Lifecycle

The service inventory status is separate from the order status and from the billing status of the [Product Instance](../../product/product-instance/product-instance.md) it supports.

- **Designed → Reserved**: resources and identifiers are reserved for the design (service order item in progress).
- **Reserved → Inactive**: the service is provisioned on the network but not yet released for use.
- **Inactive → Active**: a [Service Activation](../service-activation/service-activation.md) is recorded with its blocking tests passed.
- **Active → Restricted**: some use is barred (for example outgoing calls or roaming barred under a dunning step, or a usage cap reached); incoming service continues.
- **Active or Restricted → Suspended**: all use except legally required access is barred, at the customer's request, for non-payment, or for fraud; the service keeps its identifiers and resources.
- **Restricted or Suspended → Active**: the reason for the bar is removed (payment received, fraud cleared, customer request).
- **Any → Terminated**: a delete action completes; resources are released and identifiers go to quarantine. Terminal.

## Operations

- design
- reserve
- provision
- activate
- modify
- restrict
- suspend
- resume
- migrate
- terminate

## Integrity rules

1. A Service Instance refers to exactly one [Service Specification](../service-specification/service-specification.md) version. Moving it to another version is a modify action on a [Service Order Item](../service-order/service-order-item.md), never an edit of the instance.
2. A Service Instance becomes Active only through a [Service Activation](../service-activation/service-activation.md) whose blocking [Activation Tests](../service-activation/activation-test.md) passed or were waived by an authorized role.
3. Every change to characteristics or resource assignments is effective-dated; the configuration and resources in force at any past instant can be reconstructed for billing disputes, lawful requests, and fault history.
4. Restriction or suspension records its reason (customer request, non-payment, fraud, regulatory). A non-payment bar is lifted only by the collections decision (payment received or payment arrangement agreed), not by a customer service request.
5. A restricted or suspended voice service still permits emergency calls where the jurisdiction requires it.
6. Suspension keeps identifier and resource assignments; only termination releases them, and released identifiers enter quarantine (see [Communication Identifier](../network-resource/communication-identifier.md)).
7. A Service Instance with active dependent services (a resource-facing service still used by another customer-facing service, or child services) cannot be terminated unless the same order terminates or re-homes the dependants.
