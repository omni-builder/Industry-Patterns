---
type: entity
title: "Adjustment"
---

# Adjustment

Subject: [Billing and Payments](../README.md). ABE: [Invoice](README.md).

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
| [industry-patterns/e-commerce.md](../../../../industry-patterns/e-commerce.md#order-adjustment) | Order Adjustment |
| [industry-patterns/financial-services.md](../../../../industry-patterns/financial-services.md#adjustment) | Adjustment |
| [industry-patterns/telecommunications.md](../../../../industry-patterns/telecommunications.md#adjustment) | Adjustment |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Promotion](../../product/offering/promotion.md) | produces | Order Adjustment | 1:M | [e-commerce](../../../../industry-patterns/e-commerce.md) |
| [Dispute](../../case/case/dispute.md) | may produce | Adjustment | 1:M | [financial-services](../../../../industry-patterns/financial-services.md) |
| [Transaction Dispute](../../accounts/financial-instruction/transaction-dispute.md) | grants | Adjustment | 1:M | [financial-services](../../../../industry-patterns/financial-services.md) |
| Write-down or Write-up | adjusts | [Billing Event](charge.md) | M:1 | [professional-services](../../../../industry-patterns/professional-services.md) |
