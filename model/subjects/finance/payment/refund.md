---
type: entity
title: "Refund"
---

# Refund

Subject: [Billing and Payments](../README.md).

Specializes: [Disbursement](disbursement.md). Inherit its meaning; apply the refinements below in this context.

Also known as: Refund (Travel).

## Definition and detail

A transfer of value back to a Customer or Payer.

Logical attributes: Refund Identifier; Refund Reference; Refund Amount; Currency; Refund Reason; Refund Status; Requested At; Completed At.

### In industries

- **Refund** (E-Commerce): Money returned to the customer against a captured [Order Payment](../../request/order/order-payment.md), to the original tender, for a return, a cancellation after capture, a price adjustment, or goodwill. It never exceeds the amount captured on that tender less earlier refunds and chargebacks; money only authorized is voided instead. Attributes: Refund Identifier; Order Payment; Return; Amount; Currency; Reason; Refund Status; Requested At; Completed At; Provider Reference.
- **Refund** (Travel): A return of money or credit arising from cancellation, change, disruption, overpayment, or service failure. Attributes: Refund Identifier; Refund Type; Refund Status; Requested At; Approved At; Completed At; Amount; Currency; Beneficiary; Reason.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/e-commerce.md](../../../../industry-patterns/e-commerce.md#returns-and-refunds) | Refund |
| [industry-patterns/travel.md](../../../../industry-patterns/travel.md#changes-cancellations-and-refunds) | Refund |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Return](../../fulfillment/return/sales-return.md) | may cause | Refund | 1:M | [e-commerce](../../../../industry-patterns/e-commerce.md) |
| [Order Payment](../../request/order/order-payment.md) | is refunded by | Refund | 1:M | [e-commerce](../../../../industry-patterns/e-commerce.md) |
| [Cancellation](../../request/order/cancellation.md) | may produce | Refund | 1:M | [travel](../../../../industry-patterns/travel.md) |
| [Booking Change](../../travel/booking/booking-change.md) | may produce | Refund | 1:M | [travel](../../../../industry-patterns/travel.md) |

## Lifecycle

- **Requested → Approved or Rejected**: the refund is calculated and checked against what was paid and what the policy and the law allow; rejection records the reason given to the customer. Rejected is terminal.
- **Approved → Issued**: the refund is sent to the original tender (or the stated fallback) through the payment provider or bank.
- **Issued → Completed**: the provider or bank confirms it reached the customer. Terminal.
- **Issued → Failed → Issued**: the tender cannot receive it (expired card, closed account); it is reissued to the fallback tender the policy states.

## Operations

- request
- approve
- reject
- issue
- confirm
- record-failure
- reissue

## Integrity rules

1. A refund references the [Payment](payment.md) it returns; the refunds and chargebacks on a payment together never exceed the amount captured or received on it. Money only authorized is released by reversing the authorization, never refunded.
2. A refund goes to the original tender, split across tenders in reverse order of capture; another tender is used only when the original cannot receive it, and then by the fallback the policy states (store credit only with the customer's agreement where the law requires it).
3. A refund is issued within the time the law or policy sets (for example 14 days from a consumer's notice of withdrawal under EU distance-selling rules, or 7 business days for a card refund of a US airline ticket) and the date issued is kept as evidence.
4. No refund is issued for an amount already returned to the customer by a chargeback.
5. Each refund records its reason and source (a return, a cancellation, a booking change, a price adjustment, goodwill); a goodwill refund above the role's limit needs approval by someone other than the requester.
