---
id: 5298456
title: "Rather than bolt AI onto conventional development, rethink development to make the most of AI"
published: false
description: "Handing each task of the usual stages to AI keeps the old process with AI inside it. I propose building the way of developing from what AI is like: the design as code in one repository, one loop that AI runs, and views for people to approve."
tags: ai, softwaredevelopment, architecture, softwareengineering
---

On several projects, I've watched teams add AI to how they already develop software. For each task that a person used to do, there's a prompt or a slash command that does it instead. A person runs them one at a time and checks each result before moving on. The stages and the deliverables stay as they were. It's conventional development with AI bolted on.

That still gets the work done. But it struck me that AI doesn't fit the conventional way of developing as it stands. So I propose turning it around: start from what AI is like, and build the way of developing on that, so that development makes the most of AI.

Here's where that leads. The design doesn't go away. It's written as code that AI can read, such as OpenAPI, code skeletons with Javadoc, the DDL that defines the database tables, and SQL, and it lives in one repository with everything it rests on. AI runs design through integration test as one loop, and CI checks each turn of it. People see the design through views, such as sequence diagrams, Swagger UI, and working screens. People still instruct and review, as they do today.

## Start from what AI is like

![To make the most of AI: five things AI does, each paired with what to prepare for it, from SSoT and Evolutionary Design to CI and Fitness Functions, Living Documentation, and Learning by Doing](images/development-built-for-ai/principles.en.png)

The five practices on the right aren't a list of my favorite methods. I started from how AI behaves and asked what to prepare for each behavior, and these are where I ended up. The sections that follow take the five rows from the top.

## AI fills gaps with guesses, so write the assumptions and the design in the repository as code

In conventional development, people fill the gaps in the design documents with their own judgment and with conversation. You ask, "In this case it should work like this, right?" and someone answers. Reviews kept up with that pace.

AI doesn't work that way. Where something isn't written, it fills the gap with a plausible guess instead of asking. And because it builds fast, more work piles up on each guess.

So every assumption goes into the repository: the requirements, the architecture, the development rules, the implementation guide, and the design. This is the idea of a single source of truth (SSoT), one place that holds what everyone relies on. When AI isn't sure, there's one place to look.

On top of that, I propose writing the design as code that AI can read. Each conventional design document maps to one of these:

- The UI design document becomes screen skeletons: screen code that runs against a mock of the API.
- The API design document becomes OpenAPI.
- The database design document becomes DDL.
- The detailed design document becomes code skeletons with Javadoc, plus SQL.

Take canceling an order in a made-up order management system. First, the OpenAPI:

```yaml
paths:
  /orders/{orderId}/cancel:
    post:
      operationId: cancelOrder
      summary: Cancel an order (business rule BR-012)
      parameters:
        - name: orderId
          in: path
          required: true
          schema: { type: string }
      responses:
        "200": { description: Canceled }
        "409": { description: Can't cancel, as the order has shipped }
```

What the operation does goes in a code skeleton with Javadoc:

```java
/**
 * Cancels an order.
 * Business rule BR-012: only an order that hasn't shipped can be canceled.
 *
 * 1. Read the order with a row lock (OrderMapper#selectForUpdate)
 * 2. If it has shipped, throw OrderAlreadyShippedException
 * 3. Set its status to CANCELLED (OrderMapper#updateStatus)
 * 4. Release its stock allocation (StockService#release)
 *
 * @param orderId the order ID
 * @throws OrderAlreadyShippedException if the order has shipped
 */
public void cancel(String orderId) {
    throw new UnsupportedOperationException("not implemented yet");
}
```

The SQL that the operation runs is part of the design too:

```sql
-- OrderMapper#updateStatus
UPDATE orders
   SET status = :status, updated_at = CURRENT_TIMESTAMP
 WHERE order_id = :orderId
   AND status <> 'SHIPPED';
```

AI reads this as written and goes straight on to the implementation. And since it's code, a machine can check it, which the third trait below puts to use.

## AI can remake its work fast and often, so improve as you go rather than perfect it first

Conventional development settles the design before implementation starts. When implementation turns up a mistake in the design, the team goes back up the stages, fixes the design documents, and reviews them again. Rework is expensive, so getting it right up front makes sense.

AI remakes its work fast, and it doesn't mind doing it again and again. So I think there's no need to perfect the design first. The design, the code, and the tests can improve together as they go round. Design through integration test becomes one loop, and AI runs it. Instead of going back up the stages, the loop goes round once more.

This is evolutionary design. In [Is Design Dead?](https://martinfowler.com/articles/designDead.html), revised in 2004 from his keynote at XP 2000, Martin Fowler describes it as a design that grows as you implement the system. In the same article he writes, "The fundamental assumption underlying XP is that it is possible to flatten the change curve enough to make evolutionary design work." The practices that make that possible are testing, continuous integration, and refactoring.

XP lowered the cost of change through its practices, so that a design could grow after the fact. AI lowers the cost of remaking from the start. I think that takes the same idea one step further.

Fowler also leaves room for design before code, and so does this approach. The design stays. It moves inside the loop and grows with the code and the tests.

## AI can't guarantee that its own output is right, so check automatically on every turn

AI can't vouch for what it makes. Output that looks right but doesn't match the rest is common, and the faster the loop turns, the faster such mismatches pile up.

So a machine checks the work on every turn of the loop. The tools are the ones teams use today: unit tests, E2E tests, static analysis, and architecture tests. What changes is that the design is now code, so the checks cover the design too:

- Generate types from the OpenAPI, and compiling shows whether the skeletons and the implementation match it.
- Run the SQL against a database built from the DDL, and running it shows any table or column name that doesn't match.
- Write the business rule IDs, such as BR-012 in the example, in the Javadoc and the tests, and CI can list each rule that nothing refers to.

The results go straight back to AI, which fixes the work and starts the next turn. No one has to compare the design documents with the code by hand.

This is close to the idea of a [fitness function](https://www.thoughtworks.com/radar/techniques/architectural-fitness-function). Neal Ford, Rebecca Parsons, and Patrick Kua defined it in their book *Building Evolutionary Architectures* as an objective assessment of an architectural characteristic. It can include existing checks, such as unit tests and metrics, and it aims to preserve architectural characteristics in an automated, continual way. I'm stretching the idea here to also catch, on every turn, where the design and the code disagree.

These checks reach only as far as types, signatures, and whether the SQL fits the schema. Compiling can't tell whether the behavior that the Javadoc describes in prose is right.

## People can't read everything AI makes, so draw the design out as diagrams and screens

Writing the design as code makes it easy for AI to read and lets a machine check it. The price is that it's harder for people to read. And AI makes so much that no one can read all of it anyway.

So I propose drawing the design out of the code in forms that people can see, and having people check and approve the design through them:

- [Swagger UI](https://swagger.io/tools/swagger-ui/) builds pages for the API from the OpenAPI, which people can browse and try out.
- Sequence diagrams drawn from the code let people judge whether the coupling and cohesion between classes are right.
- Working screens, the screen skeletons running against the mock API, let people judge whether they fit the business.

Anyone who reads SQL can read the SQL. A diagram still shows at a glance which tables it touches, and in what order. A tool draws each view from the repository every time, so no view goes stale. Some views have existing tools. For the ones that don't, AI can build a tool quickly.

This is the idea of living documentation. Cyrille Martraire's [Living Documentation](https://www.informit.com/store/living-documentation-continuous-knowledge-sharing-by-9780134689326) (Addison-Wesley, 2019) argues for documentation that evolves at the same pace as the code, and a living diagram, drawn from the code, is one form of it. Martraire uses it to share knowledge. Here it's for people to check and approve the design.

A view isn't proof that what AI made is right. It turns a design that people find hard to read as code into something that they can judge.

## AI can teach while it makes, so newcomers learn by making with AI

Newcomers have usually read the design documents or a sample implementation before they join the work.

AI can explain why it builds something the way it does, while it builds it. So I think a newcomer can clone the repository and learn by making things with AI, in the same loop as everyone else. The assumptions and the rules are in the repository, CI points out what's wrong, and the views show the whole.

## How development changes

![Conventional development plus AI compared with development built for AI. The rows for people and for AI stay the same. Design through integration test merge into one stage, and what changes is the form of the deliverables and how newcomers learn](images/development-built-for-ai/comparison.en.png)

Put the five together, and this is how development changes. The rows for people and for AI read the same in both tables. People instruct and review, and AI creates and reviews. The review criteria and the kinds of automation don't change either.

Only three things change: the form of the design deliverables, design through integration test merging into one stage, and onboarding. The V-model's stages remain. Requirements and system test don't change, and what lies between them becomes one loop.

![Development that makes the most of AI. People decide the requirements, AI iterates on the design, code, and tests in one repository under automatic checks, people review and approve working screens and sequence diagrams, and newcomers learn by making with AI](images/development-built-for-ai/overview.en.png)

None of the five works on its own. Writing the design as code makes it readable for AI and checkable by CI. It also makes the design harder for people to read, and the views make up for that. The speed of remaking turns into productivity only because CI checks every turn. Newcomers can learn inside the loop only because the repository, CI, and the views are all in place. I don't think adding any one of them alone would work.

## Spec-driven development adds steps, and this builds the way of developing

You might be thinking this sounds like spec-driven development, where you write a spec before AI writes the code. Well-known examples are [GitHub Spec Kit](https://github.com/github/spec-kit), [Kiro](https://kiro.dev/docs/specs/), and the [AI-Driven Development Life Cycle (AI-DLC)](https://github.com/awslabs/aidlc-workflows) from AWS.

The two overlap a lot:

- People decide the requirements, written in Markdown.
- The specs live in the same project as the code. Kiro keeps them in `.kiro/specs/`.
- Tests come first. Spec Kit makes that one of its [development principles](https://github.com/github/spec-kit/blob/main/spec-driven.md).
- Work moves in small iterations. Birgitta Böckeler of Thoughtworks [stresses](https://martinfowler.com/articles/exploring-gen-ai/sdd-3-tools.html) how much that matters, in her October 2025 article on spec-driven development tools.

Where they differ is the starting point. Spec-driven development adds steps fitted to AI: spec, plan, and tasks. In Kiro and AI-DLC, a person approves the end of each phase before the next one starts. Rather than adding steps, this approach builds the way of developing itself from what AI is like.

What counts as the source of truth differs too. Spec Kit treats the spec, written in natural language, as the source of truth, and the code as the output generated from it. The Markdown that people read is the master, and AI interprets it. Here, the master is code that AI can read and a machine can check, and the views that people read come from it. Kiro's design.md holds sequence diagrams too, but someone writes those as design before the code exists. The views here come fresh from the code every time.

What people look at differs as well. Böckeler tried spec-driven development tools and wrote of all the Markdown they produce, "I'd rather review code than all these markdown files." Here, people don't read all the Markdown or all the code. They look at the views drawn from it.

This approach has its limit too. As the previous section said, no machine can check the behavior that the Javadoc describes in prose. There, as with the Markdown of spec-driven development, it comes down to review by people and AI.

On December 15, 2026, NTT DATA published an [article in Japanese on a team harness that redesigns the development process](https://zenn.dev/nttdata_tech/articles/6b2aa425b54d10), and it starts from a similar place. Rather than adding AI to the current way of working, it argues for rebuilding the way of developing itself on the premise of AI. It covers how a team runs the work from requirements through high-level design, and it gathers Markdown design documents and records in one repository. This article looks at what comes after: building design through integration test from what AI is like.

## Every mechanism already exists, so you can start small

Nothing here is a new invention. OpenAPI, DDL, Javadoc, CI, static analysis, Swagger UI, and tools that draw sequence diagrams all existed before AI. Only the thinking changes. That's why I believe a team can try this in a small way with tools it already has.

To start, prepare three things. Use them as a starting point when you talk it over with your team:

1. One repository that holds the requirements, the rules, the design, the code, and the tests.
2. A design written as code, with views drawn from it.
3. CI that sends the results of compiling and testing straight back to AI.

This doesn't solve everything. How do people review the sheer volume of what AI makes? How do you assure quality? You've likely run into these already. They're the next problem, and this article leaves them for another time.

This is how I think development should change to make the most of AI. If you try it on your team, or see it differently, I'd like to hear about it.
