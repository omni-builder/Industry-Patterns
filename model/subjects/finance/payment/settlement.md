---
type: entity
title: "Settlement"
---

# Settlement

Subject: [Billing and Payments](../README.md).

Also known as: Settlement (Financial Services), Settlement (Telecommunications), Supplier Settlement (Travel), Settlement (E-Commerce).

## Definition and detail

The discharge of financial obligations between participating Parties or institutions, for a period or a set of cleared items, by a gross or net transfer of funds. An insurance claim settlement (an agreed resolution of a claim) is a different concept: [Claim Settlement](../../coverage/loss-event/claim-settlement.md).

Logical attributes: Settlement Identifier; Settlement Type; Settlement Status; Counterparty; Period; Settlement Date; Gross Amount; Net Amount; Currency.

### In industries

- **Settlement** (E-Commerce): The payment provider's settlement of captures less refunds, chargebacks, and fees into the merchant account, and in a marketplace the settlement with each seller; both are reconciled to orders. Attributes: Settlement Identifier; Provider or Seller; Period; Gross Captured; Refunds; Chargebacks; Fees; Net Amount; Currency; Payout Date.
- **Settlement** (Financial Services): Interbank or scheme settlement of cleared items, gross (each item, as in real-time gross settlement and instant payments) or deferred net (a net position per participant at the end of a clearing cycle), final at a stated time. A cleared item is not final for the institution until its Settlement is final, and settlement status is tracked apart from the customer's Payment Order status. The settlement date must be a business day of the settlement system's [Business Day Calendar](../../accounts/financial-institution/business-day-calendar.md). Attributes: Settlement Identifier; Settlement Type; Settlement Status; Settlement Date; Amount; Currency; Settlement Account; Scheme; Clearing Cycle; Net Position; Finality Time.
- **Settlement** (Telecommunications): A calculated obligation between Providers for exchanged services or usage. Attributes: Settlement Identifier; Settlement Type; Status; Partner; Period; Gross Amount; Adjustments; Net Amount; Currency; Settled Date.
- **Supplier Settlement** (Travel): A financial settlement between Distributor and Supplier. Attributes: Settlement Identifier; Settlement Period; Currency; Gross Amount; Commission Amount; Adjustments; Net Amount; Settlement Status; Settlement Date.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/e-commerce.md](../../../../industry-patterns/e-commerce.md#settlement-and-seller-payouts) | Settlement |
| [industry-patterns/financial-services.md](../../../../industry-patterns/financial-services.md#payments-clearing-and-settlement) | Settlement |
| [industry-patterns/telecommunications.md](../../../../industry-patterns/telecommunications.md#partners-and-settlement) | Settlement |
| [industry-patterns/travel.md](../../../../industry-patterns/travel.md#distribution-and-settlement) | Supplier Settlement |
| [BIAN 14.0.0](../../../../sources/bian-14.0.0/README.md) service domain | Card Financial Settlement; Trade Settlement |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Interconnect Agreement](../../network/interconnect-agreement/interconnect-agreement.md) | governs | Settlement | 1:M | [telecommunications](../../../../industry-patterns/telecommunications.md) |
| [Partner Usage](../../network/interconnect-agreement/partner-usage.md) | is settled by | Settlement | M:1 | [telecommunications](../../../../industry-patterns/telecommunications.md) |
| [Clearing Item](../../accounts/payment-order/clearing-item.md) | resolves through | Settlement | M:1 | [financial-services](../../../../industry-patterns/financial-services.md) |

## Lifecycle

- **Calculated → Confirmed**: the obligations included and the gross and net amounts are agreed with the counterparty, or published by the settlement operator.
- **Confirmed → Settled**: the transfer of funds is made and is final. Settled is terminal.
- **Confirmed → Failed**: the transfer is not made by the settlement date (insufficient funds, a missed cut-off); the settlement is re-attempted or its obligations are carried into the next one.
- **Calculated → Disputed**: the counterparty contests the calculation; it returns to Calculated when corrected.

## Operations

- calculate
- confirm
- settle
- record-failure

## Integrity rules

1. Each obligation or cleared item is included in exactly one Settlement.
2. Net Amount equals Gross Amount minus the deductions, commissions, and adjustments listed on the settlement; a settlement whose components do not add up is not confirmed.
3. A Settled settlement is never changed: a later correction is carried as an adjustment in a following settlement and references the one it corrects.
