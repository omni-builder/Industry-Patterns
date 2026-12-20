---
type: use-case
title: "Place or Release Hold"
description: "Reserve or restrict funds on an Account with a Hold, and end it when its source ends."
tags: [financial-services, canonical-model, use-case]
---

# Place or Release Hold

## Goal

Reserve or restrict an amount on an Account so that it is not available to spend, for exactly as long as its source requires, and return it to the available balance when that ends.

## Actors

Card authorization (system actor); Operations Specialist; Legal Order Processor; Financial Crime Analyst.

## Trigger

One of: a card authorization is approved; a cheque is deposited; a garnishment, levy, or court order is received; a pledge is agreed; a compliance review requires funds to be restricted. For release: the source ends, the hold expires, or an authorized person releases it.

## Preconditions

The Account is Active, Inactive, or Dormant (a legal hold may be placed on any open Account). The source document or authorization exists.

## Input

Account; hold type; amount and currency; source reference; reason; authority; expiration time (or review date for legal and compliance holds).

## Context

A cardholder pays at a hotel and the hotel authorizes 300 for three nights; the checkout charge is 340 including a minibar charge. A customer deposits a 9,000 cheque into a two-week-old account. A creditor's garnishment order arrives for an account that receives monthly federal benefit payments.

## Flow

1. Decide the authorization, where the hold comes from one: [Transaction Authorization.decide](../../finance/payment/transaction-authorization.md#operations). Enforces Transaction Authorization rules 1–2 and [Balance](../financial-agreement/balance.md) rule 6.
2. Place the hold with its type, amount, source, and expiration: [Hold.place](../financial-agreement/hold.md#operations). Enforces [Hold](../financial-agreement/hold.md) rules 1–2. The available balance is recalculated (Balance rule 1).
3. For a deposit hold, set the availability dates from the funds-availability schedule and notify the customer of any extended hold with its reason: Hold rule 4.
4. For a legal hold, determine the protected amount and freeze no more than the order states: Hold rule 5. Restrict the Account if the order requires it: [Account.place-restriction](../financial-agreement/account.md#operations).
5. When the transaction the hold reserved for posts, book it and capture the hold: [Financial Transaction.book](../financial-instruction/financial-transaction.md#operations); [Hold.capture](../financial-agreement/hold.md#operations). Enforces Hold rule 3; any excess over tolerance is checked against the available balance.
6. When the source ends without a posting (merchant reversal, item collected, order lifted), release the hold: [Hold.release](../financial-agreement/hold.md#operations). Enforces Hold rule 6.
7. When the expiration time passes, expire the hold and its authorization: [Hold.expire](../financial-agreement/hold.md#operations); [Transaction Authorization.expire](../../finance/payment/transaction-authorization.md#operations).

## Alternatives / Conditions

1. **Incremental authorization** (hotel or car rental extends the stay): [Hold.adjust](../financial-agreement/hold.md#operations) raises the amount after a new authorization decision.
2. **Capture above tolerance** (step 5): the posting proceeds, and the excess is a new debit against the available balance; if that would overdraw the account, overdraft rules apply.
3. **Deposited cheque returned unpaid** (step 6): the hold is released and the deposit is reversed by a linked return transaction ([Financial Transaction.reverse](../financial-instruction/financial-transaction.md#operations)) with a returned-item fee if the Pricing Plan has one.
4. **Customer asks to release an authorization hold early**: refused unless the merchant's reversal or written confirmation is provided (Hold rule 6).
5. **Legal order lifted or satisfied**: release by the role that placed it; if satisfied, the frozen amount is paid to the creditor by a booked transaction instead.

## Outcome

The amount is reserved for exactly the period its source requires, and the available balance reflects it throughout.

## Output

Hold reference; available balance before and after; customer notice for extended deposit holds and legal holds.

## Postconditions

Every hold ends as Captured, Released, or Expired with its reason; legal and compliance holds have a review date.

## Related Use Cases

[Post Transaction](post-transaction.md); [Open Account](open-account.md).

## Invoked Entity Operations

[Transaction Authorization.decide](../../finance/payment/transaction-authorization.md#operations); [Transaction Authorization.expire](../../finance/payment/transaction-authorization.md#operations); [Hold.place](../financial-agreement/hold.md#operations); [Hold.adjust](../financial-agreement/hold.md#operations); [Hold.capture](../financial-agreement/hold.md#operations); [Hold.release](../financial-agreement/hold.md#operations); [Hold.expire](../financial-agreement/hold.md#operations); [Account.place-restriction](../financial-agreement/account.md#operations); [Financial Transaction.book](../financial-instruction/financial-transaction.md#operations); [Financial Transaction.reverse](../financial-instruction/financial-transaction.md#operations)
