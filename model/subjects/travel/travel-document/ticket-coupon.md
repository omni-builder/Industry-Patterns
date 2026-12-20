---
type: entity
title: "Ticket Coupon"
---

# Ticket Coupon

Subject: [Travel](../README.md). ABE: [Travel Document](README.md).

## Definition and detail

A ticketed entitlement for one transport Segment or service portion, such as a flight, rail, ferry, or coach leg, that is used, exchanged, or refunded on its own.

Logical attributes: Coupon Identifier; Coupon Number; Coupon Status; Segment; Fare Basis; Issuing Supplier (the validating carrier, in air travel); Used At.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/travel.md](../../../../industry-patterns/travel.md#ticket-coupon) | Ticket Coupon |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| Ticket (review) | contains | Ticket Coupon | 1:M | [travel](../../../../industry-patterns/travel.md) |
