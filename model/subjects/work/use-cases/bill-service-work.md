---
type: use-case
title: "Bill Service Work"
description: "Review a completed Service Work Order, approve its time, release billable charges net of entitlement coverage, raise a warranty claim for manufacturer-covered work, invoice the bill-to customer, and close the order."
tags: [equipment-service, canonical-model, use-case]
---

# Bill Service Work

## Goal

The customer is billed exactly for the billable work done and agreed, covered work is not billed but its cost is recorded and recovered from the manufacturer where it applies, and the order is closed so it cannot change after billing.

## Actors

Service manager ([Service Manager](../../../../industry-patterns/behavior/equipment-service.md#actors-and-roles)) (primary, billing review); billing clerk; Contract Administrator (for contract billing questions).

## Trigger

A Service Work Order is Completed.

## Preconditions

All visits of the order are closed; time entries are submitted; the customer's acceptance or the reason it is missing is recorded.

## Input

Completed Service Work Order; approved Time Entries; parts used; travel; coverage determination and entitlements applied; accepted quote or approved amount; price list and agreement rates; bill-to customer.

## Context

Billing review is the control point between field records and money. Covered work is not free to the business: its cost is recorded to the contract or the warranty, and manufacturer warranty work is claimed back from the manufacturer under its labor-time and parts rules. Contract customers are often billed periodically for the contract itself and per order only for what the contract excludes.

## Flow

1. The service manager reviews and approves the order's time entries; returned entries go back to the technician for correction ([Time Entry.correct](../../workforce/time-entry/time-entry.md#operations)). *Rules:* [Service Work Order](../work-effort/service-work-order.md#integrity-rules) rule 5.
2. The manager checks the order's completeness: codes, checklist, acceptance, and for a refused signature the review. *Rules:* [Service Work Order](../work-effort/service-work-order.md#integrity-rules) rules 6 and 7.
3. The manager reviews the order for billing ([Service Work Order.review-for-billing](../work-effort/service-work-order.md#operations)): labor, parts, and travel are priced, the lines covered by the applied entitlements are excluded, and the billable lines are raised as Service Charges within the accepted quote or approved amount — [Service Charge.raise](../../finance/invoice/charge.md#operations) ([Charge](../../finance/invoice/charge.md#integrity-rules) rules 1–2). *Rules:* [Service Work Order](../work-effort/service-work-order.md#integrity-rules) rules 2 and 8; [Warranty or Service Entitlement](../../agreement/agreement/warranty-or-service-entitlement.md#integrity-rules) rule 3.
4. For work covered by a manufacturer warranty, a warranty claim to the manufacturer is prepared with the serial number, failure date, codes, parts, and labor at the manufacturer's allowed times; the defective parts are returned as the manufacturer asks.
5. The charges are invoiced to the order's bill-to customer, alone or with other orders on the customer's billing cycle ([Invoice.draft](../../finance/invoice/invoice.md#operations), [Invoice.issue](../../finance/invoice/invoice.md#operations); [Service Charge.bill](../../finance/invoice/charge.md#operations)).
6. The order is closed ([Service Work Order.close](../work-effort/service-work-order.md#operations)); first-time-fix is counted when the callback period ends without a callback. *Rules:* [Service Work Order](../work-effort/service-work-order.md#integrity-rules) rules 9 and 10; [Work Order](../work-effort/work-order.md#integrity-rules) rules 4 and 5.

## Alternatives / Conditions

- 3a. Billable lines exceed the accepted quote: the excess is held for the customer's approval — [Service Charge.hold](../../finance/invoice/charge.md#operations) — or waived by the manager with a reason — [Service Charge.waive](../../finance/invoice/charge.md#operations) (Charge rules 4–5).
- 3b. The manager grants goodwill: the lines are recorded as covered by a goodwill entitlement with the reason.
- 3c. Fully covered work: no customer charge is released; cost is recorded to the contract or warranty and the flow continues at step 4 or 6.
- 4a. The manufacturer rejects the warranty claim (out of warranty, missing part return): the claim is corrected and resubmitted, or the cost stays with the business; the customer is not billed afterwards for work told as covered.
- 5a. The customer disputes the invoice: the invoice is credited and rebilled after review ([Invoice.credit](../../finance/invoice/invoice.md#operations), [Invoice.rebill](../../finance/invoice/invoice.md#operations)); the order stays closed.
- 6a. A repeat failure within the callback period: a new order is opened and linked as a callback; the original stays closed and is no longer counted as first-time fix.

## Outcome

Billable work is invoiced, covered work is costed and claimed, and the order is Closed.

## Output

Approved Time Entries; Service Charges; Invoice; warranty claim to the manufacturer; closed Service Work Order.

## Postconditions

The order cannot be changed; its cost, revenue, coverage, and first-time-fix status are available for service and contract profitability.

## Related Use Cases

[Complete Service Visit](complete-service-visit.md) and [Obtain Approval for Billable Work](obtain-approval-for-billable-work.md) precede it.

## Invoked Entity Operations

[Time Entry.correct](../../workforce/time-entry/time-entry.md#operations); [Service Work Order.review-for-billing](../work-effort/service-work-order.md#operations); [Invoice.draft](../../finance/invoice/invoice.md#operations); [Invoice.issue](../../finance/invoice/invoice.md#operations); [Invoice.credit](../../finance/invoice/invoice.md#operations); [Invoice.rebill](../../finance/invoice/invoice.md#operations); [Service Work Order.close](../work-effort/service-work-order.md#operations); [Service Charge.raise](../../finance/invoice/charge.md#operations); [Service Charge.hold](../../finance/invoice/charge.md#operations); [Service Charge.waive](../../finance/invoice/charge.md#operations); [Service Charge.bill](../../finance/invoice/charge.md#operations)
