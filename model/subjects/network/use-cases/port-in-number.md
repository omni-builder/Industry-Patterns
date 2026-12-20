---
type: use-case
title: "Port In Number"
description: "Bring a customer's mobile or fixed number from another provider: authorize, submit, confirm the port window, cut over, and activate service on the ported number."
tags: [telecommunications, canonical-model, use-case]
---

# Port In Number

## Goal

Move a customer's existing telephone number from the donor provider to this provider on the agreed date, with the subscriber's authorization, so that the customer is never without service for longer than the port window and the number is correctly recorded as ported in.

## Actors

Customer (subscriber); Gaining (Recipient) Provider acting through order management; Losing (Donor) Provider; number portability clearinghouse or central database (external); Fraud Analyst (exceptions).

## Trigger

A [Product Order](../../request/order/product-order.md) item asks to keep a number from another provider ([Capture Product Order](capture-product-order.md)).

## Preconditions

The number is active on the customer's account with the donor. The recipient's service that will carry the number is ordered. For mobile, a SIM or eSIM profile is allocated to the new line.

## Input

Number or numbers to port; donor provider; donor account number; port-out PIN or authorization code issued by the donor; subscriber name and address as held by the donor; requested port date; the recipient service and SIM.

## Context

A customer switches two mobile numbers to this provider and keeps both. The donor issued a port-out authorization code by text message. The jurisdiction's minimum porting interval for a simple mobile port is one business day, and the port window is 06:00–08:00. A new SIM is posted to the customer and activated on the port date.

## Flow

1. Create the port request for both numbers on the one donor account, with the subscriber's authorization code and the requested date no earlier than the minimum porting interval: [Port Request.submit](../service-order/port-request.md#operations). Enforces [Port Request](../service-order/port-request.md#integrity-rules) rules 1, 2, and 5.
2. Record each number as Ported In pending on this side and allocate the new SIM to the line: [SIM Profile.allocate](../network-resource/sim-profile.md#operations).
3. The donor validates the account number, the authorization code, and that the numbers are active on the account: [Port Request.validate](../service-order/port-request.md#operations). The donor may not refuse because the account has an unpaid balance (rule 3).
4. The donor confirms the port date and window: [Port Request.confirm](../service-order/port-request.md#operations). Tell the customer when to insert the new SIM.
5. On the port date, the clearinghouse updates routing to the recipient; activate the recipient's service on each number within the window and pair the SIM: [Port Request.activate](../service-order/port-request.md#operations); [SIM Profile.pair](../network-resource/sim-profile.md#operations); [SIM Profile.activate](../network-resource/sim-profile.md#operations); [Communication Identifier.port-in](../network-resource/communication-identifier.md#operations). Enforces rule 6 and [SIM Profile](../network-resource/sim-profile.md#integrity-rules) rule 1.
6. Assign each ported number to its Service Instance: [Communication Identifier.assign](../network-resource/communication-identifier.md#operations). Enforces [Communication Identifier](../network-resource/communication-identifier.md#integrity-rules) rules 1–2.
7. Both providers confirm and the donor terminates its service for those numbers; complete the port request and the port item of the product order: [Port Request.complete](../service-order/port-request.md#operations); [Product Order Item.complete](../../request/order/product-order-item.md#operations). Enforces [Product Order Item](../../request/order/product-order-item.md#integrity-rules) rule 5.

## Alternatives / Conditions

1. **Rejected for a wrong authorization code or account number** (step 3): [Port Request.reject](../service-order/port-request.md#operations) with the reason code; the item stays Pending; the customer obtains the correct details and a new request refers to the rejected one. The customer may use a temporary number meanwhile.
2. **Customer cancels before cut-over**: [Port Request.cancel](../service-order/port-request.md#operations); the allocated SIM is released; after cut-over the only way back is a new port request to the former provider.
3. **Port-out from this provider instead** (this provider is donor): validate the incoming request; a number within the SIM-swap hold period or flagged for fraud is held for verification with the account holder before confirming (rule 4); after cut-over: [Communication Identifier.port-out](../network-resource/communication-identifier.md#operations) and [Service Instance.terminate](../service-instance/service-instance.md#operations); any unpaid balance stays on the billing account and follows normal collection.
4. **Ported-in number later ceased** (service ended): the number is returned to its range holder, not to the own pool: [Communication Identifier.return-to-range-holder](../network-resource/communication-identifier.md#operations) (Communication Identifier rule 5).
5. **Only one of the two numbers can port** (step 3, the other is not on the account): the donor rejects that number; the other ports, and the rejected number is handled as alternative 1 (rule 5).
6. **Fixed-line port**: the port date is coordinated with the access line installation; the voice item depends on both ([Decompose and Fulfil Service Order](decompose-and-fulfil-service-order.md)).

## Outcome

The numbers work on this provider's network from the confirmed window, with the customer's new SIM, and are recorded as ported in.

## Output

Port request with donor confirmation and completion; activated SIM; assigned numbers; customer notification.

## Postconditions

Each ported number has one Assigned assignment to the customer's service, its port history, and its range holder recorded. The donor's service for those numbers is terminated.

## Related Use Cases

[Capture Product Order](capture-product-order.md); [Decompose and Fulfil Service Order](decompose-and-fulfil-service-order.md).

## Invoked Entity Operations

[Port Request.submit](../service-order/port-request.md#operations); [SIM Profile.allocate](../network-resource/sim-profile.md#operations); [Port Request.validate](../service-order/port-request.md#operations); [Port Request.confirm](../service-order/port-request.md#operations); [Port Request.activate](../service-order/port-request.md#operations); [SIM Profile.pair](../network-resource/sim-profile.md#operations); [SIM Profile.activate](../network-resource/sim-profile.md#operations); [Communication Identifier.port-in](../network-resource/communication-identifier.md#operations); [Communication Identifier.assign](../network-resource/communication-identifier.md#operations); [Port Request.complete](../service-order/port-request.md#operations); [Product Order Item.complete](../../request/order/product-order-item.md#operations); [Port Request.reject](../service-order/port-request.md#operations); [Port Request.cancel](../service-order/port-request.md#operations); [Communication Identifier.port-out](../network-resource/communication-identifier.md#operations); [Service Instance.terminate](../service-instance/service-instance.md#operations); [Communication Identifier.return-to-range-holder](../network-resource/communication-identifier.md#operations)
