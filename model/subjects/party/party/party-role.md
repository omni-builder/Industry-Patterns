---
type: entity
title: "Party Role"
---

# Party Role

Subject: [Parties and Roles](../README.md).

Also known as: Account Party (Financial Services), Payment Party (Financial Services), Appointment Participant (Health Care), Care Team Member (Health Care), Claim Party (Insurance), Insurer (Insurance), Producer (Insurance), Applicant (Insurance), Client Contact (Professional Services), Booking Party (Travel), Travel Arranger (Travel), Supplier (Travel), Agency (Travel).

## Definition and detail

The capacity in which a Party participates in a context, such as Customer, Supplier, Employee, Provider, Insurer, Patient, Professional, or Account Holder.

Logical attributes: Party Role Identifier; Role Type; Role Status; Effective From; Effective Through.

Rule: a Party is not permanently equated with one role. The same Party may perform several roles concurrently or over time.

### In industries

- **Account Party** (Financial Services): A Party participating in an Account in a stated role. Attributes: Account Party Identifier; Role Type; Role Status; Ownership Percentage; Authority Level; Effective From; Effective Through.
- **Payment Party** (Financial Services): A Party participating in a Payment Order in a specified role. Attributes: Payment Party Identifier; Role Type; Party; Account Reference; Institution Reference; Name and Address Snapshot; Effective Time.
- **Appointment Participant** (Health Care): A Patient, Provider, Related Person, Location, device, interpreter, or other resource expected to participate. Attributes: Participant Identifier; Participant Type; Participation Status; Required Indicator; Response Date.
- **Care Team Member** (Health Care): A Party Role's participation in a Care Team. Attributes: Membership Identifier; Team Role; Membership Status; Effective From; Effective Through; Responsibility.
- **Claim Party** (Insurance): A Party participating in the Claim in a stated role. Attributes: Claim Party Identifier; Role Type; Role Status; Effective From; Effective Through; Representation Reference.
- **Booking Party** (Travel): A Party participating in a Booking in a stated role. Attributes: Booking Party Identifier; Role Type; Role Status; Effective From; Effective Through; Contact Reference.
- **Insurer** (Insurance): The writing company that accepts the risk and issues the Policy; it decides which licenses, filed rates and forms, and statutory reports apply. Attributes: Party Role Identifier; Writing Company Code (in the US, the NAIC company code); Domicile; Licensed Jurisdictions; Effective From; Effective Through.
- **Producer** (Insurance): The agent, broker or agency of record that sells and services Policies and earns commission on them, while licensed for the line in the policy’s jurisdiction and appointed by the writing company. Attributes: Party Role Identifier; Producer Code; Producer Type (agent, broker, agency); License References; Appointment References; Effective From; Effective Through.
- **Applicant** (Insurance): The party applying for insurance; its application answers are the representations underwriting relies on, and it becomes the first named insured when the Policy is bound. Attributes: Party Role Identifier; Application Reference; Effective From; Effective Through.
- **Travel Arranger** (Travel): A person who books and services travel for others (an assistant, a travel coordinator); recorded as booker and contact on the Booking while the Traveler's own name and documents are what the Supplier checks. Attributes: Party Role Identifier; Arranger For (the Travelers or Corporate Account); Authority (book, approve, view); Contact Reference.
- **Supplier** (Travel): A carrier, hotel, rental company, rail, cruise, or tour operator that holds inventory and delivers the service. In air the marketing carrier, operating carrier, and validating carrier are distinct supplier roles. Attributes: Party Role Identifier; Supplier Type; Industry Code (carrier designator and accounting code, property or chain code); Settlement Method.
- **Agency** (Travel): A distributor accredited to sell and issue documents on a Supplier's behalf; it owns the Bookings it creates and reports ticket sales for settlement. Attributes: Party Role Identifier; Accreditation Number; Office Identifiers; Settlement Plan; Accreditation Status.
- **Client Contact** (Professional Services): A person at the Client in a stated capacity (sponsor, invoice recipient, deliverable approver, Change Order signatory); the Engagement names which contacts may accept Deliverables and sign Change Orders. Attributes: Party Role Identifier; Contact Capacity; Client; Acceptance Authority Indicator; Effective From; Effective Through.

## Source terminology

| Source | Term |
|---|---|
| [industry-patterns/cross-industry.md](../../../../industry-patterns/cross-industry.md#party-role) | Party Role |
| [industry-patterns/financial-services.md](../../../../industry-patterns/financial-services.md#agreements-and-accounts) | Account Party |
| [industry-patterns/financial-services.md](../../../../industry-patterns/financial-services.md#payments-clearing-and-settlement) | Payment Party |
| [industry-patterns/health-care.md](../../../../industry-patterns/health-care.md#scheduling-and-access) | Appointment Participant |
| [industry-patterns/health-care.md](../../../../industry-patterns/health-care.md#care-coordination) | Care Team Member |
| [industry-patterns/insurance.md](../../../../industry-patterns/insurance.md#claim-intake) | Claim Party |
| [industry-patterns/travel.md](../../../../industry-patterns/travel.md#itinerary-and-booking) | Booking Party |
| [industry-patterns/travel.md](../../../../industry-patterns/travel.md#travelers-and-customers) | Travel Arranger |
| [industry-patterns/travel.md](../../../../industry-patterns/travel.md#services-schedules-and-availability) | Supplier |
| [industry-patterns/travel.md](../../../../industry-patterns/travel.md#distribution-and-settlement) | Agency |
| [industry-patterns/insurance.md](../../../../industry-patterns/insurance.md#customers-and-parties) | Insurer |
| [industry-patterns/insurance.md](../../../../industry-patterns/insurance.md#customers-and-parties) | Producer |
| [industry-patterns/insurance.md](../../../../industry-patterns/insurance.md#customers-and-parties) | Applicant |
| [industry-patterns/professional-services.md](../../../../industry-patterns/professional-services.md#clients-and-engagements) | Client Contact |

## Relationships

| Source concept | Role | Target concept | Original cardinality | Pattern |
|---|---|---|---|---|
| [Party](party.md) | performs | Party Role | 1:M | [cross-industry](../../../../industry-patterns/cross-industry.md) |
| Party Role | relates to | Party Role | M:M through Party Relationship | [cross-industry](../../../../industry-patterns/cross-industry.md) |
| Party Role | receives | [Assignment](../../work/work-effort/assignment.md) | 1:M | [cross-industry](../../../../industry-patterns/cross-industry.md) |
| [Account](../../accounts/financial-agreement/account.md) | has | Account Party | 1:M | [financial-services](../../../../industry-patterns/financial-services.md) |
| [Payment Order](../../accounts/payment-order/payment-order.md) | has | Payment Party | 1:M | [financial-services](../../../../industry-patterns/financial-services.md) |
| [Appointment](../../scheduling/appointment/appointment.md) | includes | Appointment Participant | 1:M | [health-care](../../../../industry-patterns/health-care.md) |
| [Care Team](../../care/encounter/care-team.md) | contains | Care Team Member | 1:M | [health-care](../../../../industry-patterns/health-care.md) |
| [Claim](../../coverage/coverage/insurance-claim.md) | has | Claim Party | 1:M | [insurance](../../../../industry-patterns/insurance.md) |
| [Booking](../../travel/booking/booking.md) | has | Booking Party | 1:M | [travel](../../../../industry-patterns/travel.md) |
| Producer | earns | [Commission](../../finance/invoice/commission.md) | 1:M | [insurance](../../../../industry-patterns/insurance.md) |
| [Client](customer.md) | has | Client Contact | 1:M | [professional-services](../../../../industry-patterns/professional-services.md) |

## Lifecycle

- **Proposed → Active**: any verification the role type requires is recorded (a customer's credit approval, a supplier's onboarding, a worker's right to work, a patient's registration).
- **Active → Suspended → Active**: the role is paused (a credit hold, a supplier under review) without ending the Party's other roles.
- **Active or Suspended → Ended**: the role ends on a stated date with a reason; terminal for this role.

## Operations

- assign-role
- verify-role
- suspend-role
- end-role

## Integrity rules

1. Every Party Role must reference exactly one Party.
2. A role type that requires verification cannot become Active before the verification is recorded; acts that need the role (an order, a booking, a payment) are refused while it is Proposed or Suspended.
3. A role's effective period lies within the Party's own existence: it cannot start before an organization was formed or continue after a person's death.
4. Ending or suspending one role leaves the Party's other roles unchanged.
