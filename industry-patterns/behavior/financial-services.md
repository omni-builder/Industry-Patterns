---
type: industry-behavior
title: "Financial Services: behavior"
description: "The roles, relationships, lifecycles, business events and baseline rules of financial services, linking to the definitions in the model."
---

# Financial Services Model Pattern: business definitions

These reusable definitions belong to the canonical model. The [industry pattern](../financial-services.md) supplies context, variants, selection guidance, and modeling questions. Applications select and specialize these requirements and define their own architecture.

Relationships retain their source expressions and original cardinalities; consult [the manifest](../../model/model.json) and [semantic review](../../model/integration-review.md) before interpreting unresolved compound endpoints. Lifecycle descriptions are business guidance, not implementation state machines. This page is an overview: each concept's lifecycle, operations, and integrity rules are on its own page, linked below.

## Financial-services roles

| Role | Meaning |
|---|---|
| Financial Institution | Regulated or authorized Party providing financial services. |
| Customer | Party receiving or applying for a financial service. |
| Applicant | Party submitting a product or account application. |
| Account Owner | Party holding legal or beneficial ownership of an Account. |
| Authorized Signer | Party permitted to issue defined Instructions on an Account. |
| Beneficial Owner | Natural person who ultimately owns or controls a Customer or assets. |
| Beneficiary | Party intended to receive money, assets, or contractual benefit. |
| Payer | Party whose funds or credit support a Payment. |
| Payee | Party designated to receive a Payment. |
| Borrower | Party obligated under a credit Agreement. |
| Guarantor | Party promising performance of another Party's obligation. |
| Advisor | Party or role providing regulated financial guidance. |
| Custodian | Party safeguarding financial assets. |
| Correspondent Institution | Institution providing services to another institution. |
| Operations Specialist | Role posting adjustments, handling exceptions, and placing and releasing holds within delegated authority. |
| Loan Servicer | Role applying payments, handling delinquency, modifications, payoffs, and charge-offs. |
| Dispute Analyst | Role investigating Transaction Disputes and managing chargebacks within the regulatory and scheme deadlines. |
| Reconciler | Role preparing reconciliations and resolving their exceptions; certification is by a different person. |
| Financial Crime Analyst | Role reviewing Monitoring Alerts and Screening Results and investigating Financial Crime Cases. |
| Compliance Officer | Role reviewing due diligence, sanctions, monitoring, or reporting decisions; the designated officer (for example the money laundering reporting officer) approves suspicious activity reports. |

Rule: Party identity is independent of role. A Party may hold several roles, and every role is scoped and effective-dated by relationship, Account, Agreement, or Transaction.

## Relationship model

| Source | Relationship | Target | Cardinality |
|---|---|---|---|
| Financial Institution | defines | Financial Product | 1:M |
| Financial Institution | maintains | Business Day Calendar | 1:M |
| Financial Product | has | Product Version | 1:M |
| Financial Offering | makes available | Product Version | M:1 |
| Party | has | Customer Profile | 1:M by institution |
| Applicant | submits | Product Application | 1:M |
| Product Application | triggers | Due Diligence Case | 1:0..1 |
| Due Diligence Case | evaluates | Customer Profile | M:1 |
| Due Diligence Case | reviews | Screening Result | 1:M |
| Due Diligence Case | verifies | Beneficial Ownership | 1:M |
| Customer | has | Beneficial Ownership | 1:M |
| Screening Result | concerns | Party | M:1 |
| Product Application | establishes | Financial Agreement | 1:0..M |
| Financial Agreement | governs | Account | 1:M |
| Account | has | Account Party | 1:M |
| Account | relates to | Account | M:M through Account Relationship |
| Party | grants | Mandate | 1:M |
| Mandate | authorizes | Party | M:M |
| Mandate | applies to | Account | M:M |
| Account | has | Balance | 1:M |
| Account | has | Limit | 1:M |
| Account | has | Hold | 1:M |
| Account | accrues | Interest Accrual | 1:M |
| Party | submits | Financial Instruction | 1:M |
| Account | receives | Financial Instruction | 1:M |
| Instruction | receives | Authorization | 1:M |
| Authorization | places | Hold | 1:0..1 |
| Instruction | produces | Financial Transaction | 1:0..M |
| Financial Transaction | produces | Journal Entry | 1:M |
| Posting Batch | contains | Journal Entry | 1:M |
| Journal Entry | contains | Ledger Entry | 1:2..M |
| Journal Entry | falls in | Accounting Period | M:1 |
| Ledger Entry | posts to | Ledger Account | M:1 |
| Financial Transaction | relates to | Financial Transaction | M:M |
| Payment Order | has | Payment Party | 1:M |
| Payment Order | produces | Financial Transaction | 1:M |
| Payment Order | is screened by | Screening Result | 1:M |
| Payment Order | exchanges through | Clearing Item | 1:M |
| Clearing Item | resolves through | Settlement | M:1 |
| Reconciliation | compares | Financial Transaction | 1:M |
| Reconciliation | compares | Statement | 1:M |
| Reconciliation | compares | Clearing Item | 1:M |
| Reconciliation | identifies | Reconciliation Exception | 1:M |
| Monitoring Alert | concerns | Party | M:1 |
| Monitoring Alert | cites | Financial Transaction | M:M |
| Financial Crime Case | consolidates | Monitoring Alert | 1:M |
| Financial Crime Case | concerns | Party | M:M |
| Financial Crime Case | may produce | Suspicious Activity Report | 1:0..M |
| Credit Facility | governs | Loan | 1:M |
| Credit Facility | is secured by | Collateral | M:M |
| Loan | is secured by | Collateral | M:M |
| Loan | has | Repayment Schedule | 1:M versions |
| Repayment Schedule | contains | Scheduled Payment | 1:M |
| Loan Payment Application | settles | Scheduled Payment | M:1 |
| Loan | has | Payoff Quote | 1:M |
| Order | executes as | Trade | 1:0..M |
| Trade | changes | Position | M:M |
| Account | produces | Statement | 1:M |
| Transaction | may be challenged by | Dispute | 1:M |
| Dispute | may produce | Adjustment | 1:M |
| Transaction Dispute | grants | Adjustment | 1:M |
| Transaction Dispute | is presented as | Clearing Item | 1:0..M |

```mermaid
erDiagram
    FINANCIAL_INSTITUTION ||--o{ FINANCIAL_PRODUCT : defines
    FINANCIAL_PRODUCT ||--o{ PRODUCT_VERSION : versions
    PARTY ||--o{ CUSTOMER_PROFILE : represented_as
    PARTY ||--o{ PRODUCT_APPLICATION : submits
    PRODUCT_APPLICATION ||--o| DUE_DILIGENCE_CASE : triggers
    PRODUCT_APPLICATION ||--o{ FINANCIAL_AGREEMENT : establishes
    FINANCIAL_AGREEMENT ||--o{ ACCOUNT : governs
    ACCOUNT ||--o{ ACCOUNT_PARTY : involves
    ACCOUNT ||--o{ HOLD : restricts
    ACCOUNT ||--o{ FINANCIAL_INSTRUCTION : receives
    FINANCIAL_INSTRUCTION ||--o{ AUTHORIZATION : evaluated_by
    AUTHORIZATION ||--o| HOLD : places
    FINANCIAL_INSTRUCTION ||--o{ FINANCIAL_TRANSACTION : produces
    FINANCIAL_TRANSACTION ||--o{ JOURNAL_ENTRY : posts
    JOURNAL_ENTRY ||--|{ LEDGER_ENTRY : contains
    LEDGER_ENTRY }o--|| LEDGER_ACCOUNT : posts_to
    POSTING_BATCH ||--o{ JOURNAL_ENTRY : contains
    PAYMENT_ORDER ||--o{ CLEARING_ITEM : clears_as
    CLEARING_ITEM }o--|| SETTLEMENT : settles_in
    ACCOUNT ||--o{ STATEMENT : reports
    FINANCIAL_TRANSACTION ||--o{ DISPUTE : challenged_by
    MONITORING_ALERT }o--o{ FINANCIAL_TRANSACTION : cites
    FINANCIAL_CRIME_CASE ||--o{ MONITORING_ALERT : consolidates
    LOAN ||--o{ REPAYMENT_SCHEDULE : versions
    REPAYMENT_SCHEDULE ||--o{ SCHEDULED_PAYMENT : contains
```

## Lifecycle models

Each concept carries its own status; a payment, for example, has an Instruction status, an Authorization decision, a Transaction booking status, a Clearing Item status, and a Settlement status, which move independently. Do not collapse them into one chain.

| Concept | States the business tracks | Detail |
|---|---|---|
| Product Application | Draft → Submitted → Due Diligence → Decision Made → Agreement Established; exceptions More Information Required, Referred, Declined, Withdrawn, Expired | [Application](../../model/subjects/request/request/application.md) |
| Due Diligence Case | Opened → Gathering Information → Screening and Assessment → Pending Approval → Approved or Declined | [Due Diligence Case](../../model/subjects/accounts/due-diligence-case/due-diligence-case.md) |
| Screening Result | Potential Match → Under Review → False Positive or True Match | [Screening Result](../../model/subjects/accounts/due-diligence-case/screening-result.md) |
| Financial Agreement | Proposed → Accepted → Effective ↔ Suspended → Matured or Terminated | [Financial Agreement](../../model/subjects/accounts/financial-agreement/financial-agreement.md) |
| Account | Pending → Active → Inactive → Dormant → Escheated, or → Closed; restrictions (debit block, freeze, legal hold) are a separate dimension, not statuses | [Account](../../model/subjects/accounts/financial-agreement/account.md) |
| Hold | Placed → Captured, Released, or Expired | [Hold](../../model/subjects/accounts/financial-agreement/hold.md) |
| Mandate | Pending → Active ↔ Suspended → Revoked or Expired | [Mandate](../../model/subjects/accounts/financial-agreement/mandate.md) |
| Financial Instruction | Received → Validated → Pending Approval → Authorized → Scheduled → Executed; Rejected, Declined, Cancelled, Expired | [Financial Instruction](../../model/subjects/accounts/financial-instruction/financial-instruction.md) |
| Authorization | Requested → Approved, Partially Approved, Declined, or Referred → Consumed, Reversed, or Expired | [Transaction Authorization](../../model/subjects/finance/payment/transaction-authorization.md) |
| Financial Transaction | Pending → Booked → Reversed; Pending → Cancelled | [Financial Transaction](../../model/subjects/accounts/financial-instruction/financial-transaction.md) |
| Journal Entry | Draft → Pending Approval → Posted → Reversed | [Journal Entry](../../model/subjects/accounting/journal-entry/journal-entry.md) |
| Payment Order | Initiated → Accepted (→ Held for Screening) → Submitted → Completed; Rejected, Cancelled, Blocked, Recalled, Returned | [Payment Order](../../model/subjects/accounts/payment-order/payment-order.md) |
| Clearing Item | Created → Submitted → Accepted → Cleared → Settled; Rejected, Returned | [Clearing Item](../../model/subjects/accounts/payment-order/clearing-item.md) |
| Settlement | Calculated → Confirmed → Settled; Failed, Disputed | [Settlement](../../model/subjects/finance/payment/settlement.md) |
| Statement | Open cycle → Cut off → Generated → Delivered; Superseded | [Statement](../../model/subjects/accounts/financial-agreement/statement.md) |
| Reconciliation | Scheduled → In Progress → Exceptions Open → Completed → Certified | [Reconciliation](../../model/subjects/finance/payment/reconciliation.md) |
| Loan | Approved → Active ↔ Delinquent → Non-accrual → Charged Off → Closed; Modified; Paid Off | [Loan](../../model/subjects/accounts/credit-facility/loan.md) |
| Scheduled Payment | Future → Due → Paid, Partially Paid, or Past Due; Waived, Charged Off | [Scheduled Payment](../../model/subjects/accounts/credit-facility/scheduled-payment.md) |
| Transaction Dispute | Received → Under Investigation → Provisionally Credited → Charged Back → Represented → Resolved for or against Customer; Withdrawn | [Transaction Dispute](../../model/subjects/accounts/financial-instruction/transaction-dispute.md) |
| Monitoring Alert | Generated → Assigned → Under Review → Closed or Escalated | [Monitoring Alert](../../model/subjects/accounts/due-diligence-case/monitoring-alert.md) |
| Financial Crime Case | Opened → Investigating → Decision Pending → Reported or Closed; Continuing Activity Review | [Financial Crime Case](../../model/subjects/accounts/due-diligence-case/financial-crime-case.md) |

## Business events

- Customer Application Submitted, Approved, Referred, Declined, or Withdrawn
- Identity Evidence Received or Verified
- Due Diligence Review Opened, Completed, or Escalated; Periodic Review Due
- Screening Match Detected or Disposed
- Financial Agreement Established, Amended, Suspended, or Terminated
- Account Opened, Restricted, Restriction Lifted, Dormant, Reactivated, Escheated, or Closed
- Account Party or Mandate Added, Changed, or Revoked
- Limit Established, Changed, Breached, or Released
- Hold Placed, Adjusted, Expired, Captured, or Released
- Instruction Received, Authorized, Declined, Cancelled, or Executed
- Transaction Booked, Reversed, Returned, or Adjusted
- Journal Entry Posted or Reversed; Accounting Period Closed or Reopened
- Fee Assessed, Waived, Refunded, or Written Off
- Interest Accrued, Capitalized, Paid, or Corrected
- Payment Submitted, Cleared, Settled, Returned, Recalled, Blocked, or Rejected
- Loan Disbursed, Payment Applied, Became Delinquent, Placed on Non-accrual, Modified, Charged Off, Recovery Received, or Paid Off
- Reconciliation Exception Detected or Resolved; Reconciliation Certified
- Statement Generated or Delivered
- Dispute Opened, Provisionally Credited, Charged Back, Decided, or Closed
- Monitoring Alert Generated, Closed, or Escalated; Financial Crime Case Opened or Decided
- Suspicious Activity Report or other Regulatory Report Filed or Amended

## Baseline business and integrity rules

The testable rules are on the concept pages; the list below says where each family of rules lives.

1. **Agreements and products**: an agreement identifies its parties, Product Version, terms, and disclosures before it is effective, and changes of terms wait for the required notice ([Financial Agreement](../../model/subjects/accounts/financial-agreement/financial-agreement.md)).
2. **Onboarding and due diligence**: risk rating sets the due diligence level and review frequency; owners of 25% or more are verified; nothing is approved with an open screening match ([Due Diligence Case](../../model/subjects/accounts/due-diligence-case/due-diligence-case.md), [Beneficial Ownership](../../model/subjects/accounts/due-diligence-case/beneficial-ownership.md), [Screening Result](../../model/subjects/accounts/due-diligence-case/screening-result.md)).
3. **Account status and restrictions**: restrictions are separate from status, each with source and authority; dormancy, escheatment, and closing conditions ([Account](../../model/subjects/accounts/financial-agreement/account.md)).
4. **Authority**: every role, ownership interest, signing authority, and Mandate is scoped and effective-dated, and Instructions need the authorizers their signing rule requires ([Mandate](../../model/subjects/accounts/financial-agreement/mandate.md), [Financial Instruction](../../model/subjects/accounts/financial-instruction/financial-instruction.md)).
5. **Authorization**: checks status, authority, limits, available balance, fraud, and sanctions; card approvals place holds ([Transaction Authorization](../../model/subjects/finance/payment/transaction-authorization.md), [Limit](../../model/subjects/accounts/financial-agreement/limit.md), [Hold](../../model/subjects/accounts/financial-agreement/hold.md)).
6. **Balances**: available = ledger − holds − uncollected funds + unused overdraft or credit line; interest on the value-dated balance; subledger equals control account daily ([Balance](../../model/subjects/accounts/financial-agreement/balance.md)).
7. **Transactions and dates**: booked transactions are immutable and corrected by linked reversals; booking date, value date, and settlement date are distinct; duplicates are refused by stable references ([Financial Transaction](../../model/subjects/accounts/financial-instruction/financial-transaction.md), [Transaction Relationship](../../model/subjects/accounts/financial-instruction/transaction-relationship.md)).
8. **Double entry**: every Journal Entry balances per currency; posted entries are reversed, never edited; nothing posts to a closed period ([Journal Entry](../../model/subjects/accounting/journal-entry/journal-entry.md), [Accounting Period](../../model/subjects/accounting/journal-entry/accounting-period.md), [Posting Batch](../../model/subjects/accounting/journal-entry/posting-batch.md)).
9. **Independent statuses**: Payment Order, Financial Transaction, Clearing Item, and Settlement statuses are independent and are never collapsed into one field ([Payment Order](../../model/subjects/accounts/payment-order/payment-order.md), [Clearing Item](../../model/subjects/accounts/payment-order/clearing-item.md), [Settlement](../../model/subjects/finance/payment/settlement.md)).
10. **Calendars and cut-offs**: non-business dates move by the stated convention; late Instructions take the next business day ([Business Day Calendar](../../model/subjects/accounts/financial-institution/business-day-calendar.md)).
11. **Fees and interest**: priced by the plan version in force; day-count convention, rounding, capitalization, and back-valued recalculation ([Fee](../../model/subjects/finance/invoice/charge.md), [Interest Accrual](../../model/subjects/accounts/financial-instruction/interest-accrual.md)).
12. **Lending**: payment waterfall, days past due, late fees, non-accrual at 90 days, charge-off timing, payoff ([Loan](../../model/subjects/accounts/credit-facility/loan.md), [Repayment Schedule](../../model/subjects/accounts/credit-facility/repayment-schedule.md), [Scheduled Payment](../../model/subjects/accounts/credit-facility/scheduled-payment.md), [Payoff Quote](../../model/subjects/accounts/credit-facility/payoff-quote.md), [Credit Facility](../../model/subjects/accounts/credit-facility/credit-facility.md), [Collateral](../../model/subjects/accounts/credit-facility/collateral.md)).
13. **Statements**: cycle cut-off, proving balances, frequency, corrections by new version ([Statement](../../model/subjects/accounts/financial-agreement/statement.md)).
14. **Disputes**: notice date starts the clock; provisional credit and investigation deadlines; liability caps; chargeback time limits ([Transaction Dispute](../../model/subjects/accounts/financial-instruction/transaction-dispute.md)).
15. **Reconciliation**: ordered match rules with stated tolerances; a reconciliation proves before it completes and is certified by someone other than its preparer; exceptions are assigned and resolved auditably ([Reconciliation](../../model/subjects/finance/payment/reconciliation.md)).
16. **Financial crime**: alerts and matches are signals, not findings; disposition needs evidence, rationale, and authorized review; reporting deadlines run from detection; no tipping off ([Monitoring Alert](../../model/subjects/accounts/due-diligence-case/monitoring-alert.md), [Financial Crime Case](../../model/subjects/accounts/due-diligence-case/financial-crime-case.md), [Suspicious Activity Report](../../model/subjects/accounts/due-diligence-case/suspicious-activity-report.md)).
17. **Data access**: sensitive data access is governed by role, purpose, jurisdiction, consent or authority, and minimum-necessary scope.
18. **Corrections**: finalized evidence, decisions, statements, postings, and reports are corrected by supersession or compensating records, never by destructive overwrite.
