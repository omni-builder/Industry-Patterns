---
type: entity
title: "Communication Identifier"
---

# Communication Identifier

Subject: [Service Provisioning and Networks](../README.md). ABE: [Network Resource](README.md).

## Definition and detail

A number, address, domain, subscriber identity, circuit identifier, device identity, or other routable or customer-visible identifier, managed as inventory in a governed namespace and assigned to services over time.

Logical attributes: Identifier Record Identifier; Identifier Type; Identifier Value; Namespace or Numbering Plan; Inventory Pool; Number Block; Range Holder; Category; Status; Status Since; Reserved For; Reservation Expires At; Quarantine Ends At; Ported Indicator; Current Serving Provider.

Examples include telephone number (MSISDN, geographic or non-geographic number), IP address or prefix, SIM serial number (ICCID), subscriber identity (IMSI), device identity (IMEI), MAC address, circuit ID, domain, and network access identifier.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/telecommunications.md](../../../../industry-patterns/telecommunications.md#communication-identifier) | Communication Identifier |
| TM Forum SID | LogicalResource (TelephoneNumber, IPAddress) |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| Communication Identifier | is assigned through | [Service-Resource Assignment](../service-instance/service-resource-assignment.md) | 1:M | [telecommunications](../../../../industry-patterns/telecommunications.md) |
| [Port Request](../service-order/port-request.md) | transfers | Communication Identifier | M:M | [telecommunications](../../../../industry-patterns/telecommunications.md) |
| [SIM Profile](sim-profile.md) | holds | Communication Identifier | 1:M | [telecommunications](../../../../industry-patterns/telecommunications.md) |

## Lifecycle

- **Available → Reserved**: a customer, order, or sales channel holds the identifier; the reservation has an expiry.
- **Reserved → Available**: the reservation expires or is released without an order.
- **Reserved or Available → Assigned**: a service order item assigns it to a Service Instance.
- **Assigned → Quarantined**: the service is terminated (or the number is changed); the identifier rests for the quarantine (aging) period before reuse.
- **Quarantined → Available**: the quarantine period ends.
- **Assigned → Ported Out**: a completed port-out moves the number to another provider; a number from this provider's own range is still held as Ported Out until it snaps back.
- **Ported Out → Quarantined**: the other provider ceases the number and it returns to the range holder.
- **Ported In → Assigned**: a completed port-in brings another holder's number into service here; when that service ends, the number is returned to its range holder instead of the own pool.
- **Available → Retired**: the block is returned to the numbering authority or the address range is withdrawn. Terminal.

## Operations

- reserve
- release-reservation
- assign
- unassign
- quarantine
- make-available
- port-in
- port-out
- return-to-range-holder
- retire

## Integrity rules

1. An identifier value is unique within its namespace (numbering plan, address space, ICCID range); a second record with the same value and namespace is refused.
2. An identifier has at most one Assigned [Service-Resource Assignment](../service-instance/service-resource-assignment.md) at any instant.
3. A reservation carries an expiry (default 30 days for a customer number reservation, 24 hours for a web-shop selection); on expiry the identifier returns to Available without manual action.
4. A released telephone number stays Quarantined for the quarantine period before reassignment (default 90 days for residential numbers, longer for business numbers, within the regulator's maximum aging period); assignment during quarantine is refused except back to the same customer.
5. A ported-in number is never put in the own available pool: when its service ends it is returned to the range holder.
6. Usage is guided to the service the identifier was assigned to at the usage event's start time, using the assignment history, not the current assignment.
7. Golden or vanity identifiers carry a category and are assigned only under the offering that prices that category.
