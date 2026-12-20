---
type: entity
title: "Channel"
---

# Channel

Subject: [Products, Offerings, and Prices](../README.md). ABE: [Offering](README.md).

Also known as: Distribution Channel (Travel).

## Definition and detail

A customer-facing context through which Offerings are presented or sold.

Logical attributes: Channel Identifier; Channel Name; Channel Type; Channel Status; Locale; Default Currency; Effective From; Effective Through.

Examples: website, mobile application, marketplace, call center, social storefront, or physical point of sale.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/travel.md](../../../../industry-patterns/travel.md#distribution-channel) | Distribution Channel |
| [industry-patterns/e-commerce.md](../../../../industry-patterns/e-commerce.md#channel) | Channel |
| [industry-patterns/telecommunications.md](../../../../industry-patterns/telecommunications.md#channel) | Channel |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Merchant](../../party/party/organization.md) | operates | Channel | 1:M | [e-commerce](../../../../industry-patterns/e-commerce.md) |
| Channel | presents | [Catalog](catalog.md) | M:M | [e-commerce](../../../../industry-patterns/e-commerce.md) |
