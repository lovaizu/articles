---
id: 5221221
title: "Right now: what I ask of AI on my team"
published: false
description: "Five well-known ideas that I hold to so that work reaches its goal by the shortest path, and how I spell each of them out for AI in Claude Code."
tags: ai, claudecode, productivity, softwareengineering
---

AI knows far more than any one engineer. What it's less good at, in my experience, is planning work and working back from the goal. It handles the task in front of it well, but it sees only a narrow part of the work, so the results tend to come out fragmented: each part fine, the whole not adding up.

I want to build products, but I have no team I click with and no money. Today, though, I can make AI my teammates and build a team at low cost. That's a rare chance. And AI takes any amount of feedback and keeps going. In its shoes, I'd have given up long ago.

So I want AI on my development team, not as a subordinate who waits for orders but as a teammate on equal footing. My part is to give the goal and intent and to make the decisions. The rest, I want done without babysitting.

Working with Claude Code, I've come to see what I want from a teammate. Here are five things that I value, all for reaching the goal by the shortest path. What I want is the same whether the teammate is a person or AI. But AI needs spelled out what a person would infer, so for each one I also show how I spell it out for AI.

1. Add the vital few, cut the trivial many
2. Take time over the first build
3. Move fast after the first build
4. Put the goal before the steps
5. Deliver value first, tidy up after

None of these is new. Each comes from people who worked it out before me. What I've done is put them together. But knowing them and holding to them in day-to-day work are two different things.

## Add the vital few, cut the trivial many

![Diagram where 20% of the effort brings 80% of the value](images/right-now-ai-team/pareto.en.png)

This comes from the [Pareto principle](https://en.wikipedia.org/wiki/Pareto_principle): in many cases, roughly 80% of the results come from 20% of the causes.

It began with the economist Vilfredo Pareto, who showed how unevenly wealth was spread. Joseph Juran, in quality management, saw the same skew in quality problems, named it after Pareto, and spread it. The phrase "the vital few and the trivial many" is Juran's too ([The Non-Pareto Principle; Mea Culpa](https://www.juran.com/wp-content/uploads/2021/03/The-Non-Pareto-Principle-1974.pdf)).

Left alone, the trivial many keep piling up in any project: a feature just in case, a setting that no one may use, docs that no one reads. Each has a good reason on its own. Juran himself later renamed "the trivial many" as "the useful many." As the name says, each of them is of some use. So if I judge by whether a thing has a reason, I can cut nothing.

Instead, I ask one question: "Without this, would the people who use it fail to reach their goal?" If they'd reach it anyway, I cut it. If I'm not sure, I cut it too. If cutting it hurts, I put it back, with a note of what went wrong without it.

I use the same question when I add. I don't build everything up front. I build something that works with the vital few alone, use it, and add what turns out to be missing, one piece at a time. That's [Gall's law](https://en.wikipedia.org/wiki/John_Gall_(author)#Gall%27s_law), from John Gall's 1975 book *General Systemantics*: a complex system that works is invariably found to have evolved from a simple system that worked.

AI adds as much as I ask for, and gives a plausible reason for each addition. Once, it built far more than I'd asked for, yet dropped requests that I'd named as important. A person would infer that what I named myself matters most. So I spell this question out for AI, and I tell it that what I named matters.

## Take time over the first build

![Diagram where a first error in the base design means that the screens, tests, and docs built on it are redone](images/right-now-ai-team/rework.en.png)

Point 3 of W. Edwards Deming's 14 points for management reads: "Cease dependence on inspection to achieve quality. Eliminate the need for inspection on a mass basis by building quality into the product in the first place" ([The W. Edwards Deming Institute](https://deming.org/explore/fourteen-points/)).

When the first thing that you build has an error, everything built on top of it has to be redone. So I put in the effort before the building starts: the requester and the builder agree on the criteria that the work has to meet.

Then someone other than the builder reviews the work against the same criteria, because builders rarely catch their own errors. I don't either. But that review is only insurance. Cut corners on the first build because someone checks it later, and you're back to what Deming warned against: keeping quality up by inspection. For AI, I write the criteria down before the building starts, as a best practice for that kind of work, and a different AI from the one that built the work reviews it against the same criteria.

## Move fast after the first build

![Diagram that compares waiting for perfect and shipping once with shipping early and often and fixing each next release from what users say](images/right-now-ai-team/release.en.png)

This is what open source calls [Release early, release often](https://en.wikipedia.org/wiki/Release_early,_release_often). Eric S. Raymond spread it in his 1997 essay *The Cathedral and the Bazaar*, as the way that Linux was developed: ship early and often, and improve from what users say. To ship often, each improvement has to be fast.

That may look like the opposite of the previous principle, but taking your time and chasing perfection are different things. I spend effort on the first build because everything else is built on top of it. Once it meets the criteria, I don't chase perfect. From there, I fix in small, fast steps. If each improvement took the effort of the first build, each release would come late, and I couldn't act on what users say. Because I took time over the first build, I can fix fast with confidence.

I have AI review the first build twice at most. Each time AI reviews, it finds something new to fix. If I acted on every finding, it would never end. After two reviews, I call the first build done. From then on, AI fixes the remaining findings that affect the goal one by one, each fast.

## Put the goal before the steps

![Diagram where something unexpected blocks the steps, and knowing the goal and intent lets you take another way to the goal](images/right-now-ai-team/intent.en.png)

Militaries use a style of command called [mission command](https://en.wikipedia.org/wiki/Mission-type_tactics). A commander gives the goal and intent and leaves the how to their subordinates, so that when orders no longer fit the situation, the subordinates can act on the intent by themselves. That isn't license to do as they like: they still follow the intent.

Written steps have the same limit as orders: they work only in the situations that their writer pictured. That doesn't make steps useless. But when the steps and the goal part ways, I want the goal to win. For that, the requester has to give the goal and intent, and that's the requester's job, which means mine.

AI tries to follow written steps exactly as written. I once wrote my instructions for AI as steps. Another AI then pointed out that, read to the letter, my instructions allowed ways of working that missed the goal. I hadn't noticed.

Since then, I give AI the goal and intent, not steps. That's where "give the goal and intent" near the start of this article comes from. It also means that if I want to hand work over, I first have to put the goal and intent into words properly.

## Deliver value first, tidy up after

![Diagram of a staircase that climbs from make it work to make it right to make it fast](images/right-now-ai-team/make-it-work.en.png)

This is [Make it work, make it right, make it fast](https://wiki.c2.com/?MakeItWorkMakeItRightMakeItFast), words attributed to Kent Beck: first make it work, then make it right, and last make it fast.

The second step, right, can be read in several ways, and I read it as tidying up. What I hold to most is the order of the first two steps. First, make it work, which delivers value to the people who use it. Tidy up after that. If you tidy before the valuable part has settled, you redo the tidying each time that part changes.

To deliver value, I rely on a best practice for each kind of work. For example, the best practice for a README aims for a first-time reader to judge from the README alone whether the project fits their work, and to start using it without help. It comes with criteria, such as "say up front what it does and whom it's for" and "someone with nothing set up can install it and see it work from the README alone." That's far more reliable than working it all out from scratch myself.

When AI reviews the work, errors that affect the goal come back mixed with other findings, all with the same weight. So I fix them at different times. I fix errors that affect the goal right away. The rest is about how easy the work is to read or to change, which is tidying up, so I fix all of it together at the end.

## Reaching the goal by the shortest path

The title's "Right now" is my name for all five: get to the goal by the shortest path.

I wanted my AI teammates to value these five too, so I built a plugin for Claude Code. Its name, rn, is short for Right now.

rn builds on Teresa Torres's [Opportunity Solution Tree (OST)](https://www.producttalk.org/opportunity-solution-trees/). An OST puts the outcome that you aim for at the root, and branches out from it into the needs of the people whom you serve, then into solutions. rn puts the goal of the people who use the work at the root and hangs everything that it makes on this tree. It decides there whether each piece is needed.

Here's how the five fit into the structure of rn:

![Diagram of how the five principles map to the structure of rn](images/right-now-ai-team/rn.en.png)

If you're curious, start with the [README](https://github.com/lovaizu/ccpm/blob/main/plugins/rn/README.md), which explains each role in the figure. rn ships from ccpm, my marketplace of Claude Code plugins. Give rn a try, and tell me how it went in an [issue](https://github.com/lovaizu/ccpm/issues), most of all what didn't work.
