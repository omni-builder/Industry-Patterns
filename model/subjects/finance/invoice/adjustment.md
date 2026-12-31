---
type: entity
title: "Adjustment"
---

# Adjustment

Subject: [Billing and Payments](../README.md).

Also known as: Order Adjustment (E-Commerce), Adjustment (Financial Services), Write-down or Write-up (Professional Services), Adjustment (Telecommunications).

## Definition and detail

A change to an amount owed or due (a discount, surcharge, credit, fee, tax, or correction) recorded with its reason and approval, leaving the original amount on record.

Logical attributes: Adjustment Identifier; Adjustment Type; Adjustment Status; Description; Amount; Currency; Reason; Approved By; Approved Date; Source reference.

### In industries

- **Order Adjustment** (E-Commerce): A discount, surcharge, credit, fee, tax, or manual correction applied to an Order or Order Line. Attributes: Adjustment Identifier; Adjustment Type; Description; Amount; Tax Included Indicator; Source reference.
- **Adjustment** (Financial Services): An authorized correction or compensating Transaction that preserves the original record: a fee refund, an interest correction after a back-valued item, a goodwill credit, or the provisional credit granted while a [Transaction Dispute](../../accounts/financial-instruction/transaction-dispute.md) is investigated, which is later made final or reversed. Attributes: Adjustment Identifier; Adjustment Type; Status; Requested Date; Approved Date; Amount; Currency; Reason; Original Transaction; Resulting Transaction; Provisional Indicator; Finalized Date.
- **Adjustment** (Telecommunications): A credit or debit on a Billing Account (goodwill credit, SLA service credit, billing error correction, resolved billing dispute), with reason and approval within the role's limit; it appears on the next invoice and never edits an issued one. Payments are [Payments](../payment/payment.md), not adjustments. Attributes: Adjustment Identifier; Adjustment Type; Status; Effective Date; Amount; Currency; Reason; Source Invoice or Charge; Approved By.
- **Write-down or Write-up** (Professional Services): The difference between the standard value of time and expenses (hours × applicable rate) and the amount billed, recorded on the Billing Event with its reason and approver; write-downs above the Engagement's threshold need the Engagement Partner's approval, and realization (billed ÷ standard value) is measured from them. Attributes: Adjustment Identifier; Adjustment Type (write-down, write-up, write-off); Standard Value; Billed Value; Amount; Reason; Approved By; Approved Date; Billing Event.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/e-commerce.md](../../../../industry-patterns/e-commerce.md#checkout-and-orders) | Order Adjustment |
| [industry-patterns/financial-services.md](../../../../industry-patterns/financial-services.md#statements-servicing-and-disputes) | Adjustment |
| [industry-patterns/telecommunications.md](../../../../industry-patterns/telecommunications.md#billing-and-payments) | Adjustment |
| [industry-patterns/professional-services.md](../../../../industry-patterns/professional-services.md#billing-and-collection) | Write-down or Write-up |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Promotion](../../product/offering/promotion.md) | produces | Order Adjustment | 1:M | [e-commerce](../../../../industry-patterns/e-commerce.md) |
| [Dispute](../../case/case/dispute.md) | may produce | Adjustment | 1:M | [financial-services](../../../../industry-patterns/financial-services.md) |
| [Transaction Dispute](../../accounts/financial-instruction/transaction-dispute.md) | grants | Adjustment | 1:M | [financial-services](../../../../industry-patterns/financial-services.md) |
| Write-down or Write-up | adjusts | [Billing Event](charge.md) | M:1 | [professional-services](../../../../industry-patterns/professional-services.md) |

## Lifecycle

- **Requested → Approved or Rejected**: the adjustment is checked against the amount it corrects and approved by someone within whose limit it falls; rejection records the reason. Rejected is terminal.
- **Approved → Applied**: it takes effect: it is posted to the account, or included on the next invoice, or reflected on the order or billing event it adjusts. An adjustment never changes an issued invoice; it appears on the next one or on a credit note.
- **Applied (provisional) → Applied (final)**: a provisional credit (for example while a [Transaction Dispute](../../accounts/financial-instruction/transaction-dispute.md) is investigated) is made final when the dispute is decided for the customer.
- **Applied → Reversed**: the adjustment is undone by a new, opposite adjustment that references it (a provisional credit reversed after a dispute decided against the customer, an error corrected). Terminal.

## Operations

- request
- approve
- reject
- apply
- finalize
- reverse

## Integrity rules

1. Every adjustment records its type, reason, source (the charge, invoice, order, or transaction it corrects) and approver; the original amount is never overwritten.
2. A credit adjustment never exceeds the amount still owed or creditable on what it corrects (for a charge, its billed amount less earlier credits).
3. The approver is someone other than the requester, and the amount is within the approver's limit for that adjustment type; amounts above the limit go to the next level.
4. A reversal is a new adjustment of the opposite sign referencing the original; an applied adjustment is never deleted.
5. A provisional adjustment carries the date by which it must be made final or reversed, and the customer is told before a provisional credit is reversed (for US consumer electronic fund transfer disputes, in writing as Regulation E requires).
