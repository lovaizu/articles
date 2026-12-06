---
title: "<title>"
emoji: "<emoji>"
type: "tech"
topics: [<topics>]
published: false
description: "<description>"
tags: <tags>
---

> [!NOTE]
> DELETE_TEMPLATE_COMMENT:
>
> - Front matter: ja.md keeps `title`, `emoji`, `type`, `topics`, and `published`, as Zenn reads
>   them. en.md keeps `title`, `published`, `description`, and `tags`, as dev.to reads them. Each
>   file deletes the keys of the other platform. `published` stays `false` until the owner
>   publishes the article.
> - `<title>`: what the reader takes away for their work, in the words they use and search for, in
>   the article's language.
> - `<emoji>`: one emoji that stands for the subject, which Zenn shows as the article's picture.
> - `<topics>`: up to five of Zenn's topics that the readers follow, each quoted, such as
>   `"ai", "llm"`.
> - `<description>`: one sentence on whom the article is for and what they take away, which dev.to
>   shows on the article's card.
> - `<tags>`: up to four of dev.to's tags that the readers follow, separated by commas, such as
>   `ai, llm`.

`<opening>`

![`<overview alt>`](images/template-overview.png)

> [!NOTE]
> DELETE_TEMPLATE_COMMENT:
>
> - `<opening>`: a short paragraph or two, with no heading of its own, that tell the reader these
>   things:
>   - Whom the article is for, by the work they want done, and what they must already know.
>   - What they can do in their own work once they've read it, naming each point.
>   - What the points rest on, with a link to it.
>   - What a reader might expect that the article doesn't give, where there's such a thing.
> - The figure: the article's own, at `images/overview.<lang>.png`, made from
>   `images/overview.<lang>.svg`, where `<lang>` is `ja` or `en`. It shows every point at once,
>   and how each brings the reader toward their aim. The skeleton here is one such form. Leave it
>   out where the article has one point.
> - `<overview alt>`: what the figure shows, in one phrase, in the article's language.

## `<point>`

`<point sentence>`

![`<point alt>`](images/template-point.png)

`<problem>`

`<evidence>`

`<use>`

> [!NOTE]
> DELETE_TEMPLATE_COMMENT:
>
> - One section for each point that the reader takes away, in the order that each comes after the
>   points it rests on.
> - `<point>`: the point as a short claim, such as `Let a second agent judge the work`.
> - `<point sentence>`: one sentence: what the reader's system does, and what that gives them.
> - The figure: the point's own, at `images/<figure>.<lang>.png`, made from
>   `images/<figure>.<lang>.svg`, where `<figure>` names the point. It shows the structure, the
>   flow, or the contrast that the reader needs to grasp the point, such as the work without the
>   point beside the work with it, as the skeleton here does. Leave it out where one or two
>   sentences carry the point.
> - `<point alt>`: what the figure shows, in one phrase, in the article's language.
> - `<problem>`: a paragraph on what goes wrong in a system like the reader's without the point,
>   why the usual way doesn't stop it, and how the point does.
> - `<evidence>`: a paragraph on where the point works in a real system, with a short excerpt of
>   its code or records as a code block, a quote, or a picture in `images/`, and a link to its
>   source by a URL that names a commit.
> - `<use>`: a paragraph on when the point applies in the reader's own system, what it costs, and
>   the first change that puts it there without the author's product, with a code block where the
>   change is code or a prompt.

## `<closing>`

`<start>`

> [!NOTE]
> DELETE_TEMPLATE_COMMENT:
>
> - `<closing>`: a heading that names the point to start with, in the article's language, such as
>   `Start by letting a second agent judge`.
> - `<start>`: a paragraph on which point to put in first and why, and a link to the source of the
>   whole subject, such as its repository.
