# Financial Services Model Pattern

## Intent

Model banks, credit unions, payment institutions, lenders, investment firms, and financial intermediaries that offer financial products; onboard and identify customers; establish agreements and accounts; accept instructions; authorize, post, clear, and settle transactions; manage balances, fees, interest, limits, risk, disputes, and regulatory obligations.

This pattern specializes the Cross-Industry Party, Role, Product, Offering, Agreement, Account, Classification, Event, Status, Charge, Payment, Document, Work Effort, and Outcome concepts.

## Business overview

**Customer Need → Product/Offering → Application → Due Diligence → Agreement → Account → Instruction → Authorization → Transaction/Posting → Clearing/Settlement → Statement/Reconciliation**

A Financial Institution defines Financial Products and Offerings. A prospective Customer submits an Application and identity, ownership, tax, and risk information. Customer due diligence and product eligibility checks support an approval decision. An accepted application establishes a Financial Agreement and one or more Accounts with authorized Account Parties. Customers or connected systems submit Instructions for deposits, withdrawals, transfers, payments, trades, or credit usage. The institution authenticates the initiating Party, checks authority, limits, funds, sanctions, fraud, and product rules, then records Transactions and balanced Journal Entries. Inter-institution activity may pass through clearing and settlement. Statements, reconciliations, disputes, holds, fees, interest, monitoring, and regulatory reporting complete the operational lifecycle.

## Pattern variants

### Simple

Use for a focused account or payment prototype.

Core concepts: Customer Profile; Financial Product; Product Application; Financial Agreement; Account; Account Party; Financial Instruction; Financial Transaction; Journal Entry; Ledger Entry; Ledger Account; Balance; Hold.

### Standard

Use as the default for an operational financial-services application.

Adds: Financial Institution; Institution Unit; Business Day Calendar; Product Version; Financial Offering; Identity Evidence; Due Diligence Case; Beneficial Ownership; Screening Result; Mandate; Account Relationship; Limit; Authorization; Transaction Relationship; Posting Batch; Accounting Period; Fee; Interest Accrual; Statement; Payment Order; Payment Party; Clearing Item; Settlement; Reconciliation; Reconciliation Exception; Service Request; Dispute; Transaction Dispute; Adjustment.

### Enterprise

Use for multiple legal entities, jurisdictions, currencies, channels, regulated books, correspondent relationships, lending, investments, or enterprise risk.

Adds: Pricing Plan; Credit Facility; Loan; Repayment Schedule; Scheduled Payment; Loan Payment Application; Payoff Quote; Collateral; Financial Instrument; Order; Trade; Position; Monitoring Alert; Financial Crime Case; Suspicious Activity Report. Each booking legal entity is its own Financial Institution, and a correspondent is a Financial Institution held in an Account Relationship. Applications at this level usually add a Portfolio, Regulatory Classification, Regulatory Report, Liquidity Position, and Capital Measure ([concepts applications typically add](#concepts-applications-typically-add)).

## Financial-services roles

See [canonical financial-services roles](behavior/financial-services.md#financial-services-roles).

## Institution, product, and offering concepts

### Financial Institution

Canonical concept: [Financial Institution](../model/subjects/accounts/financial-institution/financial-institution.md).

Every legal entity that books business is a separate Financial Institution with its own licenses, ledgers, and regulators; a bank group with a domestic bank and a foreign branch subsidiary has at least two.

### Institution Unit

Canonical concept: [Organization Unit](../model/subjects/party/party/organization-unit.md) (as Institution Unit).

Branches, business units, and booking centers that own Accounts and service customers; the unit an Account belongs to decides its Ledger Account dimensions and, often, its jurisdiction.

### Business Day Calendar

Canonical concept: [Business Day Calendar](../model/subjects/accounts/financial-institution/business-day-calendar.md).

Every booking date, value date, due date, and cut-off is a business date of a calendar; payment and interest disputes often come down to which calendar and which date-adjustment convention applied.

### Financial Product

Canonical concept: [Financial Product](../model/subjects/product/product/financial-product.md).

The product (a current account, a savings account, a credit card, a mortgage) defines what the institution sells; regulation, accounting, and capital treatment attach at this level.

### Product Version

Canonical concept: [Product Version](../model/subjects/product/product/product-version.md).

A version fixes the rates, fees, limits, posting rules, and disclosures an Agreement was opened under; existing customers stay on their version until a change of terms moves them.

### Financial Offering

Canonical concept: [Offering](../model/subjects/product/offering/offering.md) (as Financial Offering).

One Product Version offered through different channels or segments (a branch offer, an online-only offer, a student offer) with its own eligibility and promotional terms.

### Pricing Plan

Canonical concept: [Price List](../model/subjects/product/offering/price-list.md) (as Pricing Plan).

Rates, fee schedules, tiers, waivers, and rounding rules; fees and interest are recalculated and evidenced against the plan version in force on the event date.

## Customer onboarding and due diligence

### Customer Profile

Canonical concept: [Customer Account](../model/subjects/party/customer-account/customer-account.md) (as Customer Profile).

The institution's view of a Party as a customer: segment, risk rating, review due date, and servicing unit. One Party may be a customer of several legal entities of a group, each with its own profile.

### Product Application

Canonical concept: [Application](../model/subjects/request/request/application.md) (as Product Application).

The request to open an Account or a credit product; it triggers due diligence and, for credit, underwriting, and if approved establishes the Financial Agreement.

### Identity Evidence

Canonical concept: [Evidence](../model/subjects/document/evidence/evidence.md) (as Identity Evidence).

Identity documents, electronic verification results, and registry extracts relied on to verify customers, owners, and signers; each records its issuer, expiry, and how it was verified.

### Due Diligence Case

Canonical concept: [Due Diligence Case](../model/subjects/accounts/due-diligence-case/due-diligence-case.md).

Decides whether to take on or keep a customer and sets the customer's risk rating, which in turn sets the due diligence level and the date of the next review.

### Beneficial Ownership

Canonical concept: [Beneficial Ownership](../model/subjects/accounts/due-diligence-case/beneficial-ownership.md).

For a company, trust, or other arrangement: the natural persons who own 25% or more, or control it, each identified, verified, and screened like the customer itself.

### Screening Result

Canonical concept: [Screening Result](../model/subjects/accounts/due-diligence-case/screening-result.md).

The outcome of sanctions, politically exposed person, and adverse-media screening of customers, owners, and payments; a potential match holds onboarding or the payment until it is dispositioned.

## Financial crime monitoring and reporting

### Monitoring Alert

Canonical concept: [Monitoring Alert](../model/subjects/accounts/due-diligence-case/monitoring-alert.md).

Produced by transaction-monitoring scenarios run over account activity; most are closed as explained, and the rest are escalated into cases.

### Financial Crime Case

Canonical concept: [Financial Crime Case](../model/subjects/accounts/due-diligence-case/financial-crime-case.md).

The investigation that decides, by a regulatory deadline, whether to report suspicious activity and whether to keep, restrict, or exit the relationship; fraud investigations use the same concept.

### Suspicious Activity Report

Canonical concept: [Suspicious Activity Report](../model/subjects/accounts/due-diligence-case/suspicious-activity-report.md).

The confidential filing to the financial intelligence unit; its deadline runs from initial detection, and its existence may never be disclosed to the customer.

## Agreement and account concepts

### Financial Agreement

Canonical concept: [Financial Agreement](../model/subjects/accounts/financial-agreement/financial-agreement.md).

The master customer agreement and the product agreements under it; changes of terms the customer did not request take effect only after the notice the agreement and regulation require.

### Account

Canonical concept: [Account](../model/subjects/accounts/financial-agreement/account.md).

The serviced deposit, card, or loan account. Its status (active, dormant, closed) and its restrictions (debit block, freeze, legal hold) are tracked separately, and dormancy leads to escheatment.

### Account Party

Canonical concept: [Party Role](../model/subjects/party/party/party-role.md) (as Account Party).

Owners, joint owners, signers, trustees, and beneficiaries of an Account; ownership type and signing rule decide who may instruct and who receives the funds on death.

### Account Relationship

Canonical concept: [Account Relationship](../model/subjects/accounts/financial-agreement/account-relationship.md).

Sweeps, overdraft protection, interest offset, and parent/subaccount hierarchies; a correspondent (nostro or vostro) account is also an Account Relationship with another institution.

### Mandate

Canonical concept: [Mandate](../model/subjects/accounts/financial-agreement/mandate.md).

Signing authorities on business accounts (for example two signatures above 10,000), powers of attorney, and direct-debit mandates a creditor collects under.

### Limit

Canonical concept: [Limit](../model/subjects/accounts/financial-agreement/limit.md).

Overdraft and credit lines, daily withdrawal and transfer limits, and exposure limits per customer or counterparty, checked when each Instruction is authorized.

### Hold

Canonical concept: [Hold](../model/subjects/accounts/financial-agreement/hold.md).

Card authorization holds, deposit holds under the funds-availability schedule, legal holds for garnishments, and pledges; each reduces the available balance without moving money.

### Balance

Canonical concept: [Balance](../model/subjects/accounts/financial-agreement/balance.md).

Ledger, value-dated, collected, and available balances, each derived by a stated formula; the available balance is what debits are authorized against, and the value-dated balance is what interest accrues on.

## Instruction, transaction, and ledger concepts

### Financial Instruction

Canonical concept: [Financial Instruction](../model/subjects/accounts/financial-instruction/financial-instruction.md).

What the customer or a connected party asks for (a transfer, a withdrawal, a standing order); duplicate detection, cut-off times, and dual approval apply here, before any money moves.

### Authorization

Canonical concept: [Transaction Authorization](../model/subjects/finance/payment/transaction-authorization.md) (as Authorization).

The approve-or-decline decision for one Instruction or card transaction, made against status, authority, limits, available balance, fraud, and sanctions; a card approval places a Hold.

### Financial Transaction

Canonical concept: [Financial Transaction](../model/subjects/accounts/financial-instruction/financial-transaction.md).

The booked movement on an Account, with its booking date and value date; it is never edited, only reversed, and its booking status is independent of clearing and settlement status.

### Transaction Relationship

Canonical concept: [Transaction Relationship](../model/subjects/accounts/financial-instruction/transaction-relationship.md).

Links reversals, returns, refunds, and fee and interest transactions to what caused them, so that the total reversed never exceeds the original.

### Journal Entry

Canonical concept: [Journal Entry](../model/subjects/accounting/journal-entry/journal-entry.md).

The balanced accounting effect of a transaction, produced by the product's posting rules; it balances in each currency, and a posted entry is corrected only by a reversing entry.

### Ledger Entry

Canonical concept: [Journal Entry Line](../model/subjects/accounting/journal-entry/journal-entry-line.md) (as Ledger Entry).

One debit or credit of a Journal Entry to one Ledger Account, carrying the customer Account and both dates so that the subledger and the general ledger can be reconciled.

### Ledger Account

Canonical concept: [Ledger Account](../model/subjects/accounting/ledger-account/ledger-account.md).

General-ledger accounts (customer deposits, loans receivable, accrued interest, suspense, currency position); a product's customer Accounts must add up to its control Ledger Account every day.

### Accounting Period

Canonical concept: [Accounting Period](../model/subjects/accounting/journal-entry/accounting-period.md).

The month the general ledger closes; a back-valued item that arrives after close posts in the open period with its original value date, and interest on it is adjusted.

### Posting Batch

Canonical concept: [Posting Batch](../model/subjects/accounting/journal-entry/posting-batch.md).

End-of-day and channel batches posted with control totals; entries that fail go to suspense and must be cleared within days.

### Fee

Canonical concept: [Charge](../model/subjects/finance/invoice/charge.md) (as Fee).

Maintenance, transaction, overdraft, returned-item, and late fees, priced by the Pricing Plan version and posted as their own transactions; waivers and refunds keep the original on record.

### Interest Accrual

Canonical concept: [Interest Accrual](../model/subjects/accounts/financial-instruction/interest-accrual.md).

Daily interest on the value-dated balance by the product's day-count convention (Actual/360, Actual/365, 30/360), later paid, billed, or capitalized.

## Payment, clearing, and settlement

### Payment Order

Canonical concept: [Payment Order](../model/subjects/accounts/payment-order/payment-order.md).

A customer's credit transfer, wire, or bill payment; it is sanctions-screened, executed on a business day before the scheme cut-off, and can be cancelled only until it is submitted.

### Payment Party

Canonical concept: [Party Role](../model/subjects/party/party/party-role.md) (as Payment Party).

Payer, payee, ultimate debtor and creditor, and intermediary institutions, with the name and address snapshot the funds-transfer rules require to travel with the payment.

### Clearing Item

Canonical concept: [Clearing Item](../model/subjects/accounts/payment-order/clearing-item.md).

The item exchanged in a clearing cycle (a payment message, a cheque image, a card presentment, a chargeback, a return); returns and chargebacks are new items that reference the original.

### Settlement

Canonical concept: [Settlement](../model/subjects/finance/payment/settlement.md).

Gross or net interbank settlement of cleared items; a customer credited before settlement is final is credited at the institution's risk.

### Reconciliation

Canonical concept: [Reconciliation](../model/subjects/finance/payment/reconciliation.md).

Nostro accounts against correspondents' statements, scheme settlement against cleared items, and customer Accounts against general-ledger control accounts, by ordered match rules with stated tolerances.

### Reconciliation Exception

Canonical concept: [Exception](../model/subjects/case/case/exception.md) (as Reconciliation Exception).

An unmatched or out-of-tolerance item, assigned and aged until resolved; a reconciliation cannot be certified while its difference is unexplained.

## Credit and lending extensions

### Credit Facility

Canonical concept: [Credit Facility](../model/subjects/accounts/credit-facility/credit-facility.md).

A committed line or term facility; each draw is checked against the available amount, the conditions precedent, and the covenants.

### Loan

Canonical concept: [Loan](../model/subjects/accounts/credit-facility/loan.md).

The serviced loan account. Delinquency by days past due, non-accrual at 90 days, charge-off at 120 or 180 days, and recoveries are what a servicing application tracks.

### Repayment Schedule

Canonical concept: [Repayment Schedule](../model/subjects/accounts/credit-facility/repayment-schedule.md).

The amortization schedule, versioned at every rate reset, modification, and recast; installments already due never change.

### Scheduled Payment

Canonical concept: [Scheduled Payment](../model/subjects/accounts/credit-facility/scheduled-payment.md).

One installment of principal, interest, fees, and escrow; the oldest unpaid installment sets the loan's days past due.

### Loan Payment Application

Canonical concept: [Payment Allocation](../model/subjects/finance/payment/payment-allocation.md) (as Loan Payment Application).

How each loan payment is split among fees, interest, principal, and escrow by the payment waterfall; borrowers dispute these splits, so each records the waterfall version used.

### Payoff Quote

Canonical concept: [Payoff Quote](../model/subjects/accounts/credit-facility/payoff-quote.md).

The amount to repay a loan in full by a good-through date, with a per diem for later receipt; refinancing and property sales depend on it.

### Collateral

Canonical concept: [Collateral](../model/subjects/accounts/credit-facility/collateral.md).

Property, vehicles, securities, deposits, and receivables pledged to facilities and loans; loan-to-value and lien perfection are checked before disbursement and on revaluation.

## Investment and custody extensions

### Financial Instrument

Canonical concept: [Financial Instrument](../model/subjects/accounts/financial-instrument/financial-instrument.md).

The securities and funds an investment or custody account can hold, identified by their standard identifiers and the market they trade on.

### Order

Canonical concept: [Trade Order](../model/subjects/accounts/financial-instrument/trade-order.md) (as Order).

A customer's buy or sell instruction with its limit price and time in force; suitability and funds are checked before it is placed.

### Trade

Canonical concept: [Trade](../model/subjects/accounts/financial-instrument/trade.md).

The executed exchange, with trade date and settlement date (commonly trade date plus one business day for equities in the US and several other markets).

### Position

Canonical concept: [Investment Position](../model/subjects/accounts/financial-instrument/investment-position.md) (as Position).

Holdings per account and instrument, with cost basis for tax reporting and market value for statements.

## Statements, servicing, and disputes

### Statement

Canonical concept: [Statement](../model/subjects/accounts/financial-agreement/statement.md).

The periodic statement, cut off on its cycle day; it starts the customer's period for reporting errors, so its delivery date matters.

### Service Request

Canonical concept: [Service Request](../model/subjects/request/request/service-request.md).

Address changes, card replacements, stop payments, limit changes, and document requests; each changes the Account only through the operation that governs it.

### Dispute

Canonical concept: [Dispute](../model/subjects/case/case/dispute.md).

Complaints about fees, service, or decisions that are not claims about a specific transaction; they follow the institution's complaint-handling rules.

### Transaction Dispute

Canonical concept: [Transaction Dispute](../model/subjects/accounts/financial-instruction/transaction-dispute.md).

A claim that a card charge, electronic transfer, or direct debit was unauthorized or wrong; it runs on the regulatory clock (provisional credit, investigation deadlines, liability caps) and, for cards, on the scheme's chargeback clock.

### Adjustment

Canonical concept: [Adjustment](../model/subjects/finance/invoice/adjustment.md).

Fee refunds, interest corrections, goodwill credits, and dispute provisional credits, each approved and linked to the transaction it corrects.

## Relationship model

See [canonical relationship model](behavior/financial-services.md#relationship-model).

## Lifecycle models

See [canonical lifecycle models](behavior/financial-services.md#lifecycle-models).

## Business events

See [canonical business events](behavior/financial-services.md#business-events).

## Baseline business and integrity rules

See [canonical baseline business and integrity rules](behavior/financial-services.md#baseline-business-and-integrity-rules).

## AI modeling questions

1. Which financial-services sectors are in scope: deposits, payments, cards, lending, investments, custody, foreign exchange, insurance-linked services, or another sector? **Default:** deposits and payments — they underlie every other sector; add lending or investments only when the Goal names them.
2. Is the organization a bank, credit union, payment institution, lender, broker-dealer, asset manager, custodian, fintech, or service provider? **Default:** a licensed bank or credit union holding customer deposits — choose otherwise when the business does not hold funds itself (a payment institution or a fintech on a partner bank keeps far less of the ledger).
3. Which legal entities, booking units, jurisdictions, currencies, languages, and regulatory regimes apply? **Default:** one legal entity, one jurisdiction, one functional currency — model each additional booking entity as its own Financial Institution with its own ledger.
4. Which Party roles, legal ownership types, beneficial ownership thresholds, and authority models are required? **Default:** owner, joint owner, authorized signer, and beneficiary; beneficial owners at 25% ownership plus one controlling person — lower the threshold for high-risk customers if policy requires.
5. What customer due-diligence, identity, tax, sanctions, and periodic-review evidence must be retained? **Default:** identity evidence, beneficial ownership, screening results, risk rating, and the decision with its approver, kept five years after the relationship ends — longer where the jurisdiction requires.
6. How is the customer risk rating calculated, and how often is each rating reviewed? **Default:** a documented factor score (customer type, geography, products, channels, politically exposed person status) giving Low, Medium, or High; review High every 12 months, Medium every 24–36, Low every 36–60, and on any trigger event.
7. Are Product, Product Version, Offering, Pricing Plan, Agreement, and Account independently governed? **Default:** yes — an Agreement records the Product Version and Pricing Plan version it was opened under, and product changes reach existing customers only through a change of terms.
8. Which Account types, balance types, Account relationships, limits, holds, mandates, and restrictions are required? **Default:** current and savings accounts; ledger, available, and value-dated balances; overdraft limit; authorization, deposit, and legal holds; debit block and freeze as restrictions separate from status.
9. Which channels and actors may submit Instructions, and what authentication, approval, and signing rules apply? **Default:** customers through branch and digital channels with strong authentication; business accounts with dual approval above a threshold set by the account's signing rule.
10. What are the cut-off times, business-day calendars, and date-adjustment conventions? **Default:** the institution's calendar plus each payment system's calendar, a cut-off per payment type, and the Following convention for payments (Modified Following for interest periods) — confirm per scheme.
11. Which transaction types are supported, and how are authorization, booking, posting, clearing, settlement, reversal, and return separated? **Default:** each has its own status on its own concept (Authorization, Financial Transaction, Clearing Item, Settlement); corrections are always new linked transactions.
12. Is double-entry accounting required at the operational, subledger, or general-ledger level? **Default:** yes, at the subledger: every booked transaction produces a Journal Entry balanced per currency, and customer Accounts reconcile daily to their control Ledger Accounts.
13. Which payment schemes, clearing networks, correspondent institutions, message standards, and settlement arrangements are used? **Default:** the domestic instant or same-day scheme, the automated clearing scheme, and wires, with ISO 20022 messages — add card schemes when cards are in scope.
14. How are fees, interest, exchange rates, commissions, taxes, and rounding calculated and evidenced? **Default:** by the Pricing Plan version in force on the event date; interest accrued daily at six-decimal precision and rounded half-up when posted; every amount records its rate and basis.
15. Which day-count convention, rate type, and capitalization rule does each product use? **Default:** Actual/365 for consumer deposits and loans, Actual/360 for commercial loans; fixed rates unless the product names an index and margin; deposit interest credited or capitalized monthly.
16. How are loan payments applied, and what are the delinquency, late-fee, non-accrual, and charge-off rules? **Default:** fees, then interest, then principal, oldest installment first; a 15-day grace for late fees; non-accrual at 90 days past due; charge-off at 120 days (closed-end) or 180 days (open-end) — follow the regulator's rules where they differ.
17. Which lending concepts are needed: facilities, loans, schedules, collateral, delinquency, impairment, or collections? **Default:** loans with schedules, delinquency, and payoff quotes; facilities and collateral only for secured or commercial lending; impairment and collections are added by the application.
18. Which investment concepts are needed: instruments, orders, trades, positions, portfolios, custody, and corporate actions? **Default:** none unless investments are in scope; then instruments, orders, trades, and positions, with portfolios and corporate actions added by the application.
19. Which dispute and error-resolution rules apply, and which card schemes' chargeback rules? **Default:** the consumer regulation of the jurisdiction (for example US Regulation E and Regulation Z) for consumer accounts, with provisional credit within 10 business days; the institution's complaint policy for everything else.
20. How are statements, notices, service requests, complaints, disputes, and adjustments handled? **Default:** monthly statements cut off on a fixed cycle day; service requests change Accounts only through governed operations; every adjustment is approved and linked to what it corrects.
21. When does an Account become dormant, and which unclaimed-property rules apply? **Default:** inactive after 12 months and dormant after 24 months without customer-initiated activity; escheat after the owner's jurisdiction's period (commonly 3–5 years), with a notice to the owner before reporting.
22. Which fraud, transaction-monitoring, sanctions, liquidity, credit, market, and operational-risk controls are required? **Default:** sanctions screening of customers and payments, transaction monitoring with alerts and cases, and fraud scoring at authorization; enterprise risk measures are derived views added by the application.
23. Which reconciliations, regulatory reports, audit evidence, retention periods, and data-lineage requirements apply? **Default:** daily subledger-to-general-ledger and nostro reconciliations, matched by ordered rules with stated tolerances; suspicious activity reports; five-year retention; every reported figure traceable to transactions.
24. Which decisions may be automated, and which require human review or authority limits? **Default:** authorizations, fee assessment, and alert generation automated; onboarding of high-risk customers, true sanctions matches, suspicious activity reporting, limit increases beyond authority, and charge-offs need a person with the authority.

## MDE modeling guidance

- Reuse Cross-Industry Party and Party Role; do not create separate identities for Customer, Applicant, Owner, Signer, Beneficiary, Payer, Payee, Borrower, and Advisor.
- Keep Financial Product, Product Version, Offering, Application, Agreement, and Account distinct.
- Keep Account, Ledger Account, Balance, Financial Transaction, Journal Entry, and Ledger Entry distinct.
- Keep Instruction, Authorization, Transaction, Clearing Item, and Settlement as separate concepts with separate statuses.
- Treat all contractual, authority, pricing, and ownership relationships as versioned and effective-dated.
- Put eligibility, authority, limit, balance, posting, pricing, and risk rules on the entity operations they govern.
- Use cases orchestrate actor goals and branching but invoke authoritative entity operations for business decisions.
- Model external messages, evidence, prices, rates, and screening results as sourced assertions with provenance.
- Add sector specializations only when attributes, behavior, relationships, accounting, or regulation materially differ.
- Treat statements, regulatory reports, risk measures, and analytics as derived views with lineage to operational records.

## Anti-patterns

### Customer Equals Person

Customers may be people, organizations, households, trusts, or other legal arrangements. Party identity and Customer role must remain separate.

### Product Equals Account

A Product defines reusable terms and behavior; an Account is one serviced instance governed by a particular Agreement and Product Version.

### Account Equals Ledger

The customer Account and the accounting Ledger Account serve different purposes and may map many-to-many through posting rules.

### Transaction as a Mutable Balance Change

A Transaction is durable evidence of a business occurrence. Corrections require reversals, returns, or adjustments rather than overwriting history.

### One Status for the Entire Payment

Instruction, authorization, transaction, clearing, settlement, reconciliation, and dispute each require independent states.

### Available Balance Equals Ledger Balance

Availability may include holds, pending items, value dates, limits, uncollected funds, and credit. Balance type and calculation basis must be explicit.

### Payment Equals Settlement

A Payment expresses a transfer obligation and process; Settlement discharges obligations between participants and may occur later or in aggregate.

### Booking Date Equals Value Date

A back-valued item changes interest and availability for days already past; storing one date loses the correction.

### Delinquency as a Flag

Delinquency is derived from the oldest unpaid installment's due date and ages daily; a stored yes/no flag cannot drive late fees, non-accrual, or charge-off timing.

### User Equals Account Signer

Authenticated identity is not customer identity, Account role, Mandate, transaction authority, employment role, or approval limit.

### Compliance Alert Equals Violation

A screening or monitoring alert is a signal requiring review. It is not itself a confirmed match, offense, or reportable conclusion.

### Business Rules Hidden in Channel Code

Channel-specific code must not become the untraceable authority for eligibility, limits, pricing, posting, or compliance decisions.

## Physical mapping examples

| Logical name | Example physical name |
|---|---|
| Product Version | `product_version` |
| Customer Profile | `customer_profile` |
| Due Diligence Case | `due_diligence_case` |
| Beneficial Ownership | `beneficial_ownership` |
| Financial Agreement | `financial_agreement` |
| Account Party | `account_party` |
| Financial Instruction | `financial_instruction` |
| Financial Transaction | `financial_transaction` |
| Transaction Relationship | `transaction_relationship` |
| Ledger Account | `ledger_account` |
| Ledger Entry | `ledger_entry` |
| Payment Order | `payment_order` |
| Reconciliation Exception | `reconciliation_exception` |

Logical names remain authoritative. Technology-stack, jurisdiction, accounting, and sector rules generate physical names only after the logical model is accepted.

## Candidate capabilities and use cases

Behavior belongs in the canonical subject and references existing entities. Application-specific UI, architecture, and executable tests belong in the consuming application.

The first vertical slice, from onboarding to reconciled money, is in the [Financial Accounts use cases](../model/subjects/accounts/use-cases/README.md):

- [Open Account](../model/subjects/accounts/use-cases/open-account.md), with due diligence and screening
- [Place or Release Hold](../model/subjects/accounts/use-cases/place-or-release-hold.md)
- [Post Transaction](../model/subjects/accounts/use-cases/post-transaction.md), with booking and value dates
- [Accrue and Capitalize Interest](../model/subjects/accounts/use-cases/accrue-and-capitalize-interest.md)
- [Apply Loan Payment](../model/subjects/accounts/use-cases/apply-loan-payment.md), through the payment waterfall
- [Resolve Transaction Dispute](../model/subjects/accounts/use-cases/resolve-transaction-dispute.md), with provisional credit and chargeback
- [Investigate Monitoring Alert](../model/subjects/accounts/use-cases/investigate-monitoring-alert.md), to a suspicious activity report
- [Reconcile Account](../model/subjects/accounts/use-cases/reconcile-account.md)

Further candidates, for Product Management, Account Administration, Payments, Statements and Servicing, Lending, Investments, Risk, and Compliance: Configure Product Version, Verify Beneficial Ownership, Manage Account Authority, Initiate Payment, Clear and Settle Payment, Return or Recall Payment, Generate Statement, Reverse or Adjust Transaction, Mark Account Dormant and Escheat, Establish Credit Facility, Disburse Loan, Issue Payoff Quote, Charge Off Loan, Execute Trade, and Complete Periodic Review.

## Canonical model bindings

This pattern selects and connects concepts in the [coherent model](../model/README.md). The sections below are views of those definitions. Follow the canonical business definitions for relationships, roles, lifecycles, events, and rules; use the variant guidance here to select the relevant detail.

| Source term | Canonical concept | ABE |
|---|---|---|
| Financial Institution | [Financial Institution](../model/subjects/accounts/financial-institution/financial-institution.md) | [Financial Institution](../model/subjects/accounts/financial-institution/README.md) |
| Institution Unit | [Institution Unit](../model/subjects/party/party/organization-unit.md) | [Party](../model/subjects/party/party/README.md) |
| Business Day Calendar | [Business Day Calendar](../model/subjects/accounts/financial-institution/business-day-calendar.md) | [Financial Institution](../model/subjects/accounts/financial-institution/README.md) |
| Financial Product | [Financial Product](../model/subjects/product/product/financial-product.md) | [Product](../model/subjects/product/product/README.md) |
| Product Version | [Product Version](../model/subjects/product/product/product-version.md) | [Product](../model/subjects/product/product/README.md) |
| Financial Offering | [Financial Offering](../model/subjects/product/offering/offering.md) | [Offering](../model/subjects/product/offering/README.md) |
| Pricing Plan | [Pricing Plan](../model/subjects/product/offering/price-list.md) | [Offering](../model/subjects/product/offering/README.md) |
| Customer Profile | [Customer Profile](../model/subjects/party/customer-account/customer-account.md) | [Customer Account](../model/subjects/party/customer-account/README.md) |
| Product Application | [Product Application](../model/subjects/request/request/application.md) | [Request](../model/subjects/request/request/README.md) |
| Identity Evidence | [Identity Evidence](../model/subjects/document/evidence/evidence.md) | [Evidence](../model/subjects/document/evidence/README.md) |
| Due Diligence Case | [Due Diligence Case](../model/subjects/accounts/due-diligence-case/due-diligence-case.md) | [Due Diligence Case](../model/subjects/accounts/due-diligence-case/README.md) |
| Beneficial Ownership | [Beneficial Ownership](../model/subjects/accounts/due-diligence-case/beneficial-ownership.md) | [Due Diligence Case](../model/subjects/accounts/due-diligence-case/README.md) |
| Screening Result | [Screening Result](../model/subjects/accounts/due-diligence-case/screening-result.md) | [Due Diligence Case](../model/subjects/accounts/due-diligence-case/README.md) |
| Monitoring Alert | [Monitoring Alert](../model/subjects/accounts/due-diligence-case/monitoring-alert.md) | [Due Diligence Case](../model/subjects/accounts/due-diligence-case/README.md) |
| Financial Crime Case | [Financial Crime Case](../model/subjects/accounts/due-diligence-case/financial-crime-case.md) | [Due Diligence Case](../model/subjects/accounts/due-diligence-case/README.md) |
| Suspicious Activity Report | [Suspicious Activity Report](../model/subjects/accounts/due-diligence-case/suspicious-activity-report.md) | [Due Diligence Case](../model/subjects/accounts/due-diligence-case/README.md) |
| Financial Agreement | [Financial Agreement](../model/subjects/accounts/financial-agreement/financial-agreement.md) | [Financial Agreement](../model/subjects/accounts/financial-agreement/README.md) |
| Account | [Account](../model/subjects/accounts/financial-agreement/account.md) | [Financial Agreement](../model/subjects/accounts/financial-agreement/README.md) |
| Account Party | [Account Party](../model/subjects/party/party/party-role.md) | [Party](../model/subjects/party/party/README.md) |
| Account Relationship | [Account Relationship](../model/subjects/accounts/financial-agreement/account-relationship.md) | [Financial Agreement](../model/subjects/accounts/financial-agreement/README.md) |
| Mandate | [Mandate](../model/subjects/accounts/financial-agreement/mandate.md) | [Financial Agreement](../model/subjects/accounts/financial-agreement/README.md) |
| Limit | [Limit](../model/subjects/accounts/financial-agreement/limit.md) | [Financial Agreement](../model/subjects/accounts/financial-agreement/README.md) |
| Hold | [Hold](../model/subjects/accounts/financial-agreement/hold.md) | [Financial Agreement](../model/subjects/accounts/financial-agreement/README.md) |
| Balance | [Balance](../model/subjects/accounts/financial-agreement/balance.md) | [Financial Agreement](../model/subjects/accounts/financial-agreement/README.md) |
| Financial Instruction | [Financial Instruction](../model/subjects/accounts/financial-instruction/financial-instruction.md) | [Financial Instruction](../model/subjects/accounts/financial-instruction/README.md) |
| Authorization | [Authorization](../model/subjects/finance/payment/transaction-authorization.md) | [Payment](../model/subjects/finance/payment/README.md) |
| Financial Transaction | [Financial Transaction](../model/subjects/accounts/financial-instruction/financial-transaction.md) | [Financial Instruction](../model/subjects/accounts/financial-instruction/README.md) |
| Transaction Relationship | [Transaction Relationship](../model/subjects/accounts/financial-instruction/transaction-relationship.md) | [Financial Instruction](../model/subjects/accounts/financial-instruction/README.md) |
| Journal Entry | [Journal Entry](../model/subjects/accounting/journal-entry/journal-entry.md) | [Journal Entry](../model/subjects/accounting/journal-entry/README.md) |
| Ledger Entry | [Ledger Entry](../model/subjects/accounting/journal-entry/journal-entry-line.md) | [Journal Entry](../model/subjects/accounting/journal-entry/README.md) |
| Ledger Account | [Ledger Account](../model/subjects/accounting/ledger-account/ledger-account.md) | [Ledger Account](../model/subjects/accounting/ledger-account/README.md) |
| Accounting Period | [Accounting Period](../model/subjects/accounting/journal-entry/accounting-period.md) | [Journal Entry](../model/subjects/accounting/journal-entry/README.md) |
| Posting Batch | [Posting Batch](../model/subjects/accounting/journal-entry/posting-batch.md) | [Journal Entry](../model/subjects/accounting/journal-entry/README.md) |
| Fee | [Fee](../model/subjects/finance/invoice/charge.md) | [Invoice](../model/subjects/finance/invoice/README.md) |
| Interest Accrual | [Interest Accrual](../model/subjects/accounts/financial-instruction/interest-accrual.md) | [Financial Instruction](../model/subjects/accounts/financial-instruction/README.md) |
| Payment Order | [Payment Order](../model/subjects/accounts/payment-order/payment-order.md) | [Payment Order](../model/subjects/accounts/payment-order/README.md) |
| Payment Party | [Payment Party](../model/subjects/party/party/party-role.md) | [Party](../model/subjects/party/party/README.md) |
| Clearing Item | [Clearing Item](../model/subjects/accounts/payment-order/clearing-item.md) | [Payment Order](../model/subjects/accounts/payment-order/README.md) |
| Settlement | [Settlement](../model/subjects/finance/payment/settlement.md) | [Payment](../model/subjects/finance/payment/README.md) |
| Reconciliation | [Reconciliation](../model/subjects/finance/payment/reconciliation.md) | [Payment](../model/subjects/finance/payment/README.md) |
| Reconciliation Exception | [Reconciliation Exception](../model/subjects/case/case/exception.md) | [Case](../model/subjects/case/case/README.md) |
| Credit Facility | [Credit Facility](../model/subjects/accounts/credit-facility/credit-facility.md) | [Credit Facility](../model/subjects/accounts/credit-facility/README.md) |
| Loan | [Loan](../model/subjects/accounts/credit-facility/loan.md) | [Credit Facility](../model/subjects/accounts/credit-facility/README.md) |
| Repayment Schedule | [Repayment Schedule](../model/subjects/accounts/credit-facility/repayment-schedule.md) | [Credit Facility](../model/subjects/accounts/credit-facility/README.md) |
| Scheduled Payment | [Scheduled Payment](../model/subjects/accounts/credit-facility/scheduled-payment.md) | [Credit Facility](../model/subjects/accounts/credit-facility/README.md) |
| Loan Payment Application | [Loan Payment Application](../model/subjects/finance/payment/payment-allocation.md) | [Payment](../model/subjects/finance/payment/README.md) |
| Payoff Quote | [Payoff Quote](../model/subjects/accounts/credit-facility/payoff-quote.md) | [Credit Facility](../model/subjects/accounts/credit-facility/README.md) |
| Collateral | [Collateral](../model/subjects/accounts/credit-facility/collateral.md) | [Credit Facility](../model/subjects/accounts/credit-facility/README.md) |
| Financial Instrument | [Financial Instrument](../model/subjects/accounts/financial-instrument/financial-instrument.md) | [Financial Instrument](../model/subjects/accounts/financial-instrument/README.md) |
| Order | [Order](../model/subjects/accounts/financial-instrument/trade-order.md) | [Financial Instrument](../model/subjects/accounts/financial-instrument/README.md) |
| Trade | [Trade](../model/subjects/accounts/financial-instrument/trade.md) | [Financial Instrument](../model/subjects/accounts/financial-instrument/README.md) |
| Position | [Position](../model/subjects/accounts/financial-instrument/investment-position.md) | [Financial Instrument](../model/subjects/accounts/financial-instrument/README.md) |
| Statement | [Statement](../model/subjects/accounts/financial-agreement/statement.md) | [Financial Agreement](../model/subjects/accounts/financial-agreement/README.md) |
| Service Request | [Service Request](../model/subjects/request/request/service-request.md) | [Request](../model/subjects/request/request/README.md) |
| Dispute | [Dispute](../model/subjects/case/case/dispute.md) | [Case](../model/subjects/case/case/README.md) |
| Transaction Dispute | [Transaction Dispute](../model/subjects/accounts/financial-instruction/transaction-dispute.md) | [Financial Instruction](../model/subjects/accounts/financial-instruction/README.md) |
| Adjustment | [Adjustment](../model/subjects/finance/invoice/adjustment.md) | [Invoice](../model/subjects/finance/invoice/README.md) |

## Concepts applications typically add

Not in the canonical model: specific to this kind of business, or nothing an application could not define itself. An application adds them in its own Specs, usually specializing the canonical concept named.

- **Issued Card**: a debit or credit card (or its digital token) issued on an Account, with its own status, expiry, and replacement history; specializes [Payment Method](../model/subjects/finance/payment/payment-method.md).
- **Standing Order**: a customer's recurring transfer of a fixed amount on a schedule; specializes [Financial Instruction](../model/subjects/accounts/financial-instruction/financial-instruction.md).
- **Rate Index**: the published benchmark (a prime rate, an overnight rate) and its history that variable rates reference; specializes [Measure](../model/subjects/measurement/measure/measure.md).
- **Forbearance or Modification Plan**: temporary or permanent changes to a borrower's payments, with eligibility and trial periods; specializes [Repayment Schedule](../model/subjects/accounts/credit-facility/repayment-schedule.md).
- **Collection Case**: the work of collecting a delinquent or charged-off debt (contacts, promises to pay, settlements); specializes [Case](../model/subjects/case/case/case.md).
- **Escrow Account**: funds a mortgage servicer holds for taxes and insurance, with its annual analysis; specializes [Account](../model/subjects/accounts/financial-agreement/account.md).
- **Portfolio**: a group of investment Accounts and Positions managed under one mandate or strategy; specializes [Account](../model/subjects/accounts/financial-agreement/account.md).
- **Regulatory Classification**: the regulatory or accounting category of a loan or exposure (risk-weight class, impairment stage); specializes [Classification Assignment](../model/subjects/classification/classification/classification-assignment.md).
- **Regulatory Report**: a periodic prudential or statistical filing (capital, liquidity, large exposures), derived from the ledger with lineage; specializes [Communication](../model/subjects/document/evidence/communication.md).
- **Liquidity Position** and **Capital Measure**: derived risk measures reported to management and regulators; specialize [Measure](../model/subjects/measurement/measure/measure.md).
