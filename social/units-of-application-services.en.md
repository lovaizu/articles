---
published: false
---

# LinkedIn

## Post

![The figure to attach](../en/images/units-of-application-services/roles.en.png)

In domain-driven design, how do you split your application services? One class per use case, or several use cases in one class?

My take is that either way works, as long as the business rules are gathered in the domain model.

To stop puzzling over the split, set one rule that suits the scale of your system and share it with your team:

- Small system: one class for each context or each main aggregate.
- Large system: one package for each subdomain, split inside as you would a small system.
- So large that you keep debating where a use case belongs: one class for each use case.

What I'd watch far more closely is business rules leaking into application services. Say you write a credit check inside the operation that places an order. The operation that changes an order needs it too, and a later fix to only one of them leaves the two enforcing different rules. No way of splitting prevents that, so see whether the rule can go in an aggregate or a domain service.

What rule does your team use to split application services?

The article: (the URL of the article on dev.to)

#DomainDrivenDesign #SoftwareDesign
