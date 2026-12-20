---
type: entity
title: "Allowance or Bucket"
---

# Allowance or Bucket

Subject: [Agreements and Entitlements](../README.md). ABE: [Agreement](README.md).

Specializes: [Entitlement](entitlement.md). Inherit its meaning; apply the refinements below in this context.

## Definition and detail

A tracked entitlement such as included minutes, messages, data, credit, or shared capacity.

Logical attributes: Allowance Identifier; Allowance Type; Subscription; Initial Quantity; Remaining Quantity; Unit; Period Start; Period End; Rollover Rule.

### In industries

- **Allowance or Bucket** (Telecommunications): Included minutes, messages, or data of a plan, shared across the lines of a bundle, or a prepaid monetary balance. Allowances are consumed before chargeable rates; unused units expire or roll over at the period end as the offering states. In real-time (online) charging a session reserves units before use, debits what was used when the session ends or at each reservation, and releases the rest; a prepaid balance never goes below zero, so service stops or is redirected to top-up when it is exhausted. Attributes: Allowance Identifier; Allowance Type; Shared Indicator; Initial Quantity; Reserved Quantity; Remaining Quantity; Unit; Period Start; Period End; Rollover Rule; Balance Expiry.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/telecommunications.md](../../../../industry-patterns/telecommunications.md#allowance-or-bucket) | Allowance or Bucket |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Subscription](subscription.md) | grants | Allowance or Bucket | 1:M | [telecommunications](../../../../industry-patterns/telecommunications.md) |
| [Usage Event](../../measurement/usage-record/usage-record.md) | consumes | Allowance or Bucket | M:M | [telecommunications](../../../../industry-patterns/telecommunications.md) |

## Lifecycle

- **Pending → Active**: the granting Subscription or purchase takes effect for the period, or a prepaid top-up is credited.
- **Active → Exhausted → Active**: the remaining quantity reaches zero; use beyond it is charged at the out-of-allowance rate, throttled, or refused, as the offering states, until a top-up or the next period.
- **Active or Exhausted → Reset**: at the period end the remaining quantity expires or rolls over by the rollover rule, and a new period's allowance becomes Active.
- **Active or Exhausted → Expired**: the allowance's validity or the prepaid balance's expiry date passes. Terminal.
- **Pending or Active → Cancelled**: the granting Subscription ends; prorated or forfeited as the offering states. Terminal.

## Operations

- activate
- reserve
- consume
- release-reservation
- top-up
- reset
- expire

## Integrity rules

1. Consumption plus open reservations never exceeds the remaining quantity; use beyond it is rated at the out-of-allowance rule, throttled, or refused as the offering states, and for a prepaid balance it is refused (the balance never goes below zero).
2. When several allowances can cover the same use, the one expiring first is consumed first, then included allowances before purchased add-ons, unless the offering states another order.
3. A shared allowance is consumed by any member of its group; each member's use is recorded so it can be reported and capped per member where the offering sets a member limit.
4. Rolled-over quantity is capped by the rollover rule (for example at most one period's allowance) and expires at the end of the next period; it is consumed before the new period's allowance.
5. A reservation for a session is released, or converted to consumption for the quantity used, when the session ends or the reservation times out; unused reserved units return to the remaining quantity.
6. A mid-period change of plan prorates the allowance by day unless the offering states otherwise, and the units already used are carried into the new period's balance.
