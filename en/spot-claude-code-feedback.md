---
id: 5223323
title: "A plugin to review what Claude Code made, right in place"
published: true
description: "I built spot, a Claude Code plugin: you open what Claude Code wrote on a page in your browser, click what catches your eye, and send short feedback right there."
tags: claudecode, ai, codereview, markdown
---

Claude Code writes documents and code for me. I open them on a page in my browser, click what catches my eye, and give feedback right there. I built [spot](https://github.com/lovaizu/ccpm/blob/main/plugins/spot/README.md), a plugin for Claude Code, to work that way.

When I give feedback in the terminal, I first have to spell out which part I mean. The answers line up in one stream, in the order they come. And I can't give feedback while I look at the rendered Markdown or a Mermaid diagram.

Then I learned that a [mod](https://code.claude.com/docs/en/plugins/mods/overview) of Claude Code can show a page in the browser. A mod is a plugin that changes how Claude Code looks and behaves. I thought that giving feedback freely on any file of the repository would make the work easier, so I built spot.

![In the terminal, you spell out which part your feedback is about, and the answers line up in one stream as they come. In spot, you click the part that caught your eye and send feedback, and each answer comes back in a thread beside that part.](images/spot-claude-code-feedback/feedback.en.png)

This article is about using spot. How spot works from the builder's side is in a post that I wrote in Japanese on my company's tech blog: [I tried mods because I wanted to talk with Claude Code in my own web UI](https://developer.mamezou-tech.com/blogs/2026/12/10/ui-agent/). From here on, I show spot the way I use it.

## Skip explaining which part you mean

![On spot's page, README.md opens, clicking a paragraph opens a box beside it, and the feedback "Also say what happens when the folder is left out" starts a thread beside that paragraph.](images/spot-claude-code-feedback/click-feedback.en.gif)

I run `/spot:up` in Claude Code, open the page, and pick a file from the list on the left. When I click what catches my eye, a box for feedback opens right beside it. The file's path and line numbers go into the prompt that reaches Claude Code, so I write only what I want fixed, in a few words. Once I send it, a thread opens beside that part, and Claude Code writes in it right away what it's about to do.

## Send feedback one after another, without waiting

![While Claude Code works, three paragraphs of README.md get feedback one after another, and answers start to come into their threads.](images/spot-claude-code-feedback/rapid-feedback.en.gif)

I click the next part and send feedback without waiting for Claude Code's answer, so going through a whole file takes me little time. Feedback on different files runs at the same time. Feedback on the same file runs one at a time, in the order that I sent it, so the changes never collide. Firing off feedback one after another without waiting feels exhilarating. If I change my mind right after I send something, I press **Stop**, and that work stops.

## Read the answers when it suits you

![Threads that got answers open one by one: Resolve closes two of them, and the third gets a reply.](images/spot-claude-code-feedback/resolve-threads.en.gif)

While I look at other things, Claude Code's answers pile up in the threads beside the parts that I gave feedback on. Each thread shows **Waiting**, **Doing**, or **Done**, so I see which ones Claude Code has finished without opening them. A file that Claude Code fixed shows the change on the page with no reload. So I send all my feedback first and read the answers later. When I want to talk more, I reply in the thread. I clear the finished threads one after another with **Resolve**.

## Back in the terminal, the conversation goes on

![In the terminal, Claude Code answers "What happened to what I asked on the page?" with what I asked on the page and what changed, then adds tests when I ask "Add tests for that behavior too."](images/spot-claude-code-feedback/terminal.en.gif)

A subagent takes each piece of feedback from the page, so none of it breaks into my conversation in the terminal. Still, when I go back to the terminal, Claude Code knows what I asked on the page and what changed, so the conversation picks up where it left off.

## Give feedback on Markdown as it renders

![design.md, written in Japanese, reads in English after Translate, and the feedback "Add the dry-run branch to the diagram too" on its Mermaid diagram gets the diagram redrawn.](images/spot-claude-code-feedback/markdown-translate.en.gif)

Markdown opens rendered, as on GitHub. Anything from a paragraph or a Mermaid diagram down to a single cell of a table takes feedback with a click. A file written in Japanese reads in English when you press **Translate**.

## Give feedback on HTML slides and diagrams as they look

![HTML slides turn with the arrow keys, and after Point, clicking an element of a slide and sending feedback on it gets the slide rewritten.](images/spot-claude-code-feedback/html-point.en.gif)

An HTML file opens as the browser shows it, and slides turn with the arrow keys. Press **Point**, then click an element, and you give feedback on that element. I keep documents and figures in the repository as text, so that Claude Code works on them with ease. Their source doesn't show how they look. So giving feedback on the page as it looks makes my work easy.

## Give feedback on a pull request while you see its changes

![PR in the header lists the changed files, the rendered README shows a rewritten paragraph once with the parts added and removed marked, and feedback on a line of the diff under Source gets an example added to the diff.](images/spot-claude-code-feedback/pr-diff.en.gif)

When I switch to **PR** in the page's header, the page lists the files that the branch's pull request changes. Markdown opens rendered. A rewritten paragraph or heading shows once, not as an old and a new one side by side, and marks show the parts added and the parts removed. **Source** shows the lines of the diff. When I give feedback, Claude Code makes the fix, then commits and pushes it. Feedback on the page doesn't become comments on the pull request. Only the commits with the fixes reach the pull request. I finished spot's own **PR** view this way, giving feedback on its unfinished diff on spot's page.

## A fit for anyone who'd rather not babysit Claude Code

Once I hand Claude Code a good chunk of work, I don't need to watch it in the terminal. I look at the result later and give feedback only on what catches my eye. For that way of working, I find spot the best fit.

spot is still in development. This article is based on version 0.4.0. If it sounds useful, take a look at its [README](https://github.com/lovaizu/ccpm/blob/main/plugins/spot/README.md). I'd welcome your impressions and ideas in the [Issues](https://github.com/lovaizu/ccpm/issues).

I hope this article helps anyone who works with Claude Code.
