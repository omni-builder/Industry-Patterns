---
type: use-case
title: "Open Account"
description: "Open a deposit Account for a new or existing customer after due diligence and screening."
tags: [financial-services, canonical-model, use-case]
---

# Open Account

## Goal

Open a deposit Account for a new or existing customer, with every owner identified, screened, and risk-rated, under an accepted Financial Agreement.

## Actors

Applicant; Account Officer (branch or digital onboarding); Financial Crime Analyst; Compliance Officer for enhanced due diligence. See [financial-services roles](../../../../industry-patterns/behavior/financial-services.md#financial-services-roles).

## Trigger

A [Product Application](../../request/request/application.md) for a current, savings, or term-deposit product is submitted.

## Preconditions

The Financial Product has a Product Version and Pricing Plan effective in the applicant's jurisdiction. The applicant has been authenticated in the channel.

## Input

Applicant and every owner, controller, and signer: identity details, identity evidence, tax residence and identifier, occupation or business activity. For a legal entity, its registration and ownership chain. Purpose of the account, expected activity, source of funds. Chosen Product Version, ownership type, signing rule, initial deposit.

## Context

A retail customer opening a current account online, or a small company opening a business account with two directors as signers. An existing customer with an approved, current Due Diligence Case does not need a new one unless the new product raises the risk rating.

## Flow

1. Record the application and identify every Party involved: owners, beneficial owners of 25% or more, at least one controlling person, signers.
2. Open the due diligence case for the customer: [Due Diligence Case.open](../due-diligence-case/due-diligence-case.md#operations). It evaluates the [Customer Profile](../../party/customer-account/customer-account.md).
3. Verify identity evidence for each person; request what is missing: [Due Diligence Case.request-information](../due-diligence-case/due-diligence-case.md#operations). Enforces [Beneficial Ownership](../due-diligence-case/beneficial-ownership.md) rules 1–3.
4. Screen the customer and every owner, controller, and signer against sanctions, politically exposed person, and adverse-media lists: [Screening Result.screen](../due-diligence-case/screening-result.md#operations).
5. Review and dispose of every potential match with distinguishing evidence: [Screening Result.dispose](../due-diligence-case/screening-result.md#operations). Enforces Screening Result rules 1–2.
6. Calculate the risk rating from the documented factors and set the due diligence level: [Due Diligence Case.assess-risk](../due-diligence-case/due-diligence-case.md#operations). Enforces Due Diligence Case rules 1–2.
7. Approve the case at the authority level the rating requires, setting the next review date: [Due Diligence Case.approve](../due-diligence-case/due-diligence-case.md#operations). Enforces Due Diligence Case rules 3–6.
8. Present the agreement and disclosures for the Product Version and record acceptance: [Financial Agreement.accept](../financial-agreement/financial-agreement.md#operations). Enforces Financial Agreement rules 1–2.
9. Open the Account with its owners, ownership type, signing rule, statement cycle, and Business Day Calendar: [Account.open](../financial-agreement/account.md#operations). Enforces [Account](../financial-agreement/account.md) rules 1–2.
10. Record signing authority for each signer who is not an owner: [Mandate.grant](../financial-agreement/mandate.md#operations).
11. Book the initial deposit, if any: [Financial Transaction.book](../financial-instruction/financial-transaction.md#operations). A deposit by cheque is placed under a deposit hold ([Place or Release Hold](place-or-release-hold.md)).

## Alternatives / Conditions

1. **Potential sanctions match cannot be cleared** (step 5): escalate to Compliance ([Screening Result.escalate](../due-diligence-case/screening-result.md#operations)); the application waits. A confirmed match ends onboarding with [Due Diligence Case.decline](../due-diligence-case/due-diligence-case.md#operations) and the report the sanctions regime requires.
2. **High risk or politically exposed person** (step 6): [Due Diligence Case.escalate-to-enhanced](../due-diligence-case/due-diligence-case.md#operations); source of funds and of wealth are verified and senior management approves before step 7.
3. **Evidence not provided within the application's validity** (step 3): the application expires and the case is withdrawn; nothing is opened.
4. **Existing customer with a current approved case** (step 2): skip steps 2–7 unless the product changes the risk factors; screening of any new signer (step 4) still applies.
5. **Joint account**: each joint owner goes through steps 3–5 and accepts the agreement in step 8.

## Outcome

The Account is Active with verified owners and authorities, or the application is declined or withdrawn with the reasons recorded.

## Output

Account number; accepted agreement and disclosure versions; risk rating and next review date; screening dispositions.

## Postconditions

The Due Diligence Case preserves evidence, screening, assessment, approver, and rationale for at least five years after the relationship ends. The customer is scheduled for periodic review by rating.

## Related Use Cases

[Place or Release Hold](place-or-release-hold.md); [Investigate Monitoring Alert](investigate-monitoring-alert.md) monitors the account once open.

## Invoked Entity Operations

[Due Diligence Case.open](../due-diligence-case/due-diligence-case.md#operations); [Due Diligence Case.request-information](../due-diligence-case/due-diligence-case.md#operations); [Due Diligence Case.assess-risk](../due-diligence-case/due-diligence-case.md#operations); [Due Diligence Case.escalate-to-enhanced](../due-diligence-case/due-diligence-case.md#operations); [Due Diligence Case.approve](../due-diligence-case/due-diligence-case.md#operations); [Due Diligence Case.decline](../due-diligence-case/due-diligence-case.md#operations); [Screening Result.screen](../due-diligence-case/screening-result.md#operations); [Screening Result.dispose](../due-diligence-case/screening-result.md#operations); [Screening Result.escalate](../due-diligence-case/screening-result.md#operations); [Financial Agreement.accept](../financial-agreement/financial-agreement.md#operations); [Account.open](../financial-agreement/account.md#operations); [Mandate.grant](../financial-agreement/mandate.md#operations); [Financial Transaction.book](../financial-instruction/financial-transaction.md#operations)
