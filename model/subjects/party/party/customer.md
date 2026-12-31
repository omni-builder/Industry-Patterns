---
type: entity
title: "Customer"
---

# Customer

Subject: [Parties and Roles](../README.md).

Also known as: Customer (Crane Rental), Customer (Equipment Service), Client (Professional Services), Customer (E-Commerce), Customer (Telecommunications).

## Definition and detail

A Party, in the customer role, that buys, receives, or is entitled to the provider's Products or Services.

### In industries

- **Customer** (E-Commerce): A registered shopper with an account, or a guest known only by the email and addresses on an order. Promotion limits and fraud checks count guests by email and payment instrument; a later account with the same verified email may claim past guest orders. Attributes: Customer Identifier; Email; Guest Indicator; Marketing Consent; Customer Group; Registered At.
- **Customer** (Telecommunications): The party that buys and is liable; a credit check at the first order gives it a credit class that limits the number of lines, the device value on installments, and whether a deposit is needed. Attributes: Customer Identifier; Customer Type (consumer, business, wholesale); Credit Class; Credit Checked At; Identity Verification Status; Segment.
- **Customer** (Crane Rental): A contractor, industrial owner, or other organization that rents cranes or buys lifting services, often for a Project of a general contractor or site owner who is a different Party. Credit approval of the customer role decides whether its lines may go on rent. Attributes: Customer Identifier; Legal Name; Customer Type; Credit Status; Credit Limit; Insurance Certificate on File; Tax Exemption.
- **Customer** (Equipment Service): Party whose equipment is serviced or supplied.
- **Client** (Professional Services): Person or organization receiving professional services. Attributes: Client Identifier; Client Name; Client Type; Client Status; Primary Contact Name; Primary Email Address; Primary Phone Number; Billing Address.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/e-commerce.md](../../../../industry-patterns/e-commerce.md#customers-and-shopping) | Customer |
| [industry-patterns/telecommunications.md](../../../../industry-patterns/telecommunications.md#customers-accounts-and-subscriptions) | Customer |
| [industry-patterns/crane-rental-orchestration.md](../../../../industry-patterns/crane-rental-orchestration.md#customers-and-job-sites) | Customer |
| [industry-patterns/equipment-service.md](../../../../industry-patterns/equipment-service.md#customers-and-installed-equipment) | Customer |
| [industry-patterns/professional-services.md](../../../../industry-patterns/professional-services.md#clients-and-engagements) | Client |
| [industry-patterns/travel.md](../../../../industry-patterns/travel.md#travelers-and-customers) | Customer |
| [industry-patterns/insurance.md](../../../../industry-patterns/insurance.md#customers-and-parties) | Customer |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| Customer | owns | [Customer Account](../customer-account/customer-account.md) | 1:M | [telecommunications](../../../../industry-patterns/telecommunications.md) |
| Customer | owns | [Cart](../../request/order/cart.md) | 1:M | [e-commerce](../../../../industry-patterns/e-commerce.md) |
| Customer | places | [Order](../../request/order/order.md) | 1:M | [e-commerce](../../../../industry-patterns/e-commerce.md) |
| Customer | opens | [Customer Case](../../case/case/case.md) | 1:M | [e-commerce](../../../../industry-patterns/e-commerce.md) |
| Customer | owns | [Customer Account](../customer-account/customer-account.md) | 1:M by provider | [crane-rental-orchestration](../../../../industry-patterns/crane-rental-orchestration.md) |
| Customer | sponsors | [Project](../../work/project/project.md) | 1:M | [crane-rental-orchestration](../../../../industry-patterns/crane-rental-orchestration.md) |
| Client | sponsors | [Engagement](../../agreement/agreement/engagement.md) | 1:M | [professional-services](../../../../industry-patterns/professional-services.md) |
| Client | receives | [Invoice](../../finance/invoice/invoice.md) | 1:M | [professional-services](../../../../industry-patterns/professional-services.md) |
| Customer | owns | [Equipment](../../resource/equipment-model/equipment.md) | 1:M | [equipment-service](../../../../industry-patterns/equipment-service.md) |
| Customer | operates | [Equipment](../../resource/equipment-model/equipment.md) | 1:M | [equipment-service](../../../../industry-patterns/equipment-service.md) |
| [Service Work Order](../../work/work-effort/service-work-order.md) | is billed to | Customer | M:1 | [equipment-service](../../../../industry-patterns/equipment-service.md) |
| Customer | has | [Beneficial Ownership](../../accounts/due-diligence-case/beneficial-ownership.md) | 1:M | [financial-services](../../../../industry-patterns/financial-services.md) |
