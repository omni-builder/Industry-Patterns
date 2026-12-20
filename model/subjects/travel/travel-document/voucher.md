---
type: entity
title: "Voucher"
---

# Voucher

Subject: [Travel](../README.md). ABE: [Travel Document](README.md).

## Definition and detail

A document authorizing lodging, rental, activity, transfer, or another non-ticket service, which the Supplier redeems at the point of service and later invoices or settles against.

Logical attributes: Voucher Identifier; Voucher Number; Voucher Status; Service; Supplier; Holder; Valid From; Valid Through; Prepaid Amount; Included Services; Redemption Reference.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/travel.md](../../../../industry-patterns/travel.md#voucher) | Voucher |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Booking Item](../booking/booking-item.md) | is fulfilled by | Voucher | 1:0..M | [travel](../../../../industry-patterns/travel.md) |
| [Supplier](../../party/party/party-role.md) | redeems | Voucher | 1:M | [travel](../../../../industry-patterns/travel.md) |

## Integrity rules

1. A Voucher is redeemed once, by the Supplier named on it, within its validity; a second redemption is refused.
2. A Voucher states what is prepaid and what the holder pays locally; a Supplier settlement against it does not exceed the prepaid amount.
