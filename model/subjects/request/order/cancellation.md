---
type: entity
title: "Cancellation"
---

# Cancellation

Subject: [Requests, Quotes, and Orders](../README.md).

Also known as: Cancellation (Travel).

## Definition and detail

The stopping of all or part of an Order, or of a specialization such as a Booking, before it is fulfilled, at the customer's accepted request or by the supplier's action.

Logical attributes: Cancellation Identifier; Cancellation Reason; Cancellation Status; Requested At; Accepted At; Cancelled Quantity.

### In industries

- **Cancellation** (Travel): An accepted request or supplier action terminating all or part of a Reservation or Booking. Attributes: Cancellation Identifier; Cancellation Type; Cancellation Status; Requested At; Effective At; Reason; Cancelled Quantity; Penalty.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/e-commerce.md](../../../../industry-patterns/e-commerce.md#checkout-and-orders) | Cancellation |
| [industry-patterns/travel.md](../../../../industry-patterns/travel.md#changes-cancellations-and-refunds) | Cancellation |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Order](order.md) | receives | Cancellation | 1:M | [e-commerce](../../../../industry-patterns/e-commerce.md) |
| [Order Line](order-line.md) | receives | Cancellation | 1:M | [e-commerce](../../../../industry-patterns/e-commerce.md) |
| [Booking](../../travel/booking/booking.md) | receives | Cancellation | 1:M | [travel](../../../../industry-patterns/travel.md) |
| [Booking Item](../../travel/booking/booking-item.md) | receives | Cancellation | 1:M | [travel](../../../../industry-patterns/travel.md) |

## Lifecycle

- **Requested → Accepted**: the supplier confirms that the quantity can still be stopped.
- **Requested → Rejected**: the quantity has passed its point of no return (shipped, provisioned, ticketed); the customer is offered a return or a change instead. Terminal.
- **Accepted → Completed**: reservations are released and the financial consequences (void, refund, penalty) are recorded. Terminal.

## Operations

- request
- accept
- reject
- complete

## Integrity rules

1. A Cancellation stops only quantity that has not been fulfilled and has not passed its point of no return; cancelled quantity never exceeds ordered quantity less fulfilled and already cancelled quantity.
2. Completing a Cancellation releases the inventory or capacity reserved for the cancelled quantity and reverses its unbilled charges.
3. Money for the cancelled quantity is released by voiding the uncaptured authorization where possible, and refunded only where it was already captured.
4. A cancellation penalty applies only when an accepted [Offering Condition](../../product/offering/offering-condition.md) states it; the penalty is recorded as a charge, separate from the refund.
