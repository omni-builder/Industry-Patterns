---
type: entity
title: "Network Resource"
---

# Network Resource

Subject: [Service Provisioning and Networks](../README.md). ABE: [Network Resource](README.md).

Specializes: [Resource](../../resource/resource/resource.md). Inherit its meaning; apply the refinements below in this context.

## Definition and detail

An individually managed physical, logical, or virtual network element or capacity: a node, a port, a fiber pair, a spectrum block, a virtual network function, an IP address block.

Logical attributes: Resource Identifier; Resource Type; Resource Specification; Administrative State; Operational State; Lifecycle Status; Owner; Operator; Location; Capacity; Capacity Unit; Installed Date; Retired Date.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/telecommunications.md](../../../../industry-patterns/telecommunications.md#network-resource) | Network Resource |
| TM Forum SID / Open API TMF639 | Resource (PhysicalResource, LogicalResource) |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Service Instance](../service-instance/service-instance.md) | uses | Network Resource | M:M through assignment | [telecommunications](../../../../industry-patterns/telecommunications.md) |
| [Alarm](../outage/alarm.md) | concerns | Network Resource | M:1 | [telecommunications](../../../../industry-patterns/telecommunications.md) |
| [Resource Reservation](../../scheduling/reservation/reservation.md) | reserves | Network Resource | M:1 | [telecommunications](../../../../industry-patterns/telecommunications.md) |

## Lifecycle

Three independent status dimensions, as network operations use them (ITU-T X.731):

- **Lifecycle status**: Planned → Installing → In Service → Pending Retirement → Retired (terminal). A resource enters service when installation is complete and accepted.
- **Administrative state**: Unlocked or Locked. Locking (for maintenance or decommissioning) stops new assignments; existing services keep running until moved.
- **Operational state**: Enabled or Disabled, set by the network (an alarm or a fault). It does not change the lifecycle status.

Availability is not a status: free capacity is derived from capacity minus active [Service-Resource Assignments](../service-instance/service-resource-assignment.md) and open reservations. A resource with future reservations is still In Service.

## Operations

- plan
- install
- place-in-service
- lock
- unlock
- retire

## Integrity rules

1. New assignments or reservations are refused on a resource that is Locked, not yet In Service, or Pending Retirement.
2. A resource cannot be Retired while any assignment on it is Assigned; the services must be migrated first.
3. Reserved plus assigned quantity on a resource never exceeds its capacity (times any oversubscription ratio its Resource Specification allows).
4. A resource always refers to the Resource Specification version it was built to; compatibility with other resources is checked against that version.
