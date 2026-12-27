# MDE Industry Pattern Anatomy

An industry pattern is a selection guide for the [canonical business model](model/README.md).

## Industry guide responsibilities

1. Business context, scope, motivation, and value.
2. Simple, Standard, and Enterprise selection guidance where applicable.
3. Links to canonical subjects, entities, and business behavior.
4. Explanation of how selected concepts work together in the industry.
5. Modeling questions, suggested choices, and unresolved business decisions.
6. Pitfalls and semantic distinctions to preserve.
7. Coverage gaps and candidate expansions.

## Canonical model responsibilities

Definitions of entities, relationships, operations, states, events, roles, rules, capabilities, use cases, and workflows belong in `model/`. Structural concepts follow Subject → Entity. Reusable requirements sit beside the entity folders in the owning subject, referencing the same canonical entities.

Use cases follow the behavioral contract:

**Trigger → Preconditions → Input → Context → Steps → Outcome → Output → Postconditions**

Rules govern business operations. Use cases coordinate those operations; workflows sequence business activities and outcomes across use cases. Cross-domain behavior has one owner and references other domains without copying them.

## Application responsibilities

The actual application records its selections, specialized requirements, policy decisions, architecture, technologies, interfaces, UI, physical design, deployment, and executable tests. These decisions are not prescribed by an industry guide or by a separate reusable application architecture.

## Current coverage

Every industry guide links each concept it uses to its canonical page, says in a line or two how the industry uses it, gives every modeling question a default, and lists what applications typically add. The industry's rules, lifecycles and operations sit on the concept pages they govern; each `behavior/` page is an overview that links to them.

Every industry has a first vertical slice of use cases, from demand to money, in the subject that owns the work: [Health Care](model/subjects/care/use-cases/README.md) (with capabilities, roles, rules and workflows), [Insurance](model/subjects/coverage/use-cases/README.md), [Financial Services](model/subjects/accounts/use-cases/README.md), [Manufacturing](model/subjects/production/use-cases/README.md), [Equipment Service](model/subjects/work/use-cases/README.md), [Crane Rental](model/subjects/agreement/use-cases/README.md), [Telecommunications](model/subjects/network/use-cases/README.md), [E-Commerce](model/subjects/request/use-cases/README.md), [Travel](model/subjects/travel/use-cases/README.md), [Professional Services](model/subjects/agreement/use-cases/README.md) and [Wholesale and Distribution](industry-patterns/wholesale-distribution.md#candidate-capabilities-and-use-cases) (across [orders](model/subjects/request/use-cases/README.md), [fulfillment](model/subjects/fulfillment/use-cases/README.md), [billing](model/subjects/finance/use-cases/README.md) and [inventory](model/subjects/resource/use-cases/README.md)). Each step that makes a business decision invokes a canonical operation, which the validator checks.

A slice is not a complete specification. Each guide names the use cases and concepts it does not yet cover; relationships marked `review` remain open questions for the application.
