---
type: entity
title: "Payment"
---

# Payment

Subject: [Billing and Payments](../README.md).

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
| [industry-patterns/telecommunications.md](../../../../industry-patterns/telecommunications.md#billing-and-payments) | Payment |
| [industry-patterns/cross-industry.md](../../../../industry-patterns/cross-industry.md#payment) | Payment |
| [industry-patterns/crane-rental-orchestration.md](../../../../industry-patterns/crane-rental-orchestration.md#billing-and-payment) | Payment |
| [industry-patterns/e-commerce.md](../../../../industry-patterns/e-commerce.md#payments) | Payment |
| [industry-patterns/health-care.md](../../../../industry-patterns/health-care.md#charges-patient-billing-and-payments) | Payment |
| [industry-patterns/insurance.md](../../../../industry-patterns/insurance.md#billing-and-commission) | Payment |
| [industry-patterns/physical-therapy-clinic.md](../../../../industry-patterns/physical-therapy-clinic.md#patient-billing-and-payment) | Payment |
| [industry-patterns/professional-services.md](../../../../industry-patterns/professional-services.md#billing-and-collection) | Payment |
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
| [Remittance Advice](../../care/claim-adjudication/remittance-advice.md) | explains | Payment | 1:0..1 | [health-care](../../../../industry-patterns/health-care.md) |
| [Remittance Advice](../../care/claim-adjudication/remittance-advice.md) | explains | Payment | 1:0..1 | [physical-therapy-clinic](../../../../industry-patterns/physical-therapy-clinic.md) |
| [Patient Invoice](../invoice/invoice.md) | is settled by | Payment | 1:0..M | [physical-therapy-clinic](../../../../industry-patterns/physical-therapy-clinic.md) |
| [Invoice](../invoice/invoice.md) | is settled by | Payment | M:M through Payment Allocation | [professional-services](../../../../industry-patterns/professional-services.md) |
| [Booking](../../travel/booking/booking.md) | receives | Payment | M:M through Payment Allocation | [travel](../../../../industry-patterns/travel.md) |
| [Billing Account](../invoice/billing-account.md) | receives | Payment | 1:M | [insurance](../../../../industry-patterns/insurance.md) |

## Lifecycle

- **Pending → Received**: the payment is initiated or presented (a card capture, a direct debit collection, a transfer or check received, cash at a counter) and recorded with its reference.
- **Received → Cleared**: the funds are confirmed (the bank settles, the check clears, the provider pays out); until then a payment may be applied provisionally, as the business's policy states.
- **Received or Cleared → Allocated**: it is applied in full to one or more obligations through [Payment Allocations](payment-allocation.md); while part is unapplied it is **Partially Allocated**, and the remainder is held on account.
- **Received or Cleared → Returned**: the payment fails after it was recorded (insufficient funds, a returned direct debit, a stopped check, a card chargeback); its allocations are reversed and the obligations it paid are due again. Terminal.
- **Pending → Voided**: recorded in error, or cancelled before it was presented. Terminal.

## Operations

- receive
- clear
- allocate
- reallocate
- return
- void

## Integrity rules

1. The sum of a payment's allocations never exceeds its amount; any unapplied remainder stays on account as a credit for the payer and is reported, never dropped.
2. A payment is applied as the payer instructs (a remittance reference, an invoice number); without an instruction, by the terms of the agreement, and otherwise to the oldest open obligation first.
3. A recorded payment is never edited or deleted. A correction is a reallocation (both the reversal and the new allocation are kept, with the reason) or a return.
4. A returned payment reverses all its allocations on the return date: the obligations are due again from their original due dates, and a returned-payment fee is charged only where the agreement provides for it.
5. A payment in a currency other than the obligation's records the exchange rate used; the difference between the amount allocated and the amount due in the obligation's currency is a realized exchange difference, not an underpayment.
