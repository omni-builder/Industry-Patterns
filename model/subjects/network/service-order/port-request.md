---
type: entity
title: "Port Request"
---

# Port Request

Subject: [Service Provisioning and Networks](../README.md). ABE: [Service Order](README.md).

Specializes: [Request](../../request/request/request.md). Inherit its meaning; apply the refinements below in this context.

## Definition and detail

A request, exchanged between the losing (donor) provider and the gaining (recipient) provider, usually through a national number portability clearinghouse or central reference database, to move one or more of a subscriber's numbers from one provider to the other on an agreed port date.

Logical attributes: Port Request Identifier; Direction (port-in or port-out); Port Request Status; Donor Provider; Recipient Provider; Numbers; Account Number at Donor; Authorization Code or Port-Out PIN; Subscriber Name and Address; Requested Port Date; Confirmed Port Date and Window; Rejection Reason; Submitted At; Completed At.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/telecommunications.md](../../../../industry-patterns/telecommunications.md#port-request) | Port Request |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| Port Request | transfers | [Communication Identifier](../network-resource/communication-identifier.md) | M:M | [telecommunications](../../../../industry-patterns/telecommunications.md) |
| [Product Order Item](../../request/order/product-order-item.md) | raises | Port Request | 1:0..1 | [telecommunications](../../../../industry-patterns/telecommunications.md) |

## Lifecycle

- **Draft → Submitted**: the gaining provider sends the request with the subscriber's authorization.
- **Submitted → Confirmed**: the donor validates the account details and confirms the port date and window.
- **Submitted → Rejected**: the donor rejects with a reason code (account number or PIN mismatch, number not active on the account, pending order on the number, port already in progress). A corrected request is a new submission that refers to the rejected one.
- **Confirmed → Activated**: on the port date the routing of the numbers moves to the recipient and the recipient's service is activated.
- **Activated → Completed**: both providers confirm; the donor terminates its service for those numbers. Terminal.
- **Draft, Submitted or Confirmed → Cancelled**: the subscriber or the recipient cancels before cut-over. Terminal; after cut-over the only way back is a new port request.

## Operations

- submit
- validate
- confirm
- reject
- cancel
- activate
- complete

## Integrity rules

1. A port request carries the subscriber's authorization: the account number and port-out PIN or authorization code issued by the donor. If any of these does not match the donor's records, the request is rejected with the reason code; it is not partially accepted.
2. The requested port date is no earlier than the jurisdiction's minimum porting interval (for example one business day for a simple mobile port) and is confirmed by the donor before any service activation is scheduled.
3. The donor may not refuse a port-out because the account has an unpaid balance; the debt stays on the donor's billing account and follows normal collections.
4. A port-out request for a line within the SIM-swap hold period, or flagged for fraud, is held for verification with the account holder before confirmation.
5. Numbers on one request belong to one donor account; a request may port some of the account's numbers, and the numbers not ported stay in service on that account.
6. The recipient's service for each number is activated within the confirmed port window, and the donor terminates its service only after cut-over, so the subscriber is never without service for longer than the window.
