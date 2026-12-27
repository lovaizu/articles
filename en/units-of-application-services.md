---
id: 5382932
title: "A way to stop overthinking how to split application services in DDD"
published: false
description: "One class for each use case, or several use cases in one class? My answer: either works, as long as the domain model holds the business rules. Here's how I'd choose a rule for grouping use cases into classes."
tags: ddd, architecture, softwaredevelopment, softwareengineering
---

In DDD (domain-driven design), an application service is a class that takes a request such as "place an order" from a screen or another client, asks the domain model to do the work, and carries the process through.

Have you ever wondered how to split your application services? Search around, and you'll find designs that split them by use case and designs that group several use cases in one class. Each has good reasons, so I worked out how I'd decide.

My answer: as long as the business rules are gathered in the domain model, it doesn't matter how you split your application services. Set a rule that suits the scale of your system, and you can stop puzzling over the split. What I watch much more closely is business rules leaking into application services.

## The parts of DDD that matter here

Here's DDD as I understand it, cut down to the essentials. For an accurate, complete picture, read a book on it. If it's your first, I think Vlad Khononov's [Learning Domain-Driven Design](https://www.oreilly.com/library/view/learning-domain-driven-design/9781098100124/) is an easy one to follow.

![Strategic design sets subdomains and bounded contexts, and tactical design builds aggregates and the domain services that use them. In a wholesaler example, a credit check in order intake, part of sales, uses the order and the customer](images/units-of-application-services/design.en.png)

DDD divides design into strategic design and tactical design.

Strategic design rests mainly on two ideas:

- Subdomain: one slice of what the business does. Subdomains often fall into three types:
  - Core (core domain): what sets the business apart from competitors and gives it its edge
  - Supporting: needed by the business, but doesn't set it apart, such as master data maintenance
  - Generic: an area where widely used solutions already exist
- Bounded context (or just context): the boundary within which a word such as "customer" means exactly one thing. Order intake and shipping, for example, are separate contexts
  - You draw that boundary based on things such as which team builds it and which part of the app uses it

Tactical design is where you decide how to implement the business rules. This article covers the case where you implement them as a [domain model](https://martinfowler.com/eaaCatalog/domainModel.html), which describes the business in its own language. A domain model suits areas where business rules tend to grow complex, such as the core domain.

In a domain model, you assign the business rules to aggregates and domain services:

- Aggregate: a cluster of related objects. It owns the rules that it can check using only what's inside it.
- Domain service: owns the rules that don't sit naturally in any single aggregate, such as a rule that spans several aggregates.

## What DDD aims for, as I read it

A system grows bigger and more complex with each feature. Before long, even a small fix means a long hunt for everything it might affect, and the system can't keep up when the business wants to change. The system that was meant to support the business's growth ends up holding it back.

As I see it, DDD aims to turn the system into something that drives the business forward. To get there, domain experts and developers talk in the same language, mostly about the core domain, and update the domain model as their understanding of the business deepens. A system built that way looks like this.

![A domain model that expresses business rules in code as they are, used by application services that workflows call. The workflows are kept apart from the domain model](images/units-of-application-services/aim.en.png)

Two things in this figure matter:

- Business rules in code as they are: when a rule changes, it's easy to tell which code to change
- Workflows kept apart from the domain model: you can change a workflow at any time, and it's easier to add a new kind of UI, such as a chat with AI

When both business rules and workflows are easy to change, you can try an improvement right away, and the business can keep improving in quick cycles. A system that spurs improvement like that is what I mean by one that drives the business.

## Splitting application services

An application service connects requests from screens and other clients to the domain model. That's what makes the model usable in real work. The service handles only the workflow and leaves the business rules to the domain model.

![Web, mobile, command-line, and AI agent clients use the domain model through application services. The application services carry the process through, and the domain services and the aggregates that they use hold the business rules](images/units-of-application-services/roles.en.png)

So how should you split application services? Here are the two designs side by side.

| Design | Pros | Cons |
| --- | --- | --- |
| Split classes by use case | The class name alone says what it does | More classes |
| Group use cases in one class | Related use cases sit in one place | The class grows large |

Does it matter which one you pick? I don't think it does. If the domain model implements the business rules correctly, those rules hold either way. So in my view, any way of splitting application services works.

That's because you're free to split application services however suits the developers. The domain model takes its shape from the business rules. Application services come at it from the other direction: the workflows and the UI determine which use cases you need. You can then put each use case in whichever class makes development easiest.

Ease of development here means mainly two things:

- Findability: you can tell right away which class holds the use case you want
- Consistency: every class follows the same rule

For findability and consistency, which split you pick matters less than whether your team shares one rule for splitting and naming, one that makes use cases easy to find.

Look at the cons again with that in mind:

- More classes: with consistent names, you find the class you're after quickly
- A large class: if you've agreed on what goes into each class, it holds only related use cases, so it's still easy to get an overview

If you still end up with too many classes, or classes that are too large, revisit the split to match the scale of your system. With a rule in place, use cases stay easy to find and classes stay consistent, so I see no problem with either design.

## Choosing what to split by

So what should you split by? I like to pick something that design or development has already settled. These are the candidates:

- From DDD design: subdomain, context, aggregate, domain service
- From the caller's side: use case
- From the development side: feature

Choose among them based on the scale of the system:

- Small system: one class for each context or each main aggregate
- Large system: one package for each subdomain, split inside as you would a small system

If the system has grown so large that picking out the main aggregates is a chore, or you keep debating which class a use case belongs in, make one class for each use case.

Once you've settled the split, naming is just a matter of reusing names you already have. Take canceling an order in the sales subdomain.

| Scale | Split by | Package | Class and method |
| --- | --- | --- | --- |
| Small | Main aggregate | None | `OrderService.cancel` |
| Large | Main aggregate | `sales` | `OrderService.cancel` |
| Large, and hard to assign | Use case | `sales` | `CancelOrder.execute` |

I doubt that agonizing over each name and boundary does much for the project as a whole, so I set a rule first and leave nothing to debate.

## Watch for business rules leaking into application services

I'd worry about this far more than about the split. Say you write the credit check inside the operation that places an order. The operation that changes an order then needs the same check. Later you fix only one of them, and now the two operations enforce different rules. No way of splitting application services prevents this, so check whether the rule can go in an aggregate or a domain service.

Here, a domain service is the answer. The credit check spans two aggregates, the order and the customer, so put it there and use it from both operations.

Business rules can also hide in the sequence of steps. A sequence that the business insists on, such as "don't ship before approval," is a business rule, not part of the workflow. If separate aggregates handle order approval and shipping, a domain service enforces this sequence too.

## What's your rule?

This is how I think about it, not the one right answer. I'm sure plenty of teams do well with a different split. I'd love to hear your rule. I hope this helps the next time you're weighing how to split your application services.

Responding quickly to business change also depends on your development process. I sketched one that makes good use of AI in [A software development process that might work well with AI](https://dev.to/kiyohome/a-software-development-process-that-might-work-well-with-ai-390l). Take a look if you like.
