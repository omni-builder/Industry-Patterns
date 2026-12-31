# MDE Industry Pattern Anatomy

An industry pattern is one self-contained page describing one kind of business, by capability. Why it is organized this way is in [Industry Model Architecture](docs/industry-model-architecture.md). [Equipment and Field Service](industry-patterns/equipment-service.md) is the example to follow.

## Sections, in order

| Section | What it holds |
|---|---|
| When to use | How to recognize the business; what the pattern does not cover |
| How the business works | The flow from start to end, in one line and a short overview |
| Levels | When to choose Simple, Standard, or Enterprise |
| Roles | Who takes part |
| Capabilities | A summary table (capability, level, what the business does, main entities), then one section each |
| Rules across capabilities | Only the rules that belong to no single capability |
| First slice | The use cases to specify and build first |
| Modeling guidance | What to keep separate |
| Anti-patterns | The mistakes to avoid |
| Concepts applications typically add | What this business may need that is neither in the model nor in a capability above |

## A capability section

1. What the business does here, in a sentence or two.
2. **Business functions** it answers to, from the [canonical list](business-functions/functions.md).
3. The **entity table**: `Entity | Level | What it is | Canonical concept`.
4. Relationships, lifecycles, rules and events.
5. Use cases, written or candidate.
6. **Questions**, each with a **Default:** the work can go on with.

A part with nothing to say is left out.

## Rules for a page

- **Every entity has one level**, Simple, Standard or Enterprise, and appears in one entity table. A capability's level is the lowest among its entities.
- **Nothing depends on a higher level.** A lower level must work without the entities above it. A relationship, lifecycle, rule or event that names an entity applies from that entity's level; when that leaves the lower level without something it needs, the Levels section says what does the job there.
- **An entity is defined once.** If the model does not carry it, its canonical column says *Not in the model* and names what it specializes; it is not repeated under *Concepts applications typically add*.
- **Rules and lifecycles are stated, not only linked.** The link is for more detail.
- **Links go to the canonical concept**, whose definition stays in `model/`. The page says how this business uses it.
- **Register it:** a line in the [catalog](catalog.md), and its bindings in [model.json](model/model.json), where `section` is the capability.

## Current coverage

Every industry has a first vertical slice of use cases, from demand to money, in the subject that owns the work: [Health Care](model/subjects/care/use-cases/README.md) (with capabilities, roles, rules and workflows), [Insurance](model/subjects/coverage/use-cases/README.md), [Financial Services](model/subjects/accounts/use-cases/README.md), [Manufacturing](model/subjects/production/use-cases/README.md), [Equipment Service](model/subjects/work/use-cases/README.md), [Crane Rental](model/subjects/agreement/use-cases/README.md), [Telecommunications](model/subjects/network/use-cases/README.md), [E-Commerce](model/subjects/request/use-cases/README.md), [Travel](model/subjects/travel/use-cases/README.md), [Professional Services](model/subjects/agreement/use-cases/README.md) and [Wholesale and Distribution](industry-patterns/wholesale-distribution.md#first-slice) (across [orders](model/subjects/request/use-cases/README.md), [fulfillment](model/subjects/fulfillment/use-cases/README.md), [billing](model/subjects/finance/use-cases/README.md) and [inventory](model/subjects/resource/use-cases/README.md)). Each step that makes a business decision invokes a canonical operation, which the validator checks.

A slice is not a complete specification. Each guide names the use cases and concepts it does not yet cover; relationships marked `review` remain open questions for the application.
