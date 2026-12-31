---
type: entity
title: "Invoice"
---

# Invoice

Subject: [Billing and Payments](../README.md).

Also known as: Patient Invoice (Physical Therapy), Patient Statement (Health Care), Sales Invoice (Wholesale and Distribution).

## Definition and detail

A document requesting settlement of one or more Charges.

Logical attributes: Invoice Identifier; Invoice Number; Invoice Date; Due Date; Invoice Status; Subtotal; Tax Amount; Total Amount; Currency.

### In industries

- **Sales Invoice** (Wholesale and Distribution): issued for delivered quantities (or in advance where the order's terms say so), one per delivery or consolidated per customer and period, due by its [Payment Instalments](payment-instalment.md); a received supplier invoice is a [Supplier Invoice](supplier-invoice.md). Attributes: Invoice Identifier; Invoice Number; Selling Legal Entity; Trade Account; Customer Purchase Order Number; Invoice Date; Payment Terms; Due Date; Currency; Subtotal; Tax; Total; Orders and Deliveries Billed.
- **Patient Invoice** (Physical Therapy): A request for payment of Patient or guarantor responsibility. Attributes: Invoice Identifier; Invoice Number; Invoice Date; Due Date; Invoice Status; Patient or Guarantor; Amount; Currency; Source Charges.
- **Invoice** (Crane Rental): A request for payment under an Agreement for one or more approved Charge Events. Attributes: Invoice Identifier; Invoice Number; Invoice Date; Due Date; Invoice Status; Customer; Agreement; Currency; Subtotal; Tax; Total.
- **Invoice** (Insurance): A request for payment of premium, tax, fees, or adjustments. Attributes: Invoice Identifier; Invoice Number; Invoice Date; Due Date; Invoice Status; Total Amount; Currency.
- **Invoice** (Professional Services): Billing document sent to a Client. Attributes: Invoice Identifier; Invoice Number; Invoice Date; Invoice Status; Invoice Total Amount; Due Date.
- **Invoice** (Telecommunications): A request for payment grouping approved Charges. Attributes: Invoice Identifier; Invoice Number; Invoice Date; Due Date; Billing Account; Invoice Status; Currency; Previous Balance; New Charges; Tax; Total Due.
- **Invoice** (Equipment Service): The customer invoice for completed billable service work, one per work order or consolidated per customer and period for contract customers, carrying the work order, equipment, and technician's report as supporting detail.
- **Patient Statement** (Health Care): The guarantor's statement of patient-responsibility balances after the applicable Payers have adjudicated: each visit's charges, payer payments and adjustments, prior payments, and amount due, sent on a cycle before collection steps. Contractual (group CO) adjustments never appear as amounts due. See [Patient Statement](../../../../industry-patterns/health-care.md#charges-patient-billing-and-payments).

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/cross-industry.md](../../../../industry-patterns/cross-industry.md#invoice) | Invoice |
| [industry-patterns/crane-rental-orchestration.md](../../../../industry-patterns/crane-rental-orchestration.md#billing-and-payment) | Invoice |
| [industry-patterns/insurance.md](../../../../industry-patterns/insurance.md#billing-and-commission) | Invoice |
| [industry-patterns/professional-services.md](../../../../industry-patterns/professional-services.md#billing-and-collection) | Invoice |
| [industry-patterns/telecommunications.md](../../../../industry-patterns/telecommunications.md#billing-and-payments) | Invoice |
| [industry-patterns/physical-therapy-clinic.md](../../../../industry-patterns/physical-therapy-clinic.md#patient-billing-and-payment) | Patient Invoice |
| [industry-patterns/equipment-service.md](../../../../industry-patterns/equipment-service.md#billing) | Invoice (Standard) |
| [industry-patterns/health-care.md](../../../../industry-patterns/health-care.md#charges-patient-billing-and-payments) | Patient Statement |
| [industry-patterns/wholesale-distribution.md](../../../../industry-patterns/wholesale-distribution.md#customer-invoicing-and-payment) | Sales Invoice |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Billing Account](billing-account.md) | receives | Invoice | 1:M | [telecommunications](../../../../industry-patterns/telecommunications.md) |
| Invoice | contains | [Invoice Line](invoice-line.md) | 1:M | [crane-rental-orchestration](../../../../industry-patterns/crane-rental-orchestration.md) |
| Invoice | receives | [Payment](../payment/payment.md) | M:M through allocation | [crane-rental-orchestration](../../../../industry-patterns/crane-rental-orchestration.md) |
| Invoice | contains | [Invoice Line](invoice-line.md) | 1:M | [cross-industry](../../../../industry-patterns/cross-industry.md) |
| [Client](../../party/party/customer.md) | receives | Invoice | 1:M | [professional-services](../../../../industry-patterns/professional-services.md) |
| [Project](../../work/project/project.md) | is billed by | Invoice | M:M | [professional-services](../../../../industry-patterns/professional-services.md) |
| Invoice | contains | [Invoice Line](invoice-line.md) | 1:M | [professional-services](../../../../industry-patterns/professional-services.md) |
| Invoice | is settled by | [Payment](../payment/payment.md) | M:M through Payment Allocation | [professional-services](../../../../industry-patterns/professional-services.md) |
| [Billing Account](billing-account.md) | receives | Invoice | 1:M | [insurance](../../../../industry-patterns/insurance.md) |
| Patient Invoice | is settled by | [Payment](../payment/payment.md) | 1:0..M | [physical-therapy-clinic](../../../../industry-patterns/physical-therapy-clinic.md) |
| Sales Invoice | is scheduled by | [Payment Instalment](payment-instalment.md) | 1:M | [wholesale-distribution](../../../../industry-patterns/wholesale-distribution.md) |
| Sales Invoice | creates | [Receivable](../../accounting/ledger-account/receivable.md) | 1:1 | [wholesale-distribution](../../../../industry-patterns/wholesale-distribution.md) |

## Lifecycle

- **Draft → Issued**: the Charges to bill are selected and checked, and the invoice is numbered and sent to the customer. From now on its amounts do not change.
- **Issued → Partially Paid → Paid**: Payments are allocated to it until the amount due is zero. Paid is terminal.
- **Issued → Overdue**: the due date passes with an amount still due; dunning and late charges follow the customer's terms.
- **Issued or Overdue → Credited**: a credit note reduces the amount due, wholly or in part, for a stated reason; a full credit ends the invoice. Terminal when fully credited.
- **Credited → Rebilled**: a corrected invoice replaces a fully credited one and references it.
- **Draft → Voided**: an invoice never issued is cancelled. Terminal. An issued invoice is never voided; it is credited.
- **Issued or Overdue → Written Off**: the amount still due is judged uncollectable and written off with approval. Terminal.

## Operations

- draft
- issue
- credit
- rebill
- void
- write-off

## Integrity rules

1. An issued invoice is never edited or deleted. A correction is a credit note that references it, followed where needed by a new invoice (rebill); both keep their own numbers.
2. Invoice numbers are unique and sequential within the issuing entity's numbering series, with no reuse, as tax rules in many jurisdictions require.
3. Total Amount equals the sum of its Invoice Lines plus tax; every line traces to the Charge or event it bills ([Invoice Line](invoice-line.md)), and a Charge is billed on at most one issued invoice that has not been credited.
4. A credit never exceeds the amount still creditable on the invoice (its total minus earlier credits), and records its reason and approver.
5. Only a Draft invoice may be voided; voiding an issued one is refused.
6. Amount due equals total minus allocated Payments minus credits; the invoice is Paid when amount due is zero.
