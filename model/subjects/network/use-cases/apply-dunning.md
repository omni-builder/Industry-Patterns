---
type: use-case
title: "Apply Dunning"
description: "Collect an overdue telecommunications balance through reminders, partial barring, suspension, and termination, lifting each step when the customer pays or agrees an arrangement."
tags: [telecommunications, canonical-model, use-case]
---

# Apply Dunning

## Goal

Recover an overdue balance with proportionate, notified steps that respect the customer's rights (disputed amounts, emergency calls, vulnerable customers), and restore service promptly when the customer pays, without losing the customer's numbers or resources during suspension.

## Actors

Collections Agent; Customer or Account Holder; Billing Operations; collection agency (external, at final step).

## Trigger

An invoice remains unpaid on its due date ([Rate Usage and Close Bill Cycle](rate-usage-and-close-bill-cycle.md)).

## Preconditions

The invoice is issued to a billing account with a due date. The customer's credit class and the Active Dunning Plan for the segment are known ([Dunning Plan](../../finance/collection-case/dunning-plan.md#integrity-rules) rule 2).

## Input

Billing account balance and ageing; invoices and their due dates; open billing disputes; payments received; customer segment and credit class; vulnerability or protected-customer flags; dunning schedule.

## Context

A consumer billing account owes 84.00, of which 20.00 is a roaming charge the customer disputes. The [Dunning Plan](../../finance/collection-case/dunning-plan.md) for consumers is the pattern's default: reminder at due date + 7 days, outgoing-call bar at + 21 days, full suspension at + 35 days, termination and collection agency at + 60 days, with a tolerance of 5.00. Barring must keep emergency calls.

## Flow

1. The day after the due date, open the Dunning Treatment for the account under the segment's plan, excluding the disputed 20.00 from the collectable balance: it stays due but is not dunned while the dispute is open ([Dispute](../../case/case/dispute.md#integrity-rules) rule 2). The collectable balance is 64.00, above the tolerance: [Dunning Treatment.open](../../finance/collection-case/collection-case.md#operations). Enforces [Collection Case](../../finance/collection-case/collection-case.md#integrity-rules) rules 1–2.
2. At due date + 7 days, send a payment reminder with the amount, the dispute exclusion, and the next step and its date: [Dunning Treatment.apply-step](../../finance/collection-case/collection-case.md#operations). Enforces Collection Case rule 3.
3. At + 21 days, the treatment applies the barring step announced in the reminder ([Dunning Treatment.apply-step](../../finance/collection-case/collection-case.md#operations)): bar outgoing chargeable calls and data on the account's lines, with reason non-payment; incoming calls and emergency calls keep working: [Service Instance.restrict](../service-instance/service-instance.md#operations). Enforces [Service Instance](../service-instance/service-instance.md#integrity-rules) rules 4–5.
4. At + 35 days, after a final notice, suspend the services and their products; numbers and resources stay assigned, and the recurring price continues unless the offering states a reduced rate: [Service Instance.suspend](../service-instance/service-instance.md#operations); [Product Instance.suspend](../../product/product-instance/product-instance.md#operations). Enforces Service Instance rule 6 and [Product Instance](../../product/product-instance/product-instance.md#integrity-rules) rule 6.
5. When the customer pays the collectable balance (a Payment allocated to the oldest invoices first: [Payment.receive](../../finance/payment/payment.md#operations); [Payment.allocate](../../finance/payment/payment.md#operations); [Payment](../../finance/payment/payment.md#integrity-rules) rule 2), the treatment is resolved and lifts the bar or suspension the same day — [Dunning Treatment.resolve](../../finance/collection-case/collection-case.md#operations) (Collection Case rule 5): [Service Instance.resume](../service-instance/service-instance.md#operations); [Product Instance.resume](../../product/product-instance/product-instance.md#operations). Enforces Service Instance rule 4.

## Alternatives / Conditions

1. **Payment arrangement** (any step): the Collections Agent agrees instalments — [Payment Arrangement.agree](../../finance/collection-case/payment-arrangement.md#operations); [Dunning Treatment.hold](../../finance/collection-case/collection-case.md#operations); dunning pauses while instalments are paid on time ([Payment Arrangement.record-installment-payment](../../finance/collection-case/payment-arrangement.md#operations)) and resumes at the step reached if one is missed — [Payment Arrangement.break](../../finance/collection-case/payment-arrangement.md#operations); [Dunning Treatment.release-hold](../../finance/collection-case/collection-case.md#operations). Enforces [Payment Arrangement](../../finance/collection-case/payment-arrangement.md#integrity-rules) rules 1–3.
2. **Customer pays part** (step 5): the bar stays until the collectable balance falls below the segment's tolerance (for example 5.00).
3. **Dispute upheld** (step 1): the 20.00 is credited by an adjustment that references the dispute ([Dispute.uphold](../../case/case/dispute.md#operations)); if rejected ([Dispute.reject](../../case/case/dispute.md#operations)), it joins the collectable balance with a new reminder.
4. **Vulnerable or protected customer** (steps 3–4): barring and suspension need the Collections Agent's approval and a contact attempt first, or the step is held or skipped with a reason — [Dunning Treatment.skip-step](../../finance/collection-case/collection-case.md#operations) (Collection Case rule 4); some jurisdictions forbid disconnection in winter or for medical-need customers.
5. **No payment by + 60 days**: terminate the services and products; early termination charges from the commitment are raised on the final invoice: [Service Instance.terminate](../service-instance/service-instance.md#operations); [Product Instance.terminate](../../product/product-instance/product-instance.md#operations) (Product Instance rule 4). Numbers enter quarantine ([Communication Identifier](../network-resource/communication-identifier.md#integrity-rules) rule 4). The debt is passed to a collection agency or written off: [Dunning Treatment.refer-to-agency](../../finance/collection-case/collection-case.md#operations); [Invoice.write-off](../../finance/invoice/invoice.md#operations); [Dunning Treatment.close](../../finance/collection-case/collection-case.md#operations) (Collection Case rule 6).
6. **Customer ports out while in debt**: the port cannot be refused for the debt; the balance stays on the billing account and is collected by this process ([Port Request](../service-order/port-request.md#integrity-rules) rule 3).
7. **Prepaid line**: no dunning; service stops when the balance is exhausted and resumes on top-up.

## Outcome

The balance is paid, arranged, or passed to collection, and service is restored or ended in line with the customer's payment, with each step notified.

## Output

Reminders and notices; barring, suspension, resumption, or termination of services; payment arrangement; write-off or collection referral.

## Postconditions

Every bar and suspension records its reason and the decision that lifted it. Disputed amounts were never dunned. Assignments are kept through suspension and released only by termination.

## Related Use Cases

[Rate Usage and Close Bill Cycle](rate-usage-and-close-bill-cycle.md); [Port In Number](port-in-number.md).

## Invoked Entity Operations

[Service Instance.restrict](../service-instance/service-instance.md#operations); [Service Instance.suspend](../service-instance/service-instance.md#operations); [Product Instance.suspend](../../product/product-instance/product-instance.md#operations); [Service Instance.resume](../service-instance/service-instance.md#operations); [Product Instance.resume](../../product/product-instance/product-instance.md#operations); [Dispute.uphold](../../case/case/dispute.md#operations); [Dispute.reject](../../case/case/dispute.md#operations); [Service Instance.terminate](../service-instance/service-instance.md#operations); [Product Instance.terminate](../../product/product-instance/product-instance.md#operations); [Invoice.write-off](../../finance/invoice/invoice.md#operations); [Dunning Treatment.open](../../finance/collection-case/collection-case.md#operations); [Dunning Treatment.apply-step](../../finance/collection-case/collection-case.md#operations); [Payment.receive](../../finance/payment/payment.md#operations); [Payment.allocate](../../finance/payment/payment.md#operations); [Dunning Treatment.resolve](../../finance/collection-case/collection-case.md#operations); [Payment Arrangement.agree](../../finance/collection-case/payment-arrangement.md#operations); [Dunning Treatment.hold](../../finance/collection-case/collection-case.md#operations); [Payment Arrangement.record-installment-payment](../../finance/collection-case/payment-arrangement.md#operations); [Payment Arrangement.break](../../finance/collection-case/payment-arrangement.md#operations); [Dunning Treatment.release-hold](../../finance/collection-case/collection-case.md#operations); [Dunning Treatment.skip-step](../../finance/collection-case/collection-case.md#operations); [Dunning Treatment.refer-to-agency](../../finance/collection-case/collection-case.md#operations); [Dunning Treatment.close](../../finance/collection-case/collection-case.md#operations)
