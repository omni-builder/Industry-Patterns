---
type: entity
title: "Service Event"
---

# Service Event

Subject: [Work and Projects](../README.md). ABE: [Service Event](README.md).

Also known as: Service Visit (Equipment Service).

## Definition and detail

The actual bounded occurrence in which the Service is delivered, attempted, cancelled, missed, or otherwise resolved.

An Assignment is planned allocation; a Service Event records what actually happened.

### In industries

- **Service Visit** (Equipment Service): One trip of one or more technicians to the equipment for a [Service Work Order](../work-effort/service-work-order.md): departure, arrival, start and end of work, technicians present, result (completed, partially completed, no access, parts needed), and the evidence captured on site (checklist answers, photos, the customer's signature). Technicians often work without a connection: what they record keeps the time it happened, and the time it reached the office is recorded separately. Distinct from the Assignment that planned it. Attributes: Visit Identifier; Service Work Order; Technicians; Departed At; Arrived At; Work Started At; Work Ended At; Result; Not-Completed Reason; Customer Signature; Signed By; Captured At; Received At.

## Source terminology

| Source | Term |
|---|---|
| [modeling-patterns/service-scheduling.md](../../../../modeling-patterns/service-scheduling.md#service-event) | Service Event |
| [industry-patterns/equipment-service.md](../../../../industry-patterns/equipment-service.md#service-visit-standard) | Service Visit (Standard) |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Service Work Order](../work-effort/service-work-order.md) | has | Service Visit | 1:M | [equipment-service](../../../../industry-patterns/equipment-service.md) |

## Lifecycle

- **Planned → In Progress**: the provider arrives or the service starts.
- **In Progress → Completed**: the service is delivered in full. Terminal.
- **In Progress → Partially Completed**: the service ends before it is complete, with a reason; remaining work needs another event. Terminal.
- **Planned → Not Performed**: the service could not start (no access, recipient absent, cancelled at the door), with a reason. Terminal.

## Operations

- start
- complete
- record-not-performed

## Integrity rules

1. End time is not earlier than start time, and each recorded time is the time it happened, not the time it was entered.
2. A Partially Completed or Not Performed event records a reason; the work it was for stays open.
3. Evidence captured during the event (signature, photo, checklist answer) records who captured it and when; it is not changed after the event is completed.
