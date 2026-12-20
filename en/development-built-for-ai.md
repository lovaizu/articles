---
id: 5298456
title: "A software development process that might work well with AI"
published: false
description: "Many teams hand AI each task of their usual process, one prompt at a time. I sketch a process built on what AI is like instead: design as code, one loop that AI runs, automatic checks, and views for people."
tags: ai, softwaredevelopment, architecture, softwareengineering
---

On several projects, I've watched teams add AI to the way they already develop software. For each task that a person used to do, there's a prompt that does it instead. A person runs those prompts one at a time and checks each result before moving on. The stages and the deliverables stay as they were. It's conventional development with AI added on top: conventional development + AI.

That still gets the work done. But I don't think conventional development, as it stands, works well with AI. It assumes that people make everything, which takes time and leaves little room to redo work. So the team thinks everything through in design documents first, and each stage hands deliverables that people have finished to the next one.

When AI takes over the tasks inside each stage one by one, people have to catch AI's mistakes in review, before they flow into the next stage. But people find mistakes harder to spot in work they didn't make themselves. Instead of building quality in, the team ends up relying on review to assure it.

Instead, the team can use AI's speed to make, check, and improve the work in many small increments. That should clear design risks sooner than catching AI's mistakes in review. Each time, people check only a small step on top of the last one, so they can follow the work even though they didn't make it. So I've sketched a development process that fits how AI works.

## Work out the process from what AI is like

![Five ways that AI differs from people, each paired with what to prepare for it: SSoT, Evolutionary Design, CI, Living Documentation, and Learning by Doing](images/development-built-for-ai/principles.en.png)

I went through the ways that AI differs from people and asked what to prepare for each. I ended up with the five that this figure shows. Each is an idea that has been around for years.

AI fills in whatever isn't written with guesses. So every assumption goes into the repository: the requirements, the architecture, the development rules, the implementation guide, and the design. People have long filled the gaps in design documents from memory and in conversation. Write those down too, and AI guesses less and asks people less often. This is the idea of a single source of truth (SSoT): each assumption has one authoritative record, and everything else refers to it.

AI can remake its work fast, as often as needed. So rather than settle the design up front, design through integration test becomes one loop, and AI runs it. When a mistake in the design turns up, nobody goes back up the stages to redo the design documents and their review. The loop goes round once more and fixes it. This is the idea of evolutionary design.

In [Is Design Dead?](https://martinfowler.com/articles/designDead.html), Martin Fowler describes evolutionary design as design that grows as the team implements the system. The article is the May 2004 revision of a paper written for his keynote at the XP 2000 conference. Fowler also leaves room for design before code. Here, too, the design stays: it grows inside the loop as the code and the tests grow.

AI can't confirm on its own that what it made is right. So every turn of the loop ends with automatic checks, as the faster the loop turns, the faster mismatches pile up. It's these checks, not AI's speed, that make evolutionary design work. In the same article, Fowler writes, "The fundamental assumption underlying XP is that it is possible to flatten the change curve enough to make evolutionary design work." XP here is Extreme Programming, and the practices that he names for flattening the curve are testing, continuous integration, and refactoring. He also warns that evolutionary design, in its common usage, ends up as "the aggregation of a bunch of ad-hoc tactical decisions," and that these practices are what make it workable.

AI makes more than people can read in full. So a tool draws the work out in forms that people can judge, which I'll call views, and people check the views. This is the idea of living documentation. Cyrille Martraire's [Living Documentation](https://www.informit.com/store/living-documentation-continuous-knowledge-sharing-by-9780134689326) (Addison-Wesley, 2019) argues for documentation that evolves at the same pace as the code. A living diagram, drawn from the code, is one form of it. A tool draws each view from the code every time, so none goes stale.

AI answers whatever you ask it, right away. So I think newcomers don't need to study the design documents and a sample implementation before they start. They can learn by building with AI and asking it as they go. This is the idea of learning by doing.

## A development process that works well with AI

![A development process that works well with AI. People decide the requirements, AI iterates on the design, code, and tests in one repository, and CI checks each turn. People check the work through views that are easy to read, such as working screens and diagrams, and newcomers learn with AI too](images/development-built-for-ai/overview.en.png)

Put the five together, and they make the process in this figure. People decide the requirements. AI iterates on the design, the code, and the tests in the repository, and CI checks each turn. People check the work through views, such as screens that they can run and diagrams. The rest of this section shows how to build the three parts where AI can do the most: the design, the views, and onboarding.

### Write the design so that a machine can check it

Write the design as code, so that a machine can check it. AI can remake its work fast and often. But while the design stays in Markdown documents, a person has to read it again after each remake, which wears people out. Each conventional design document maps to code like this:

- The UI design document becomes screen skeletons: screen code that runs against a mock of the API.
- The API design document becomes OpenAPI.
- The database design document becomes DDL, the SQL statements that define the tables.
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
        "409": { description: "Can't cancel, as the order has shipped" }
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

CI checks the design once it's code. The tools are the ones teams use today: unit tests, E2E tests, static analysis, and architecture tests. What changes is that the design is now among the things they check:

- Generate types from the OpenAPI, and compiling shows where the skeletons or the implementation drift from it.
- Run the SQL against a database built from the DDL, and any table or column name that doesn't match shows up.
- Write the ID of each business rule, such as BR-012 in the example, in the Javadoc and the tests, and CI can list each rule that nothing refers to.

AI gets the results, fixes the work, and starts the next turn of the loop. Nobody has to compare the design documents with the code by hand to find mismatches like these.

These checks reach only as far as types, signatures, and whether the SQL fits the schema, though. Compiling can't tell whether the behavior that the Javadoc describes in prose is right.

### Make the design easy for people to judge

A tool draws the design, now code, out as views, and people check the views. Design written as code is hard for people to read, and there's more of it than they can get through.

- [Swagger UI](https://swagger.io/tools/swagger-ui/) builds pages for the API from the OpenAPI, which people can browse and try out in a browser.
- Sequence diagrams drawn from the code let people judge whether the coupling and cohesion between classes are right.
- Working screens, the screen skeletons running against the API mock, let people judge whether they fit the business.

Anyone who reads SQL can read the SQL. A diagram still shows at a glance which tables it touches, and in what order. Some views have existing tools, and some don't. For the ones that don't, AI can build a tool quickly.

A view doesn't prove that what AI made is right. Its job is to turn a design that's hard to read as code into something that people can judge.

### Newcomers learn by building with AI

Onboarding changes a lot. Until now, newcomers have first studied the design documents and a sample implementation, then asked senior teammates to fill the gaps that nothing wrote down, and only then started building. They can't build while they study, and the people they ask lose time too.

In a process that works well with AI, newcomers clone the repository and build with AI in the same loop as everyone else, from day one. Where they don't understand something, they ask AI why, right there. The assumptions and the rules are in the repository, so newcomers and AI work from the same ones. CI reports what's wrong, and the views show them the whole. Instead of reading everything before building, they learn as they build.

## How it differs from conventional development + AI

![Conventional development + AI compared with development that works well with AI. The roles of people and AI stay the same. Design through integration test merge into one, and what changes is the form of the deliverables and onboarding](images/development-built-for-ai/comparison.en.png)

Rethink conventional development so that AI can work at full strength, and this figure shows how the result differs from simply adding AI.

Write the design as code, and automatic checks reach further. CI reports mismatches, so AI can take the results, fix the work, and keep the loop going. That widens what you can leave to AI.

In turn, people make less of the work themselves, and they risk losing track of what's inside work that they didn't make. But with AI working alongside them, they can ask it about anything they don't understand, right there. And the views show them the whole, so they learn as they build.

The roles of people and AI barely change. Doesn't it seem that just rethinking how the work flows could lower design risk?

## Every mechanism already exists, so you can try this small

Nothing here is a new invention. OpenAPI, DDL, Javadoc, CI, static analysis, Swagger UI, and tools that draw sequence diagrams all existed before AI. The only thing that changes is how they fit together. So you can try this in a small way with what you already have.

## What's left is review and quality assurance

This doesn't settle everything, of course. How do people review the sheer volume of what AI makes? How do you assure quality? You've likely run into both already. I haven't found answers to them yet either. If you have a good idea, I'd love to hear it.

This is still an early idea. I hope it helps when your team works out how to develop with AI.
