---
type: industry-pattern
title: "Financial Services"
description: "Accounts and balances, transactions and payments, lending, onboarding and compliance for financial institutions."
---

# Financial Services

Everything needed to elicit the requirements of this kind of business is on this page: its capabilities, and for each one its entities, lifecycles, rules, use cases, and the questions to ask with their defaults. The linked canonical concepts give attribute-level detail when a concept needs it; nothing here requires opening them.

## When to use

The business is a bank, credit union, payment institution, lender, investment firm, or financial intermediary. It offers financial products, onboards and identifies customers, establishes agreements and accounts, and accepts instructions. It authorizes, posts, clears, and settles transactions, and manages balances, fees, interest, limits, risk, disputes, and regulatory obligations.

## How the business works

**Customer Need → Product/Offering → Application → Due Diligence → Agreement → Account → Instruction → Authorization → Transaction/Posting → Clearing/Settlement → Statement/Reconciliation**

A Financial Institution defines Financial Products and Offerings. A prospective Customer submits an Application with identity, ownership, tax, and risk information. Customer due diligence and product eligibility checks support an approval decision. An accepted application establishes a Financial Agreement and one or more Accounts with authorized Account Parties. Customers or connected systems submit Instructions for deposits, withdrawals, transfers, payments, trades, or credit usage. The institution authenticates the initiating Party, checks authority, limits, funds, sanctions, fraud, and product rules, then records Transactions and balanced Journal Entries. Inter-institution activity may pass through clearing and settlement. Statements, reconciliations, disputes, holds, fees, interest, monitoring, and regulatory reporting complete the operational lifecycle.

## Levels

Choose one level for the application. Each capability and entity below is marked with the level it enters at; a higher level includes the lower ones. A relationship, lifecycle, rule, or event that names an entity applies from the level at which that entity enters.

| Level | Use for | In short |
|---|---|---|
| **Simple** | A focused account or payment prototype | Customer profile, product, application, agreement, and account with its parties, balances, and holds. Instructions become transactions posted to a double-entry ledger. |
| **Standard** | The default: an operational financial-services application | Adds the institution, its units and calendars, product versions and offerings, due diligence and screening, mandates, limits, authorizations, fees and interest, payments with clearing and settlement, reconciliation, statements, servicing, and disputes. |
| **Enterprise** | Multiple legal entities, jurisdictions, currencies, channels, regulated books, correspondent relationships, lending, investments, or enterprise risk | Adds pricing plans, lending, investments, and financial crime monitoring and reporting. Each booking legal entity is its own Financial Institution, and a correspondent is a Financial Institution held in an Account Relationship. Applications at this level usually add a Portfolio, Regulatory Classification, Regulatory Report, Liquidity Position, and Capital Measure ([Concepts applications typically add](#concepts-applications-typically-add)). |

## Roles

| Role | What they do |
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
| Operations Specialist | Posts adjustments, handles exceptions, and places and releases holds within delegated authority. |
| Loan Servicer | Applies payments, handles delinquency, modifications, payoffs, and charge-offs. |
| Dispute Analyst | Investigates Transaction Disputes and manages chargebacks within the regulatory and scheme deadlines. |
| Reconciler | Prepares reconciliations and resolves their exceptions; certification is by a different person. |
| Financial Crime Analyst | Reviews Monitoring Alerts and Screening Results and investigates Financial Crime Cases. |
| Compliance Officer | Reviews due diligence, sanctions, monitoring, or reporting decisions; the designated officer (for example the money laundering reporting officer) approves suspicious activity reports. |

Party identity is independent of role. A Party may hold several roles, and every role is scoped and effective-dated by relationship, Account, Agreement, or Transaction.

## Capabilities

| Capability | Level | What the business does | Main entities |
|---|---|---|---|
| [Institution, Products, and Pricing](#institution-products-and-pricing) | Simple | Defines who books the business, what it sells, under which versions, offers, prices, and calendars | Financial Product, Product Version |
| [Customer Onboarding and Due Diligence](#customer-onboarding-and-due-diligence) | Simple | Takes an application, identifies and screens the customer, and decides whether to take them on | Product Application, Due Diligence Case |
| [Agreements and Accounts](#agreements-and-accounts) | Simple | Establishes the agreement and its accounts, who may act on them, and their balances, limits, and holds | Financial Agreement, Account |
| [Instructions and Transactions](#instructions-and-transactions) | Simple | Accepts instructions, authorizes them, and books the resulting transactions | Financial Instruction, Financial Transaction |
| [Ledger and Accounting](#ledger-and-accounting) | Simple | Records the balanced accounting effect of every transaction and closes the books | Journal Entry, Ledger Account |
| [Fees and Interest](#fees-and-interest) | Standard | Assesses fees and accrues interest by the plan and conventions in force | Fee, Interest Accrual |
| [Payments, Clearing, and Settlement](#payments-clearing-and-settlement) | Standard | Executes customer payments and exchanges and settles them with other institutions | Payment Order, Clearing Item |
| [Reconciliation](#reconciliation) | Standard | Proves that accounts, ledgers, and external statements agree, and resolves what does not | Reconciliation, Reconciliation Exception |
| [Statements, Servicing, and Disputes](#statements-servicing-and-disputes) | Standard | Reports to the customer, handles their requests and complaints, and corrects what was wrong | Statement, Service Request, Transaction Dispute |
| [Lending](#lending) | Enterprise | Extends credit and services loans from disbursement to payoff or charge-off | Loan, Credit Facility |
| [Investments and Custody](#investments-and-custody) | Enterprise | Takes buy and sell orders, executes trades, and keeps positions | Order, Position |
| [Financial Crime Monitoring and Reporting](#financial-crime-monitoring-and-reporting) | Enterprise | Monitors activity, investigates alerts, and reports suspicious activity | Monitoring Alert, Financial Crime Case |

Business functions each capability answers to, from the [function list](../business-functions/functions.md), are named under it. The main entities are a judgement of what a user starts from in that capability.

### Institution, Products, and Pricing

Defines the legal entities and units that book business, the calendars their dates follow, and the products they sell: each product, its versions, the offers made from them, and the prices that apply.

Business functions: Manage Product and Service Catalogs.

| Entity | Level | What it is | Canonical concept |
|---|---|---|---|
| Financial Product | Simple | The product (a current account, a savings account, a credit card, a mortgage) defines what the institution sells; regulation, accounting, and capital treatment attach at this level. | [Financial Product](../model/subjects/product/product/financial-product.md) |
| Financial Institution | Standard | Every legal entity that books business is a separate Financial Institution with its own licenses, ledgers, and regulators; a bank group with a domestic bank and a foreign branch subsidiary has at least two. | [Financial Institution](../model/subjects/accounts/financial-institution/financial-institution.md) |
| Institution Unit | Standard | Branches, business units, and booking centers that own Accounts and service customers; the unit an Account belongs to decides its Ledger Account dimensions and, often, its jurisdiction. | [Organization Unit](../model/subjects/party/party/organization-unit.md) |
| Business Day Calendar | Standard | Every booking date, value date, due date, and cut-off is a business date of a calendar; payment and interest disputes often come down to which calendar and which date-adjustment convention applied. | [Business Day Calendar](../model/subjects/accounts/financial-institution/business-day-calendar.md) |
| Product Version | Standard | A version fixes the rates, fees, limits, posting rules, and disclosures an Agreement was opened under; existing customers stay on their version until a change of terms moves them. | [Product Version](../model/subjects/product/product/product-version.md) |
| Financial Offering | Standard | One Product Version offered through different channels or segments (a branch offer, an online-only offer, a student offer) with its own eligibility and promotional terms. | [Offering](../model/subjects/product/offering/offering.md) |
| Pricing Plan | Enterprise | Rates, fee schedules, tiers, waivers, and rounding rules; fees and interest are recalculated and evidenced against the plan version in force on the event date. | [Price List](../model/subjects/product/offering/price-list.md) |

Relationships: a Financial Institution defines Financial Products (1:M) and maintains Business Day Calendars (1:M). A Financial Product has Product Versions (1:M). A Financial Offering makes available one Product Version (M:1).

Rules:

- Calendars and cut-offs: non-business dates move by the stated convention; late Instructions take the next business day.

Candidate use cases: Configure Product Version.

Questions:

1. Which financial-services sectors are in scope: deposits, payments, cards, lending, investments, custody, foreign exchange, insurance-linked services, or another sector? **Default:** deposits and payments — they underlie every other sector; add lending or investments only when the Goal names them.
2. Is the organization a bank, credit union, payment institution, lender, broker-dealer, asset manager, custodian, fintech, or service provider? **Default:** a licensed bank or credit union holding customer deposits — choose otherwise when the business does not hold funds itself (a payment institution or a fintech on a partner bank keeps far less of the ledger).
3. Which legal entities, booking units, jurisdictions, currencies, languages, and regulatory regimes apply? **Default:** one legal entity, one jurisdiction, one functional currency — model each additional booking entity as its own Financial Institution with its own ledger.
4. Are Product, Product Version, Offering, Pricing Plan, Agreement, and Account independently governed? **Default:** yes — an Agreement records the Product Version and Pricing Plan version it was opened under, and product changes reach existing customers only through a change of terms.
5. What are the cut-off times, business-day calendars, and date-adjustment conventions? **Default:** the institution's calendar plus each payment system's calendar, a cut-off per payment type, and the Following convention for payments (Modified Following for interest periods) — confirm per scheme.

### Customer Onboarding and Due Diligence

Receives an application for an account or a credit product, identifies the customer and its owners, screens them, rates the customer's risk, and decides whether to take on or keep the customer. An approved application establishes the Financial Agreement.

Business functions: Manage Party Relationships; Manage Applications and Eligibility; Manage Risk; Manage Compliance; Govern Information Access.

| Entity | Level | What it is | Canonical concept |
|---|---|---|---|
| Customer Profile | Simple | The institution's view of a Party as a customer: segment, risk rating, review due date, and servicing unit. One Party may be a customer of several legal entities of a group, each with its own profile. | [Customer Account](../model/subjects/party/customer-account/customer-account.md) |
| Product Application | Simple | The request to open an Account or a credit product; it triggers due diligence and, for credit, underwriting, and if approved establishes the Financial Agreement. | [Application](../model/subjects/request/request/application.md) |
| Identity Evidence | Standard | Identity documents, electronic verification results, and registry extracts relied on to verify customers, owners, and signers; each records its issuer, expiry, and how it was verified. | [Evidence](../model/subjects/document/evidence/evidence.md) |
| Due Diligence Case | Standard | Decides whether to take on or keep a customer and sets the customer's risk rating, which in turn sets the due diligence level and the date of the next review. | [Due Diligence Case](../model/subjects/accounts/due-diligence-case/due-diligence-case.md) |
| Beneficial Ownership | Standard | For a company, trust, or other arrangement: the natural persons who own 25% or more, or control it, each identified, verified, and screened like the customer itself. | [Beneficial Ownership](../model/subjects/accounts/due-diligence-case/beneficial-ownership.md) |
| Screening Result | Standard | The outcome of sanctions, politically exposed person, and adverse-media screening of customers, owners, and payments; a potential match holds onboarding or the payment until it is dispositioned. | [Screening Result](../model/subjects/accounts/due-diligence-case/screening-result.md) |

Relationships: a Party has Customer Profiles (1:M by institution). An Applicant submits Product Applications (1:M). A Product Application triggers at most one Due Diligence Case (1:0..1) and establishes Financial Agreements (1:0..M). A Due Diligence Case evaluates one Customer Profile (M:1), reviews Screening Results (1:M), and verifies Beneficial Ownership (1:M). A Customer has Beneficial Ownership (1:M). A Screening Result concerns one Party (M:1).

Lifecycles:

- Product Application: Draft → Submitted → Due Diligence → Decision Made → Agreement Established. Exceptions: More Information Required, Referred, Declined, Withdrawn, Expired.
- Due Diligence Case: Opened → Gathering Information → Screening and Assessment → Pending Approval → Approved or Declined.
- Screening Result: Potential Match → Under Review → False Positive or True Match.

Rules:

- Onboarding and due diligence: risk rating sets the due diligence level and review frequency; owners of 25% or more are verified; nothing is approved with an open screening match.

Events: Customer Application Submitted, Approved, Referred, Declined, or Withdrawn. Identity Evidence Received or Verified. Due Diligence Review Opened, Completed, or Escalated; Periodic Review Due. Screening Match Detected or Disposed.

Use cases: [Open Account](../model/subjects/accounts/use-cases/open-account.md), with due diligence and screening. Candidates: Verify Beneficial Ownership; Complete Periodic Review.

Questions:

1. What customer due-diligence, identity, tax, sanctions, and periodic-review evidence must be retained? **Default:** identity evidence, beneficial ownership, screening results, risk rating, and the decision with its approver, kept five years after the relationship ends — longer where the jurisdiction requires.
2. How is the customer risk rating calculated, and how often is each rating reviewed? **Default:** a documented factor score (customer type, geography, products, channels, politically exposed person status) giving Low, Medium, or High; review High every 12 months, Medium every 24–36, Low every 36–60, and on any trigger event.

### Agreements and Accounts

Establishes the master customer agreement and the product agreements under it, opens the accounts they govern, and keeps who owns and may act on each account, its relationships to other accounts, and its balances, limits, and holds.

Business functions: Manage Contracts and Agreements; Manage Party Relationships.

| Entity | Level | What it is | Canonical concept |
|---|---|---|---|
| Financial Agreement | Simple | The master customer agreement and the product agreements under it; changes of terms the customer did not request take effect only after the notice the agreement and regulation require. | [Financial Agreement](../model/subjects/accounts/financial-agreement/financial-agreement.md) |
| Account | Simple | The serviced deposit, card, or loan account. Its status (active, dormant, closed) and its restrictions (debit block, freeze, legal hold) are tracked separately, and dormancy leads to escheatment. | [Account](../model/subjects/accounts/financial-agreement/account.md) |
| Account Party | Simple | Owners, joint owners, signers, trustees, and beneficiaries of an Account; ownership type and signing rule decide who may instruct and who receives the funds on death. | [Party Role](../model/subjects/party/party/party-role.md) |
| Balance | Simple | Ledger, value-dated, collected, and available balances, each derived by a stated formula; the available balance is what debits are authorized against, and the value-dated balance is what interest accrues on. | [Balance](../model/subjects/accounts/financial-agreement/balance.md) |
| Hold | Simple | Card authorization holds, deposit holds under the funds-availability schedule, legal holds for garnishments, and pledges; each reduces the available balance without moving money. | [Hold](../model/subjects/accounts/financial-agreement/hold.md) |
| Account Relationship | Standard | Sweeps, overdraft protection, interest offset, and parent/subaccount hierarchies; a correspondent (nostro or vostro) account is also an Account Relationship with another institution. | [Account Relationship](../model/subjects/accounts/financial-agreement/account-relationship.md) |
| Mandate | Standard | Signing authorities on business accounts (for example two signatures above 10,000), powers of attorney, and direct-debit mandates a creditor collects under. | [Mandate](../model/subjects/accounts/financial-agreement/mandate.md) |
| Limit | Standard | Overdraft and credit lines, daily withdrawal and transfer limits, and exposure limits per customer or counterparty, checked when each Instruction is authorized. | [Limit](../model/subjects/accounts/financial-agreement/limit.md) |

Relationships: a Financial Agreement governs Accounts (1:M). An Account has Account Parties (1:M), Balances (1:M), Limits (1:M), and Holds (1:M), and relates to other Accounts (M:M through Account Relationship). A Party grants Mandates (1:M). A Mandate authorizes Parties (M:M) and applies to Accounts (M:M).

Lifecycles:

- Financial Agreement: Proposed → Accepted → Effective ↔ Suspended → Matured or Terminated.
- Account: Pending → Active → Inactive → Dormant → Escheated, or → Closed. Restrictions (debit block, freeze, legal hold) are a separate dimension, not statuses.
- Hold: Placed → Captured, Released, or Expired.
- Mandate: Pending → Active ↔ Suspended → Revoked or Expired.

Rules:

- Agreements and products: an agreement identifies its parties, Product Version, terms, and disclosures before it is effective, and changes of terms wait for the required notice.
- Account status and restrictions: restrictions are separate from status, each with source and authority; dormancy, escheatment, and closing conditions.
- Authority: every role, ownership interest, signing authority, and Mandate is scoped and effective-dated, and Instructions need the authorizers their signing rule requires.
- Balances: available = ledger − holds − uncollected funds + unused overdraft or credit line; interest on the value-dated balance; subledger equals control account daily.

Events: Financial Agreement Established, Amended, Suspended, or Terminated. Account Opened, Restricted, Restriction Lifted, Dormant, Reactivated, Escheated, or Closed. Account Party or Mandate Added, Changed, or Revoked. Limit Established, Changed, Breached, or Released. Hold Placed, Adjusted, Expired, Captured, or Released.

Use cases: [Place or Release Hold](../model/subjects/accounts/use-cases/place-or-release-hold.md). Candidates: Manage Account Authority; Mark Account Dormant and Escheat.

Questions:

1. Which Party roles, legal ownership types, beneficial ownership thresholds, and authority models are required? **Default:** owner, joint owner, authorized signer, and beneficiary; beneficial owners at 25% ownership plus one controlling person — lower the threshold for high-risk customers if policy requires.
2. Which Account types, balance types, Account relationships, limits, holds, mandates, and restrictions are required? **Default:** current and savings accounts; ledger, available, and value-dated balances; overdraft limit; authorization, deposit, and legal holds; debit block and freeze as restrictions separate from status.
3. When does an Account become dormant, and which unclaimed-property rules apply? **Default:** inactive after 12 months and dormant after 24 months without customer-initiated activity; escheat after the owner's jurisdiction's period (commonly 3–5 years), with a notice to the owner before reporting.

### Instructions and Transactions

Accepts what the customer or a connected party asks for, decides whether to approve it, and books the resulting movement on the account. A booked transaction is never edited, only reversed.

Business functions: Collect and Disburse Payments.

| Entity | Level | What it is | Canonical concept |
|---|---|---|---|
| Financial Instruction | Simple | What the customer or a connected party asks for (a transfer, a withdrawal, a standing order); duplicate detection, cut-off times, and dual approval apply here, before any money moves. | [Financial Instruction](../model/subjects/accounts/financial-instruction/financial-instruction.md) |
| Financial Transaction | Simple | The booked movement on an Account, with its booking date and value date; it is never edited, only reversed, and its booking status is independent of clearing and settlement status. | [Financial Transaction](../model/subjects/accounts/financial-instruction/financial-transaction.md) |
| Authorization | Standard | The approve-or-decline decision for one Instruction or card transaction, made against status, authority, limits, available balance, fraud, and sanctions; a card approval places a Hold. | [Transaction Authorization](../model/subjects/finance/payment/transaction-authorization.md) |
| Transaction Relationship | Standard | Links reversals, returns, refunds, and fee and interest transactions to what caused them, so that the total reversed never exceeds the original. | [Transaction Relationship](../model/subjects/accounts/financial-instruction/transaction-relationship.md) |

Relationships: a Party submits Financial Instructions (1:M), and an Account receives Financial Instructions (1:M). A Financial Instruction receives Authorizations (1:M) and produces Financial Transactions (1:0..M). An Authorization places at most one Hold (1:0..1). A Financial Transaction relates to other Financial Transactions (M:M).

Lifecycles:

- Financial Instruction: Received → Validated → Pending Approval → Authorized → Scheduled → Executed. Also Rejected, Declined, Cancelled, Expired.
- Authorization: Requested → Approved, Partially Approved, Declined, or Referred → Consumed, Reversed, or Expired.
- Financial Transaction: Pending → Booked → Reversed; Pending → Cancelled.

Rules:

- Authorization: checks status, authority, limits, available balance, fraud, and sanctions; card approvals place holds.
- Transactions and dates: booked transactions are immutable and corrected by linked reversals; booking date, value date, and settlement date are distinct; duplicates are refused by stable references.

Events: Instruction Received, Authorized, Declined, Cancelled, or Executed. Transaction Booked, Reversed, Returned, or Adjusted.

Use cases: [Post Transaction](../model/subjects/accounts/use-cases/post-transaction.md), with booking and value dates. Candidates: Reverse or Adjust Transaction.

Questions:

1. Which channels and actors may submit Instructions, and what authentication, approval, and signing rules apply? **Default:** customers through branch and digital channels with strong authentication; business accounts with dual approval above a threshold set by the account's signing rule.
2. Which transaction types are supported, and how are authorization, booking, posting, clearing, settlement, reversal, and return separated? **Default:** each has its own status on its own concept (Authorization, Financial Transaction, Clearing Item, Settlement); corrections are always new linked transactions.
3. Which decisions may be automated, and which require human review or authority limits? **Default:** authorizations, fee assessment, and alert generation automated; onboarding of high-risk customers, true sanctions matches, suspicious activity reporting, limit increases beyond authority, and charge-offs need a person with the authority.

### Ledger and Accounting

Records the balanced accounting effect of every booked transaction, by the product's posting rules, in general-ledger accounts that the customer accounts must add up to. Posts in batches with control totals and closes the period.

Business functions: Record Accounting Transactions; Produce Financial Reports.

| Entity | Level | What it is | Canonical concept |
|---|---|---|---|
| Journal Entry | Simple | The balanced accounting effect of a transaction, produced by the product's posting rules; it balances in each currency, and a posted entry is corrected only by a reversing entry. | [Journal Entry](../model/subjects/accounting/journal-entry/journal-entry.md) |
| Ledger Entry | Simple | One debit or credit of a Journal Entry to one Ledger Account, carrying the customer Account and both dates so that the subledger and the general ledger can be reconciled. | [Journal Entry Line](../model/subjects/accounting/journal-entry/journal-entry-line.md) |
| Ledger Account | Simple | General-ledger accounts (customer deposits, loans receivable, accrued interest, suspense, currency position); a product's customer Accounts must add up to its control Ledger Account every day. | [Ledger Account](../model/subjects/accounting/ledger-account/ledger-account.md) |
| Accounting Period | Standard | The month the general ledger closes; a back-valued item that arrives after close posts in the open period with its original value date, and interest on it is adjusted. | [Accounting Period](../model/subjects/accounting/journal-entry/accounting-period.md) |
| Posting Batch | Standard | End-of-day and channel batches posted with control totals; entries that fail go to suspense and must be cleared within days. | [Posting Batch](../model/subjects/accounting/journal-entry/posting-batch.md) |

Relationships: a Financial Transaction produces Journal Entries (1:M). A Posting Batch contains Journal Entries (1:M). A Journal Entry contains Ledger Entries (1:2..M) and falls in one Accounting Period (M:1). A Ledger Entry posts to one Ledger Account (M:1).

Lifecycles:

- Journal Entry: Draft → Pending Approval → Posted → Reversed.

Rules:

- Double entry: every Journal Entry balances per currency; posted entries are reversed, never edited; nothing posts to a closed period.

Events: Journal Entry Posted or Reversed. Accounting Period Closed or Reopened.

Questions:

1. Is double-entry accounting required at the operational, subledger, or general-ledger level? **Default:** yes, at the subledger: every booked transaction produces a Journal Entry balanced per currency, and customer Accounts reconcile daily to their control Ledger Accounts.

### Fees and Interest

Assesses fees and accrues interest on accounts, priced by the plan version in force on the event date, and posts each as its own transaction.

| Entity | Level | What it is | Canonical concept |
|---|---|---|---|
| Fee | Standard | Maintenance, transaction, overdraft, returned-item, and late fees, priced by the Pricing Plan version and posted as their own transactions; waivers and refunds keep the original on record. | [Charge](../model/subjects/finance/invoice/charge.md) |
| Interest Accrual | Standard | Daily interest on the value-dated balance by the product's day-count convention (Actual/360, Actual/365, 30/360), later paid, billed, or capitalized. | [Interest Accrual](../model/subjects/accounts/financial-instruction/interest-accrual.md) |

Relationships: an Account accrues Interest Accruals (1:M).

Rules:

- Fees and interest: priced by the plan version in force; day-count convention, rounding, capitalization, and back-valued recalculation.

Events: Fee Assessed, Waived, Refunded, or Written Off. Interest Accrued, Capitalized, Paid, or Corrected.

Use cases: [Accrue and Capitalize Interest](../model/subjects/accounts/use-cases/accrue-and-capitalize-interest.md).

Questions:

1. How are fees, interest, exchange rates, commissions, taxes, and rounding calculated and evidenced? **Default:** by the Pricing Plan version in force on the event date; interest accrued daily at six-decimal precision and rounded half-up when posted; every amount records its rate and basis.
2. Which day-count convention, rate type, and capitalization rule does each product use? **Default:** Actual/365 for consumer deposits and loans, Actual/360 for commercial loans; fixed rates unless the product names an index and margin; deposit interest credited or capitalized monthly.

### Payments, Clearing, and Settlement

Executes a customer's credit transfer, wire, or bill payment, exchanges the resulting items with other institutions in clearing cycles, and settles them between institutions.

Business functions: Collect and Disburse Payments; Manage Funding and Cash.

| Entity | Level | What it is | Canonical concept |
|---|---|---|---|
| Payment Order | Standard | A customer's credit transfer, wire, or bill payment; it is sanctions-screened, executed on a business day before the scheme cut-off, and can be cancelled only until it is submitted. | [Payment Order](../model/subjects/accounts/payment-order/payment-order.md) |
| Payment Party | Standard | Payer, payee, ultimate debtor and creditor, and intermediary institutions, with the name and address snapshot the funds-transfer rules require to travel with the payment. | [Party Role](../model/subjects/party/party/party-role.md) |
| Clearing Item | Standard | The item exchanged in a clearing cycle (a payment message, a cheque image, a card presentment, a chargeback, a return); returns and chargebacks are new items that reference the original. | [Clearing Item](../model/subjects/accounts/payment-order/clearing-item.md) |
| Settlement | Standard | Gross or net interbank settlement of cleared items; a customer credited before settlement is final is credited at the institution's risk. | [Settlement](../model/subjects/finance/payment/settlement.md) |

Relationships: a Payment Order has Payment Parties (1:M), produces Financial Transactions (1:M), is screened by Screening Results (1:M), and exchanges through Clearing Items (1:M). A Clearing Item resolves through one Settlement (M:1).

Lifecycles:

- Payment Order: Initiated → Accepted (→ Held for Screening) → Submitted → Completed. Also Rejected, Cancelled, Blocked, Recalled, Returned.
- Clearing Item: Created → Submitted → Accepted → Cleared → Settled. Also Rejected, Returned.
- Settlement: Calculated → Confirmed → Settled. Also Failed, Disputed.

Rules:

- Independent statuses: Payment Order, Financial Transaction, Clearing Item, and Settlement statuses are independent and are never collapsed into one field.

Events: Payment Submitted, Cleared, Settled, Returned, Recalled, Blocked, or Rejected.

Candidate use cases: Initiate Payment; Clear and Settle Payment; Return or Recall Payment.

Questions:

1. Which payment schemes, clearing networks, correspondent institutions, message standards, and settlement arrangements are used? **Default:** the domestic instant or same-day scheme, the automated clearing scheme, and wires, with ISO 20022 messages — add card schemes when cards are in scope.

### Reconciliation

Compares nostro accounts against correspondents' statements, scheme settlement against cleared items, and customer Accounts against general-ledger control accounts, and resolves what does not match.

Business functions: Reconcile Accounts.

| Entity | Level | What it is | Canonical concept |
|---|---|---|---|
| Reconciliation | Standard | Nostro accounts against correspondents' statements, scheme settlement against cleared items, and customer Accounts against general-ledger control accounts, by ordered match rules with stated tolerances. | [Reconciliation](../model/subjects/finance/payment/reconciliation.md) |
| Reconciliation Exception | Standard | An unmatched or out-of-tolerance item, assigned and aged until resolved; a reconciliation cannot be certified while its difference is unexplained. | [Exception](../model/subjects/case/case/exception.md) |

Relationships: a Reconciliation compares Financial Transactions (1:M), Statements (1:M), and Clearing Items (1:M), and identifies Reconciliation Exceptions (1:M).

Lifecycles:

- Reconciliation: Scheduled → In Progress → Exceptions Open → Completed → Certified.

Rules:

- Reconciliation: ordered match rules with stated tolerances; a reconciliation proves before it completes and is certified by someone other than its preparer; exceptions are assigned and resolved auditably.

Events: Reconciliation Exception Detected or Resolved. Reconciliation Certified.

Use cases: [Reconcile Account](../model/subjects/accounts/use-cases/reconcile-account.md).

Questions:

1. Which reconciliations, regulatory reports, audit evidence, retention periods, and data-lineage requirements apply? **Default:** daily subledger-to-general-ledger and nostro reconciliations, matched by ordered rules with stated tolerances; suspicious activity reports; five-year retention; every reported figure traceable to transactions.

### Statements, Servicing, and Disputes

Sends the customer their periodic statement, handles their service requests and complaints, investigates claims about specific transactions on the regulatory clock, and makes the approved adjustments that result.

Business functions: Manage Party Relationships.

| Entity | Level | What it is | Canonical concept |
|---|---|---|---|
| Statement | Standard | The periodic statement, cut off on its cycle day; it starts the customer's period for reporting errors, so its delivery date matters. | [Statement](../model/subjects/accounts/financial-agreement/statement.md) |
| Service Request | Standard | Address changes, card replacements, stop payments, limit changes, and document requests; each changes the Account only through the operation that governs it. | [Service Request](../model/subjects/request/request/service-request.md) |
| Dispute | Standard | Complaints about fees, service, or decisions that are not claims about a specific transaction; they follow the institution's complaint-handling rules. | [Dispute](../model/subjects/case/case/dispute.md) |
| Transaction Dispute | Standard | A claim that a card charge, electronic transfer, or direct debit was unauthorized or wrong; it runs on the regulatory clock (provisional credit, investigation deadlines, liability caps) and, for cards, on the scheme's chargeback clock. | [Transaction Dispute](../model/subjects/accounts/financial-instruction/transaction-dispute.md) |
| Adjustment | Standard | Fee refunds, interest corrections, goodwill credits, and dispute provisional credits, each approved and linked to the transaction it corrects. | [Adjustment](../model/subjects/finance/invoice/adjustment.md) |

Relationships: an Account produces Statements (1:M). A Transaction may be challenged by Disputes (1:M). A Dispute may produce Adjustments (1:M). A Transaction Dispute grants Adjustments (1:M) and is presented as Clearing Items (1:0..M).

Lifecycles:

- Statement: Open cycle → Cut off → Generated → Delivered. Also Superseded.
- Transaction Dispute: Received → Under Investigation → Provisionally Credited → Charged Back → Represented → Resolved for or against Customer. Also Withdrawn.

Rules:

- Statements: cycle cut-off, proving balances, frequency, corrections by new version.
- Disputes: notice date starts the clock; provisional credit and investigation deadlines; liability caps; chargeback time limits.

Events: Statement Generated or Delivered. Dispute Opened, Provisionally Credited, Charged Back, Decided, or Closed.

Use cases: [Resolve Transaction Dispute](../model/subjects/accounts/use-cases/resolve-transaction-dispute.md), with provisional credit and chargeback. Candidates: Generate Statement.

Questions:

1. Which dispute and error-resolution rules apply, and which card schemes' chargeback rules? **Default:** the consumer regulation of the jurisdiction (for example US Regulation E and Regulation Z) for consumer accounts, with provisional credit within 10 business days; the institution's complaint policy for everything else.
2. How are statements, notices, service requests, complaints, disputes, and adjustments handled? **Default:** monthly statements cut off on a fixed cycle day; service requests change Accounts only through governed operations; every adjustment is approved and linked to what it corrects.

### Lending

Commits credit lines and term facilities, takes collateral, disburses loans, and services them: schedules, installments, the split of each payment, delinquency, payoff, and charge-off.

Business functions: Manage Contracts and Agreements; Manage Risk.

| Entity | Level | What it is | Canonical concept |
|---|---|---|---|
| Credit Facility | Enterprise | A committed line or term facility; each draw is checked against the available amount, the conditions precedent, and the covenants. | [Credit Facility](../model/subjects/accounts/credit-facility/credit-facility.md) |
| Loan | Enterprise | The serviced loan account. Delinquency by days past due, non-accrual at 90 days, charge-off at 120 or 180 days, and recoveries are what a servicing application tracks. | [Loan](../model/subjects/accounts/credit-facility/loan.md) |
| Repayment Schedule | Enterprise | The amortization schedule, versioned at every rate reset, modification, and recast; installments already due never change. | [Repayment Schedule](../model/subjects/accounts/credit-facility/repayment-schedule.md) |
| Scheduled Payment | Enterprise | One installment of principal, interest, fees, and escrow; the oldest unpaid installment sets the loan's days past due. | [Scheduled Payment](../model/subjects/accounts/credit-facility/scheduled-payment.md) |
| Loan Payment Application | Enterprise | How each loan payment is split among fees, interest, principal, and escrow by the payment waterfall; borrowers dispute these splits, so each records the waterfall version used. | [Payment Allocation](../model/subjects/finance/payment/payment-allocation.md) |
| Payoff Quote | Enterprise | The amount to repay a loan in full by a good-through date, with a per diem for later receipt; refinancing and property sales depend on it. | [Payoff Quote](../model/subjects/accounts/credit-facility/payoff-quote.md) |
| Collateral | Enterprise | Property, vehicles, securities, deposits, and receivables pledged to facilities and loans; loan-to-value and lien perfection are checked before disbursement and on revaluation. | [Collateral](../model/subjects/accounts/credit-facility/collateral.md) |

Relationships: a Credit Facility governs Loans (1:M) and is secured by Collateral (M:M). A Loan is secured by Collateral (M:M), has Repayment Schedules (1:M versions), and has Payoff Quotes (1:M). A Repayment Schedule contains Scheduled Payments (1:M). A Loan Payment Application settles one Scheduled Payment (M:1).

Lifecycles:

- Loan: Approved → Active ↔ Delinquent → Non-accrual → Charged Off → Closed. Also Modified; Paid Off.
- Scheduled Payment: Future → Due → Paid, Partially Paid, or Past Due. Also Waived, Charged Off.

Rules:

- Lending: payment waterfall, days past due, late fees, non-accrual at 90 days, charge-off timing, payoff.

Events: Loan Disbursed, Payment Applied, Became Delinquent, Placed on Non-accrual, Modified, Charged Off, Recovery Received, or Paid Off.

Use cases: [Apply Loan Payment](../model/subjects/accounts/use-cases/apply-loan-payment.md), through the payment waterfall. Candidates: Establish Credit Facility; Disburse Loan; Issue Payoff Quote; Charge Off Loan.

Questions:

1. How are loan payments applied, and what are the delinquency, late-fee, non-accrual, and charge-off rules? **Default:** fees, then interest, then principal, oldest installment first; a 15-day grace for late fees; non-accrual at 90 days past due; charge-off at 120 days (closed-end) or 180 days (open-end) — follow the regulator's rules where they differ.
2. Which lending concepts are needed: facilities, loans, schedules, collateral, delinquency, impairment, or collections? **Default:** loans with schedules, delinquency, and payoff quotes; facilities and collateral only for secured or commercial lending; impairment and collections are added by the application.

### Investments and Custody

Keeps the securities and funds an investment or custody account can hold, takes the customer's buy and sell orders, records the executed trades, and keeps the resulting holdings.

| Entity | Level | What it is | Canonical concept |
|---|---|---|---|
| Financial Instrument | Enterprise | The securities and funds an investment or custody account can hold, identified by their standard identifiers and the market they trade on. | [Financial Instrument](../model/subjects/accounts/financial-instrument/financial-instrument.md) |
| Order | Enterprise | A customer's buy or sell instruction with its limit price and time in force; suitability and funds are checked before it is placed. | [Trade Order](../model/subjects/accounts/financial-instrument/trade-order.md) |
| Trade | Enterprise | The executed exchange, with trade date and settlement date (commonly trade date plus one business day for equities in the US and several other markets). | [Trade](../model/subjects/accounts/financial-instrument/trade.md) |
| Position | Enterprise | Holdings per account and instrument, with cost basis for tax reporting and market value for statements. | [Investment Position](../model/subjects/accounts/financial-instrument/investment-position.md) |

Relationships: an Order executes as Trades (1:0..M). A Trade changes Positions (M:M).

Candidate use cases: Execute Trade.

Questions:

1. Which investment concepts are needed: instruments, orders, trades, positions, portfolios, custody, and corporate actions? **Default:** none unless investments are in scope; then instruments, orders, trades, and positions, with portfolios and corporate actions added by the application.

### Financial Crime Monitoring and Reporting

Runs transaction-monitoring scenarios over account activity, reviews the alerts, investigates those that are escalated, and decides by a regulatory deadline whether to report suspicious activity and whether to keep, restrict, or exit the relationship.

Business functions: Manage Risk; Manage Compliance; Govern Information Access.

| Entity | Level | What it is | Canonical concept |
|---|---|---|---|
| Monitoring Alert | Enterprise | Produced by transaction-monitoring scenarios run over account activity; most are closed as explained, and the rest are escalated into cases. | [Monitoring Alert](../model/subjects/accounts/due-diligence-case/monitoring-alert.md) |
| Financial Crime Case | Enterprise | The investigation that decides, by a regulatory deadline, whether to report suspicious activity and whether to keep, restrict, or exit the relationship; fraud investigations use the same concept. | [Financial Crime Case](../model/subjects/accounts/due-diligence-case/financial-crime-case.md) |
| Suspicious Activity Report | Enterprise | The confidential filing to the financial intelligence unit; its deadline runs from initial detection, and its existence may never be disclosed to the customer. | [Suspicious Activity Report](../model/subjects/accounts/due-diligence-case/suspicious-activity-report.md) |

Relationships: a Monitoring Alert concerns one Party (M:1) and cites Financial Transactions (M:M). A Financial Crime Case consolidates Monitoring Alerts (1:M), concerns Parties (M:M), and may produce Suspicious Activity Reports (1:0..M).

Lifecycles:

- Monitoring Alert: Generated → Assigned → Under Review → Closed or Escalated.
- Financial Crime Case: Opened → Investigating → Decision Pending → Reported or Closed. Also Continuing Activity Review.

Rules:

- Financial crime: alerts and matches are signals, not findings; disposition needs evidence, rationale, and authorized review; reporting deadlines run from detection; no tipping off.

Events: Monitoring Alert Generated, Closed, or Escalated. Financial Crime Case Opened or Decided. Suspicious Activity Report or other Regulatory Report Filed or Amended.

Use cases: [Investigate Monitoring Alert](../model/subjects/accounts/use-cases/investigate-monitoring-alert.md), to a suspicious activity report.

Questions:

1. Which fraud, transaction-monitoring, sanctions, liquidity, credit, market, and operational-risk controls are required? **Default:** sanctions screening of customers and payments, transaction monitoring with alerts and cases, and fraud scoring at authorization; enterprise risk measures are derived views added by the application.

## Rules across capabilities

- Each concept carries its own status. A payment, for example, has an Instruction status, an Authorization decision, a Transaction booking status, a Clearing Item status, and a Settlement status, which move independently. Do not collapse them into one chain.
- Data access: sensitive data access is governed by role, purpose, jurisdiction, consent or authority, and minimum-necessary scope.
- Corrections: finalized evidence, decisions, statements, postings, and reports are corrected by supersession or compensating records, never by destructive overwrite.

## First slice

The first vertical slice to specify and build, from onboarding to reconciled money, is in the [Financial Accounts use cases](../model/subjects/accounts/use-cases/README.md):

1. Open Account, with due diligence and screening ([Customer Onboarding and Due Diligence](#customer-onboarding-and-due-diligence))
2. Place or Release Hold ([Agreements and Accounts](#agreements-and-accounts))
3. Post Transaction, with booking and value dates ([Instructions and Transactions](#instructions-and-transactions))
4. Accrue and Capitalize Interest ([Fees and Interest](#fees-and-interest))
5. Apply Loan Payment, through the payment waterfall ([Lending](#lending))
6. Resolve Transaction Dispute, with provisional credit and chargeback ([Statements, Servicing, and Disputes](#statements-servicing-and-disputes))
7. Investigate Monitoring Alert, to a suspicious activity report ([Financial Crime Monitoring and Reporting](#financial-crime-monitoring-and-reporting))
8. Reconcile Account ([Reconciliation](#reconciliation))

Behavior belongs in the canonical subject and references existing entities. Application-specific UI, architecture, and executable tests belong in the consuming application.

## Modeling guidance

- This pattern specializes the Cross-Industry Party, Role, Product, Offering, Agreement, Account, Classification, Event, Status, Charge, Payment, Document, Work Effort, and Outcome concepts.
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

- **Customer Equals Person.** Customers may be people, organizations, households, trusts, or other legal arrangements. Party identity and Customer role must remain separate.
- **Product Equals Account.** A Product defines reusable terms and behavior; an Account is one serviced instance governed by a particular Agreement and Product Version.
- **Account Equals Ledger.** The customer Account and the accounting Ledger Account serve different purposes and may map many-to-many through posting rules.
- **Transaction as a Mutable Balance Change.** A Transaction is durable evidence of a business occurrence. Corrections require reversals, returns, or adjustments rather than overwriting history.
- **One Status for the Entire Payment.** Instruction, authorization, transaction, clearing, settlement, reconciliation, and dispute each require independent states.
- **Available Balance Equals Ledger Balance.** Availability may include holds, pending items, value dates, limits, uncollected funds, and credit. Balance type and calculation basis must be explicit.
- **Payment Equals Settlement.** A Payment expresses a transfer obligation and process; Settlement discharges obligations between participants and may occur later or in aggregate.
- **Booking Date Equals Value Date.** A back-valued item changes interest and availability for days already past; storing one date loses the correction.
- **Delinquency as a Flag.** Delinquency is derived from the oldest unpaid installment's due date and ages daily; a stored yes/no flag cannot drive late fees, non-accrual, or charge-off timing.
- **User Equals Account Signer.** Authenticated identity is not customer identity, Account role, Mandate, transaction authority, employment role, or approval limit.
- **Compliance Alert Equals Violation.** A screening or monitoring alert is a signal requiring review. It is not itself a confirmed match, offense, or reportable conclusion.
- **Business Rules Hidden in Channel Code.** Channel-specific code must not become the untraceable authority for eligibility, limits, pricing, posting, or compliance decisions.

## Concepts applications typically add

Not in the canonical model: specific to this kind of business, or nothing an application could not define itself. An application adds them in its own Specs, usually specializing the canonical concept named. Applications at Enterprise level usually add a Portfolio, Regulatory Classification, Regulatory Report, Liquidity Position, and Capital Measure.

| Concept | Capability | What it is | Specializes |
|---|---|---|---|
| Issued Card | Agreements and Accounts | A debit or credit card (or its digital token) issued on an Account, with its own status, expiry, and replacement history. | [Payment Method](../model/subjects/finance/payment/payment-method.md) |
| Standing Order | Instructions and Transactions | A customer's recurring transfer of a fixed amount on a schedule. | [Financial Instruction](../model/subjects/accounts/financial-instruction/financial-instruction.md) |
| Rate Index | Fees and Interest | The published benchmark (a prime rate, an overnight rate) and its history that variable rates reference. | [Measure](../model/subjects/measurement/measure/measure.md) |
| Forbearance or Modification Plan | Lending | Temporary or permanent changes to a borrower's payments, with eligibility and trial periods. | [Repayment Schedule](../model/subjects/accounts/credit-facility/repayment-schedule.md) |
| Collection Case | Lending | The work of collecting a delinquent or charged-off debt (contacts, promises to pay, settlements). | [Case](../model/subjects/case/case/case.md) |
| Escrow Account | Lending | Funds a mortgage servicer holds for taxes and insurance, with its annual analysis. | [Account](../model/subjects/accounts/financial-agreement/account.md) |
| Portfolio | Investments and Custody | A group of investment Accounts and Positions managed under one mandate or strategy. | [Account](../model/subjects/accounts/financial-agreement/account.md) |
| Regulatory Classification | Lending | The regulatory or accounting category of a loan or exposure (risk-weight class, impairment stage). | [Classification Assignment](../model/subjects/classification/classification/classification-assignment.md) |
| Regulatory Report | Ledger and Accounting | A periodic prudential or statistical filing (capital, liquidity, large exposures), derived from the ledger with lineage. | [Communication](../model/subjects/document/evidence/communication.md) |
| Liquidity Position | Ledger and Accounting | A derived risk measure reported to management and regulators. | [Measure](../model/subjects/measurement/measure/measure.md) |
| Capital Measure | Ledger and Accounting | A derived risk measure reported to management and regulators. | [Measure](../model/subjects/measurement/measure/measure.md) |
