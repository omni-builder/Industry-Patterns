---
type: use-case
title: "Rate Usage and Close Bill Cycle"
description: "Mediate and rate usage events against the plan's rules and allowances, then close the bill cycle with recurring, prorated, usage, and adjustment charges on one invoice per billing account."
tags: [telecommunications, canonical-model, use-case]
---

# Rate Usage and Close Bill Cycle

## Goal

Charge each customer exactly once, at the rate in force when the service was used, for every chargeable usage event and every recurring and one-time charge of the period, and issue one correct invoice per billing account at the end of the bill cycle.

## Actors

Mediation and rating acting for the provider; Billing Operations; Customer (receives the invoice).

## Trigger

Usage events arrive continuously from the network; the bill cycle date of a group of billing accounts is reached.

## Preconditions

The Product Instances are active with their agreed prices. Rating rule versions and allowances are in force for the period. Each Service Instance's identifier assignments are recorded with their dates.

## Input

Usage events (call detail records, data sessions, messages, roaming records from partners); assignment history of identifiers; price rules and allowances; Product Instances with prices and activation and termination dates; adjustments and credits approved in the period; payments received.

## Context

A postpaid mobile line on a 25.00 monthly plan with 20 GB of data and unlimited domestic calls, billed on the 1st. It was upgraded from a 15.00 plan on the 11th of a 30-day period. In the period the line used 23.4 GB of domestic data, made 3 calls to an international number (12 minutes 20 seconds in total, rated per started minute at 0.80), and roamed in a partner network for 2 days on a 5.00 daily pass.

## Flow

1. Receive each usage event and record it: [Usage Record.record](../../measurement/usage-record/usage-record.md#operations).
2. Mediate: validate the event, deduplicate it on source and sequence number, aggregate the partial records of a long data session, and guide it to the service that held the identifier at the event start time: [Usage Record.verify](../../measurement/usage-record/usage-record.md#operations). Enforces [Usage Record](../../measurement/usage-record/usage-record.md#integrity-rules) rule 2 and [Communication Identifier](../network-resource/communication-identifier.md#integrity-rules) rule 6.
3. Rate each event with the rule version effective at its start time, consuming the included allowances first: the first 20 GB from the allowance, the remaining 3.4 GB charged by the out-of-bundle rule; the international calls rounded to 13 started minutes, 10.40: [Price Rule.rate](../../product/offering/price-rule.md#operations); [Allowance or Bucket.consume](../../agreement/agreement/allowance-or-bucket.md#operations). Enforces [Price Rule](../../product/offering/price-rule.md#integrity-rules) rules 1, 3, and 4, and [Allowance or Bucket](../../agreement/agreement/allowance-or-bucket.md#integrity-rules) rules 1–2.
4. Raise the roaming daily pass charges from the roaming usage, and record the partner's usage for wholesale reconciliation ([Partner Usage](../interconnect-agreement/partner-usage.md)).
5. At the cycle date, raise the recurring charges for the period, prorated for the plan change: the old plan for 10 days and the new plan for 20 days, by the daily proration policy: [Price.prorate](../../product/offering/price.md#operations). Enforces [Price](../../product/offering/price.md#integrity-rules) rules 3–4 and [Product Instance](../../product/product-instance/product-instance.md#integrity-rules) rule 3. Each amount is raised as a Charge on the Billing Account: [Charge.raise](../../finance/invoice/charge.md#operations) ([Charge](../../finance/invoice/charge.md#integrity-rules) rules 1–2).
6. Apply the approved adjustments and credits of the period — [Adjustment.apply](../../finance/invoice/adjustment.md#operations) ([Adjustment](../../finance/invoice/adjustment.md#integrity-rules) rules 1–2) — and the taxes for the customer's jurisdiction.
7. Close the cycle: no further events for the period are rated onto this invoice; draft and issue one invoice per billing account with its due date: [Invoice.draft](../../finance/invoice/invoice.md#operations); [Invoice.issue](../../finance/invoice/invoice.md#operations); [Charge.bill](../../finance/invoice/charge.md#operations). At the period end each allowance is reset by its rollover rule: [Allowance or Bucket.reset](../../agreement/agreement/allowance-or-bucket.md#operations) (Allowance or Bucket rule 4).

## Alternatives / Conditions

1. **Event fails mediation** (step 2): the event is suspended with a reason and recycled after correction, never dropped; an event for an identifier not assigned at its start time is suspended for investigation.
2. **Duplicate event** (step 2): rejected as a duplicate; it is not rated.
3. **Late event** (after the cycle closed, within the late-usage window): rated with the rule version in force at its start time and billed on the next invoice (Price Rule rule 1); beyond the window it is written off.
4. **Wrong rating found after invoicing**: correct the usage record by a new record that reverses the original: [Usage Record.correct](../../measurement/usage-record/usage-record.md#operations), and credit the difference by an adjustment on the next invoice — [Adjustment.request](../../finance/invoice/adjustment.md#operations); [Adjustment.approve](../../finance/invoice/adjustment.md#operations) — the issued invoice is not edited (Usage Record rule 3).
5. **Prepaid line** (online charging): each event is rated in real time against the prepaid balance before or during the session, reserving units and consuming what was used — [Allowance or Bucket.reserve](../../agreement/agreement/allowance-or-bucket.md#operations); [Allowance or Bucket.release-reservation](../../agreement/agreement/allowance-or-bucket.md#operations) (Allowance or Bucket rules 1 and 5); when the balance is exhausted the session is ended or redirected to top-up ([Allowance or Bucket.top-up](../../agreement/agreement/allowance-or-bucket.md#operations)); there is no bill cycle invoice.
6. **Spend cap or bill shock limit reached** (step 3): notify the customer and restrict the chargeable service as the offering states: [Service Instance.restrict](../service-instance/service-instance.md#operations).
7. **Invoice found wrong before payment**: issue a credit note and a corrected invoice: [Invoice.credit](../../finance/invoice/invoice.md#operations); [Invoice.rebill](../../finance/invoice/invoice.md#operations).

## Outcome

Each billing account has one issued invoice for the period containing every chargeable event once and the correctly prorated recurring charges.

## Output

Rated usage with allowance consumption; recurring, one-time, and usage charges; invoice; suspended events for investigation.

## Postconditions

Every rated charge keeps its lineage to the usage events and the rule version that produced it. Allowances are reset for the new period.

## Related Use Cases

[Decompose and Fulfil Service Order](decompose-and-fulfil-service-order.md); [Apply Dunning](apply-dunning.md).

## Invoked Entity Operations

[Usage Record.record](../../measurement/usage-record/usage-record.md#operations); [Usage Record.verify](../../measurement/usage-record/usage-record.md#operations); [Price Rule.rate](../../product/offering/price-rule.md#operations); [Price.prorate](../../product/offering/price.md#operations); [Invoice.draft](../../finance/invoice/invoice.md#operations); [Invoice.issue](../../finance/invoice/invoice.md#operations); [Usage Record.correct](../../measurement/usage-record/usage-record.md#operations); [Service Instance.restrict](../service-instance/service-instance.md#operations); [Invoice.credit](../../finance/invoice/invoice.md#operations); [Invoice.rebill](../../finance/invoice/invoice.md#operations); [Allowance or Bucket.consume](../../agreement/agreement/allowance-or-bucket.md#operations); [Charge.raise](../../finance/invoice/charge.md#operations); [Adjustment.apply](../../finance/invoice/adjustment.md#operations); [Charge.bill](../../finance/invoice/charge.md#operations); [Allowance or Bucket.reset](../../agreement/agreement/allowance-or-bucket.md#operations); [Adjustment.request](../../finance/invoice/adjustment.md#operations); [Adjustment.approve](../../finance/invoice/adjustment.md#operations); [Allowance or Bucket.reserve](../../agreement/agreement/allowance-or-bucket.md#operations); [Allowance or Bucket.release-reservation](../../agreement/agreement/allowance-or-bucket.md#operations); [Allowance or Bucket.top-up](../../agreement/agreement/allowance-or-bucket.md#operations)
