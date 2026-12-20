---
type: entity
title: "Payment"
---

# Payment

Subject: [Billing and Payments](../README.md). ABE: [Payment](README.md).

## Definition and detail

A transfer of value from a payer to a payee intended to settle an Invoice, Charge, Claim, Account balance, or other obligation. A Payment the business makes out to a payee (a claim payment, refund, or payout) is a [Disbursement](disbursement.md).

Logical attributes: Payment Identifier; Payment Date; Payment Amount; Currency; Payment Method; Payment Status; Payment Reference.

### In industries

- **Payment** (Telecommunications): A payment by direct debit, card, bank transfer, or at a store, allocated to the oldest open items of a billing account; a payment that clears the overdue amount during dunning lifts restriction or suspension. Attributes: Payment Identifier; Billing Account; Payment Date; Amount; Currency; Method; Payment Status; Reference.
- **Payment** (Crane Rental): Funds received and allocated to Invoices or other obligations. Attributes: Payment Identifier; Payment Date; Amount; Currency; Method; Status; Customer; Reference; Allocation.
- **Payment** (E-Commerce): A captured or received transfer of value. Attributes: Payment Identifier; Provider Reference; Payment Date; Amount; Currency; Payment Method Type; Payment Status.
- **Payment** (Health Care): A transfer of funds settling an adjudicated Claim, Invoice, or Patient balance. Attributes: Payment Identifier; Payment Date; Payment Amount; Currency; Payment Type; Payment Status; Remittance Reference.
- **Payment** (Insurance): Money received, such as premium, and allocated to one or more insurance obligations. Attributes: Payment Identifier; Payment Date; Amount; Currency; Method; Payment Status; Reference. Outbound Claim Payments are [Disbursements](disbursement.md).
- **Payment** (Physical Therapy): A transfer of funds settling a Claim, Invoice, or Patient balance. Attributes: Payment Identifier; Payment Date; Amount; Currency; Payment Type; Payment Status; Payer or Patient; Allocation Reference.
- **Payment** (Professional Services): Money received against an Invoice. Attributes: Payment Identifier; Payment Date; Payment Amount; Payment Method; Payment Status; Payment Reference.
- **Payment** (Travel): A captured or received transfer of value. Attributes: Payment Identifier; Payment Date; Amount; Currency; Method; Payment Status; Provider Reference; Payer.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/telecommunications.md](../../../../industry-patterns/telecommunications.md#payment) | Payment |
| [industry-patterns/cross-industry.md](../../../../industry-patterns/cross-industry.md#payment) | Payment |
| [industry-patterns/crane-rental-orchestration.md](../../../../industry-patterns/crane-rental-orchestration.md#payment) | Payment |
| [industry-patterns/e-commerce.md](../../../../industry-patterns/e-commerce.md#payment) | Payment |
| [industry-patterns/health-care.md](../../../../industry-patterns/health-care.md#payment) | Payment |
| [industry-patterns/insurance.md](../../../../industry-patterns/insurance.md#payment) | Payment |
| [industry-patterns/physical-therapy-clinic.md](../../../../industry-patterns/physical-therapy-clinic.md#payment) | Payment |
| [industry-patterns/professional-services.md](../../../../industry-patterns/professional-services.md#detailed-logical-model) | Payment |
| [industry-patterns/travel.md](../../../../industry-patterns/travel.md#payment) | Payment |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Billing Account](../invoice/billing-account.md) | receives | Payment | 1:M | [telecommunications](../../../../industry-patterns/telecommunications.md) |
| [Order Payment](../../request/order/order-payment.md) | is captured as | Payment | 1:M | [e-commerce](../../../../industry-patterns/e-commerce.md) |
| [Invoice](../invoice/invoice.md) | receives | Payment | M:M through allocation | [crane-rental-orchestration](../../../../industry-patterns/crane-rental-orchestration.md) |
| Payment | applies through | [Payment Allocation](payment-allocation.md) | 1:M | [cross-industry](../../../../industry-patterns/cross-industry.md) |
| [Payment Authorization](payment-authorization.md) | may produce | Payment | 1:M | [e-commerce](../../../../industry-patterns/e-commerce.md) |
| Payment | applies through | [Payment Allocation](payment-allocation.md) | 1:M | [e-commerce](../../../../industry-patterns/e-commerce.md) |
| [Adjudication](../../coverage/coverage/claim-assessment.md) | may produce | Payment | 1:M | [health-care](../../../../industry-patterns/health-care.md) |
| Adjudication or Invoice (review) | receives | Payment | 1:M | [physical-therapy-clinic](../../../../industry-patterns/physical-therapy-clinic.md) |
| [Invoice](../invoice/invoice.md) | is settled by | Payment | M:M through Payment Allocation | [professional-services](../../../../industry-patterns/professional-services.md) |
| [Booking](../../travel/booking/booking.md) | receives | Payment | M:M through Payment Allocation | [travel](../../../../industry-patterns/travel.md) |
| [Billing Account](../invoice/billing-account.md) | receives | Payment | 1:M | [insurance](../../../../industry-patterns/insurance.md) |
