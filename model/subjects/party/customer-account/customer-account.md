---
type: entity
title: "Customer Account"
---

# Customer Account

Subject: [Parties and Roles](../README.md).

Also known as: Customer Account (Crane Rental), Customer Profile (Financial Services), Client Account (Professional Services), Corporate Account (Travel), Trade Account (Wholesale and Distribution).

## Definition and detail

The provider's commercial relationship with a Customer.

Logical attributes: Customer Account Identifier; Account Number; Account Status; Customer; Segment; Credit Status; Responsible Organization; Opened Date; Closed Date; Default Price List; Payment Terms; Currency; Credit Hold Reason.

### In industries

- **Trade Account** (Wholesale and Distribution): a business customer buying on credit under agreed [Payment Terms](../../finance/invoice/payment-terms.md), priced from its customer group's [Price List](../../product/offering/price-list.md), within a [Credit Limit](credit-limit.md) per selling legal entity. Attributes: Customer Account Identifier; Account Number; Customer Group; Selling Legal Entity; Default Price List; Payment Terms; Currency; Credit Status; Credit Hold Reason; Sales Representative; Default Ship-To.

- **Customer Account** (Crane Rental): The Rental Provider's governed commercial relationship with a Customer. Attributes: Customer Account Identifier; Account Status; Credit Status; Billing Terms; Tax Status; Responsible Branch; Effective From; Effective Through.
- **Customer Profile** (Financial Services): The institution's governed view of a Party as a Customer. Attributes: Customer Identifier; Customer Type; Customer Status; Risk Rating; Service Segment; Onboarded Date; Review Due Date; Responsible Unit.
- **Client Account** (Professional Services): continuing commercial relationship that groups Engagements.
- **Corporate Account** (Travel): A company's account with negotiated fares and rates, a travel policy, approvers, and billing arrangements, deciding which offers its travelers see and which bookings need approval. Attributes: Customer Account Identifier; Account Status; Negotiated Fare and Rate Codes; Travel Policy Reference; Approvers; Billing Method.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/crane-rental-orchestration.md](../../../../industry-patterns/crane-rental-orchestration.md#customers-and-job-sites) | Customer Account |
| [industry-patterns/financial-services.md](../../../../industry-patterns/financial-services.md#customer-onboarding-and-due-diligence) | Customer Profile |
| [industry-patterns/professional-services.md](../../../../industry-patterns/professional-services.md#clients-and-engagements) | Client Account |
| [industry-patterns/telecommunications.md](../../../../industry-patterns/telecommunications.md#customers-accounts-and-subscriptions) | Customer Account |
| [industry-patterns/travel.md](../../../../industry-patterns/travel.md#corporate-travel) | Corporate Account |
| [industry-patterns/wholesale-distribution.md](../../../../industry-patterns/wholesale-distribution.md#trade-accounts-and-credit) | Trade Account |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Customer](../party/customer.md) | owns | Customer Account | 1:M by provider | [crane-rental-orchestration](../../../../industry-patterns/crane-rental-orchestration.md) |
| [Party](../party/party.md) | has | Customer Profile | 1:M by institution | [financial-services](../../../../industry-patterns/financial-services.md) |
| [Customer](../party/customer.md) | owns | Customer Account | 1:M | [telecommunications](../../../../industry-patterns/telecommunications.md) |
| Customer Account | has | [Billing Account](../../finance/invoice/billing-account.md) | 1:M | [telecommunications](../../../../industry-patterns/telecommunications.md) |
| [Due Diligence Case](../../accounts/due-diligence-case/due-diligence-case.md) | evaluates | Customer Profile | M:1 | [financial-services](../../../../industry-patterns/financial-services.md) |
| [Customer](../party/customer.md) | owns | Trade Account | 1:M by selling legal entity | [wholesale-distribution](../../../../industry-patterns/wholesale-distribution.md) |
| Trade Account | has | [Credit Limit](credit-limit.md) | 1:M over time | [wholesale-distribution](../../../../industry-patterns/wholesale-distribution.md) |
| Trade Account | uses | [Payment Terms](../../finance/invoice/payment-terms.md) | M:0..1 | [wholesale-distribution](../../../../industry-patterns/wholesale-distribution.md) |
| Trade Account | uses | [Price List](../../product/offering/price-list.md) | M:0..1 | [wholesale-distribution](../../../../industry-patterns/wholesale-distribution.md) |
| Trade Account | places | [Sales Order](../../request/order/order.md) | 1:M | [wholesale-distribution](../../../../industry-patterns/wholesale-distribution.md) |

## Lifecycle

The account status (prospective, active, suspended, closed) and the credit status are kept separately:

- **Credit status Good Standing → Credit Hold**: exposure exceeds the [Credit Limit](credit-limit.md), the overdue amount exceeds the overdue threshold, or a credit authority places the hold; **Credit Hold → Good Standing** when payments bring exposure and overdue amounts back within limits, or a credit authority releases it with a reason.
- **Active → Suspended → Active**: no new orders are accepted while suspended; **Active or Suspended → Closed** once nothing is open or owed. Terminal.

## Operations

- open
- check-credit
- place-credit-hold
- release-credit-hold
- override-credit
- suspend
- close

## Integrity rules

1. Credit exposure and the overdue amount are derived for each selling legal entity as [Credit Limit](credit-limit.md) rule 2 defines; neither is entered by hand.
2. An order on a credit account is accepted, and released for delivery, only while the account is in good standing and the order's value fits within the remaining headroom; otherwise the order is held for credit, not refused, and is released by payment, a raised limit, or a recorded override.
3. An override names the order, the amount above the limit, the credit authority, and the reason; it covers that order only.
4. A suspended or closed account, or a disabled customer, accepts no new order, quote, or invoice; documents in progress continue to completion.
