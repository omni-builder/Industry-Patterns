---
type: entity
title: "Policy"
---

# Policy

Subject: [Insurance Coverage and Claims](../README.md). ABE: [Policy](README.md).

Specializes: [Agreement](../../agreement/agreement/agreement.md). Inherit its meaning; apply the refinements below in this context.

## Definition and detail

The insurance Agreement under which an Insurer accepts defined risks of its named insureds, for premium, over one or more [Policy Periods](policy-period.md). Every change is made by a dated [Policy Transaction](policy-transaction.md), so the contract in force on any date can be reproduced exactly, whenever the change was processed.

Logical attributes: Policy Identifier; Policy Number; Line of Business; Product Version; Writing Company (the issuing Insurer); Policyholder (first named insured); Producer of Record; Governing Jurisdiction; Original Inception Date; Current Policy Period; Policy Status; Currency; Coverage Trigger (occurrence or claims-made); Retroactive Date (claims-made only); Billing Account.

ACORD applications and certificates name the same participants and dates Named Insured, Producer, Policy Period and Additional Interest (mortgagee, loss payee, lienholder).

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/insurance.md](../../../../industry-patterns/insurance.md#policy) | Policy |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Quote Option](../underwriting-case/quote-option.md) | is bound as | Policy | 1:0..1 | [insurance](../../../../industry-patterns/insurance.md) |
| [Insurance Application](../../request/request/application.md) | produces | Policy | 1:0..1 | [insurance](../../../../industry-patterns/insurance.md) |
| Policy | contains | [Policy Period](policy-period.md) | 1:M | [insurance](../../../../industry-patterns/insurance.md) |
| Policy | has | [Policy Party](../../agreement/agreement/agreement-role.md) | 1:M | [insurance](../../../../industry-patterns/insurance.md) |
| Policy | covers | [Insured Object](insured-object.md) | M:M through Coverage | [insurance](../../../../industry-patterns/insurance.md) |
| Policy | contains | [Coverage](../coverage/coverage.md) | 1:M | [insurance](../../../../industry-patterns/insurance.md) |
| Policy | changes through | [Policy Transaction](policy-transaction.md) | 1:M | [insurance](../../../../industry-patterns/insurance.md) |
| [Billing Account](../../finance/invoice/billing-account.md) | bills | Policy | 1:M | [insurance](../../../../industry-patterns/insurance.md) |
| Policy | responds to | [Claim](../coverage/insurance-claim.md) | 1:M | [insurance](../../../../industry-patterns/insurance.md) |

## Lifecycle

The Policy's status is the status of its current Policy Period; the history of every term stays on the [Policy Period](policy-period.md).

- **Bound**: the Insurer, or a producer with binding authority, accepts a [Quote Option](../underwriting-case/quote-option.md). Coverage attaches from the effective date even before documents are issued; a binder stands in for the policy for a limited time (commonly 30 to 90 days).
- **Bound → Issued**: declarations, forms and endorsements are produced and delivered. Binding conditions (signed application, inspection, down payment) must be met by their due date, or the Insurer starts cancellation.
- **Issued → Pending Cancellation**: a notice of cancellation is sent, for nonpayment or an underwriting reason. Coverage continues until the cancellation effective date.
- **Pending Cancellation → Issued**: the past-due premium is received, or the notice is rescinded, before the cancellation effective date.
- **Pending Cancellation → Cancelled**: the cancellation effective date passes. Terminal for the term unless reinstated.
- **Cancelled → Issued (reinstated)**: without lapse, coverage is restored back to the cancellation date; with lapse, coverage restarts on a later date and losses in the gap are not covered.
- **Issued → Renewed**: a renewal Policy Period is bound to start on the expiration date.
- **Issued → Non-Renewed → Expired**: the Insurer sends a non-renewal notice, or the policyholder declines the renewal offer; the term runs to its expiration date. Terminal.
- **Issued → Rewritten**: the Policy is replaced by a new Policy (new product, new writing company) and cancelled flat or from the rewrite date. Terminal for this Policy.

## Operations

- bind
- issue
- endorse
- cancel
- reinstate
- renew
- non-renew
- rewrite
- verify-in-force

## Integrity rules

1. Binding requires a Writing Company, a Product Version effective in the governing jurisdiction on the term effective date, a Policyholder, a [Policy Period](policy-period.md), at least one [Coverage](../coverage/coverage.md), and a Producer of Record who holds a license ([Qualification](../../workforce/worker/qualification.md)) for the line in that jurisdiction and an appointment with the Writing Company on the effective date. Without any of these, binding is refused.
2. Every [Policy Form](../insurance-product/policy-form.md) and [Rating Plan](../insurance-product/rating-plan.md) version used must be approved (or filed, where the jurisdiction allows file-and-use) for the jurisdiction, with a new-business or renewal effective date on or before the term effective date.
3. Whether a Policy is in force for a loss is decided on effective dates, not processed dates: verify-in-force uses the Policy version produced by every [Policy Transaction](policy-transaction.md) effective on or before the date in question, including transactions processed after it.
4. A cancellation states its effective date within the term and its basis: **flat** (effective at inception, all premium returned), **pro rata** (unearned premium returned day for day) or **short rate** (policyholder-requested; the return is reduced by the short-rate table or penalty the policy provides). Insurer-initiated cancellations are pro rata. A minimum earned premium, where the policy has one, is never returned.
5. An Insurer-initiated cancellation requires written notice to the named insured and to every Additional Interest at least the jurisdiction's number of days before the cancellation effective date (commonly 10 days for nonpayment, 30 days or more otherwise). Once the policy has been in force beyond the jurisdiction's new-business period (commonly 60 days), only the reasons the jurisdiction permits may be used. A notice that is late or gives a disallowed reason is refused.
6. A non-renewal requires written notice at least the jurisdiction's number of days before expiration (commonly 30 to 60). A late notice is refused; the jurisdiction's rule then decides whether the term renews or coverage extends.
7. Reinstatement without lapse is allowed only within the reinstatement window the business sets (commonly 30 days after a nonpayment cancellation) and when the past-due premium is paid. After the window, only reinstatement with lapse is offered, and a signed statement of no known losses is required.
8. A claims-made Policy carries a Retroactive Date no later than the first term's effective date. A renewal keeps the Retroactive Date unless the policyholder agrees in writing to advance it.
