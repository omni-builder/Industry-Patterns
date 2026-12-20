---
type: entity
title: "Travel Document"
---

# Travel Document

Subject: [Travel](../README.md). ABE: [Travel Document](README.md).

## Definition and detail

Evidence, issued against a confirmed [Booking Item](../booking/booking-item.md), that a named holder is entitled to a travel service: a ticket, miscellaneous document, voucher, confirmation, pass, or certificate. It is what the Supplier accepts at the point of service, and what is exchanged, refunded, and settled.

Logical attributes: Travel Document Identifier; Document Type; Document Number; Document Status; Issued At; Issuer; Issuing Office; Valid From; Valid Through; Holder; Booking Item; Form of Payment; Amount; Currency.

Kinds with their own rules: [Ticket](ticket.md) with its [Ticket Coupons](ticket-coupon.md), [Electronic Miscellaneous Document](electronic-miscellaneous-document.md), and [Voucher](voucher.md).

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/travel.md](../../../../industry-patterns/travel.md#travel-document) | Travel Document |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Booking Item](../booking/booking-item.md) | issues | Travel Document | 1:M | [travel](../../../../industry-patterns/travel.md) |
| Travel Document | authorizes | [Fulfillment](../../fulfillment/fulfillment/fulfillment.md) | 1:M | [travel](../../../../industry-patterns/travel.md) |

## Lifecycle

- **Issued → Used**: the service it entitles is delivered.
- **Issued → Exchanged**: a new document replaces it, carrying its unused value.
- **Issued → Refunded**: its unused value is returned.
- **Issued → Voided**: cancelled on the day of issue, before it is reported for settlement.
- **Issued → Expired**: its validity ends unused.

Every outcome is terminal; a reissue is a new document.

## Operations

- issue

## Integrity rules

1. A Travel Document traces to a confirmed Booking Item and names the Party entitled to use it.
2. A Travel Document's number is unique for its issuer and is never reused, including after a void.
3. Fulfillment against a Travel Document never exceeds the quantity or entitlement it states.
