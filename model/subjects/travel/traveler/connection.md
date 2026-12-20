---
type: entity
title: "Connection"
---

# Connection

Subject: [Travel](../README.md). ABE: [Traveler](README.md).

## Definition and detail

A relationship between consecutive Segments requiring continuity or transfer.

Logical attributes: Connection Identifier; Connection Type (same airport domestic or international, terminal change, airport change, self-transfer); Minimum Connection Time; Planned Connection Time; Protected Indicator; Status.

A connection is protected when both Segments are on one Ticket (or one Booking with a through fare), so the carrier is responsible for reaccommodating a Traveler who misconnects; on separate tickets it is a self-transfer and unprotected.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/travel.md](../../../../industry-patterns/travel.md#connection) | Connection |
| IATA airline practice | Minimum Connecting Time (MCT) |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Segment](segment.md) | connects through | Connection | 1:M | [travel](../../../../industry-patterns/travel.md) |

## Integrity rules

1. A protected connection is sold only when its Planned Connection Time is at least the published minimum connection time for that airport, connection type, and carriers.
2. A schedule change that brings a protected connection below the minimum connection time invalidates the connection: the Booking is treated as disrupted and the Traveler offered reaccommodation.
3. A missed protected connection is the carrier's to reaccommodate at no charge; a missed self-transfer is not.
