---
type: entity
title: "Traveler Document"
---

# Traveler Document

Subject: [Travel](../README.md). ABE: [Traveler](README.md).

## Definition and detail

A passport, identity document, visa, permit, trusted-traveler credential, or other document required for travel.

Logical attributes: Document Identifier; Document Type; Document Number; Issuing Authority; Nationality; Issue Date; Expiration Date; Verification Status.

Sensitive document values require restricted access and appropriate protection.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/travel.md](../../../../industry-patterns/travel.md#traveler-document) | Traveler Document |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Traveler](traveler.md) | holds | Traveler Document | 1:M | [travel](../../../../industry-patterns/travel.md) |

## Integrity rules

1. A Traveler Document supplied for an international Segment must be valid on the travel date and for any period beyond it that the destination requires (commonly six months after arrival), and must carry any visa or travel authorization the destination or transit points require for the Traveler's nationality.
2. The name, date of birth, nationality, and document number supplied as advance passenger information match the document exactly; a mismatch is corrected before check-in.
3. Document values are disclosed only to the Suppliers and authorities that require them for the Segments booked.
