---
type: use-case
title: "Obtain Approval for Billable Work"
description: "Hold billable work that exceeds the customer's approval limit, prepare and issue a Service Quote, record the customer's acceptance or refusal, and resume or close the work order accordingly."
tags: [equipment-service, canonical-model, use-case]
---

# Obtain Approval for Billable Work

## Goal

The customer is never billed for work they did not agree to: work above the not-to-exceed amount or standing approval waits for an accepted quote, the accepted version is the basis of the charge, and a refusal ends the work cleanly with the diagnosis charged where agreed.

## Actors

Service coordinator ([Service Coordinator](../../../../industry-patterns/behavior/equipment-service.md#actors-and-roles)) (primary); Technician (provides the diagnosis and estimate); Customer Contact (accepts or refuses); service manager (approves discounts).

## Trigger

During diagnosis, the billable estimate exceeds the order's not-to-exceed amount or the customer's standing approval limit (default zero for depot repair); or coverage was determined again as billable because of an excluded cause.

## Preconditions

The Service Work Order is In Progress or awaiting diagnosis, with coverage determined.

## Input

Diagnosis; estimated labor hours, parts, and travel; coverage split (covered and billable lines); price list and agreement discounts.

## Context

The quote protects both sides: the customer agrees a price, and the business has evidence of the agreement if the invoice is disputed. While the customer decides, the order is on hold with a reason so dispatch does not count it as workable, and the service level clock may pause if the agreement lists awaiting customer approval. Quotes expire because part prices and the machine's condition change.

## Flow

1. The order is put on hold with reason awaiting customer approval ([Service Work Order.hold](../work-effort/service-work-order.md#operations)); the clock pauses where the agreement allows ([Service Level Clock.pause](../work-effort/service-level-clock.md#operations)). *Rules:* [Service Work Order](../work-effort/service-work-order.md#integrity-rules) rule 2; [Service Level Clock](../work-effort/service-level-clock.md#integrity-rules) rule 3.
2. The coordinator prepares the quote from the technician's estimate, showing covered lines at zero and billable lines priced ([Service Work Order.quote](../work-effort/service-work-order.md#operations), [Quote.draft](../../request/quote/quote.md#operations), [Quote.price](../../request/quote/quote.md#operations)).
3. Discounts beyond the coordinator's authority are approved by the service manager; the quote is issued to the Customer Contact with its expiration date ([Quote.issue](../../request/quote/quote.md#operations)). *Rules:* [Quote](../../request/quote/quote.md#integrity-rules) rules 4 and 5.
4. The Customer Contact accepts the quote ([Quote.accept](../../request/quote/quote.md#operations)), with the name of the person and the time recorded. *Rules:* [Quote](../../request/quote/quote.md#integrity-rules) rules 1 and 3.
5. The order records the accepted amount as its approved amount, the hold is cleared ([Service Work Order.approve-quote](../work-effort/service-work-order.md#operations), [Service Work Order.resume](../work-effort/service-work-order.md#operations)), and the clock resumes ([Service Level Clock.resume](../work-effort/service-level-clock.md#operations)).
6. The order returns to Scheduled for a new visit or continues in the current visit if the technician is still on site.

## Alternatives / Conditions

- 3a. The repair cost exceeds the business's repair-or-replace threshold for the equipment's age: the quote offers replacement as an option.
- 4a. The customer asks for a change: a revision is issued and supersedes the earlier version ([Quote.revise](../../request/quote/quote.md#operations)). *Rules:* [Quote](../../request/quote/quote.md#integrity-rules) rule 2.
- 4b. The customer refuses ([Quote.reject](../../request/quote/quote.md#operations)): the order is completed with remedy no repair, customer declined; the diagnostic charge is billed where the agreement or the approved rates allow; the equipment is left safe, or taken out of service if it is unsafe.
- 4c. No answer by the expiration date: the quote expires ([Quote.expire](../../request/quote/quote.md#operations)); the coordinator follows up, and after the waiting period the order is cancelled with the reason ([Service Work Order.cancel](../work-effort/service-work-order.md#operations)).
- 5a. During the repair the technician finds more work: a new quote for the extra work is issued; work already approved continues.

## Outcome

The billable work is approved and the order resumes, or it is declined and the order is completed or cancelled with the reason.

## Output

Issued and accepted, rejected, or expired Service Quote; approved amount on the order; hold history; paused and resumed clocks.

## Postconditions

Charges released at billing do not exceed the accepted quote without a further approval.

## Related Use Cases

[Complete Service Visit](complete-service-visit.md) can raise it; [Bill Service Work](bill-service-work.md) uses the accepted amount.

## Invoked Entity Operations

[Service Work Order.hold](../work-effort/service-work-order.md#operations); [Service Work Order.quote](../work-effort/service-work-order.md#operations); [Service Work Order.approve-quote](../work-effort/service-work-order.md#operations); [Service Work Order.resume](../work-effort/service-work-order.md#operations); [Service Work Order.cancel](../work-effort/service-work-order.md#operations); [Service Level Clock.pause](../work-effort/service-level-clock.md#operations); [Service Level Clock.resume](../work-effort/service-level-clock.md#operations); [Quote.draft](../../request/quote/quote.md#operations); [Quote.price](../../request/quote/quote.md#operations); [Quote.issue](../../request/quote/quote.md#operations); [Quote.accept](../../request/quote/quote.md#operations); [Quote.revise](../../request/quote/quote.md#operations); [Quote.reject](../../request/quote/quote.md#operations); [Quote.expire](../../request/quote/quote.md#operations)
