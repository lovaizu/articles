# `CLAUDE.md`

This file records the operating conventions for this repository. Follow it when creating, editing, or organizing content here.

## Setting up a worktree

Run `./setup.sh` first in a new worktree, so that the work starts with the tools that it needs.

## Project positioning

This repository is a publishing base for the owner's personal output, and its scope is small-scale outputs such as articles. Larger deliverables, such as applications, belong in their own separate projects, not in this repository.

## Purpose

This repository exists to help the owner get freelance work under their own name ("ByName"). It serves as the publishing/output base for that goal:

- Content is published in **English** to reach a global audience.
- Content is published in **Japanese** to reach a domestic audience in Japan.

## Distribution targets and language policy

- **Zenn** is the canonical distribution platform for Japanese content.
- **dev.to** is the canonical distribution platform for English content.
- Japanese and English versions of an article are treated as separate content, not as translations of one another that need a shared canonical, so no canonical conflict arises between the Japanese and English versions.
- You need to consider canonical URLs only when an article is cross-posted to additional platforms in the *same* language beyond its canonical one: for example, when the same English article is posted to more than one English-language platform.

Each article on Zenn sets `emoji: "🍷"`, a glass of wine that the owner loves, in its front matter, so that readers know the owner's articles by it in a list. Few articles on Zenn use it.

## Article design

Most of the effort on an article goes into its design, before its text. Before any story, structure, or title, the maker first aligns with the author on the subject: it draws out what the author thinks and feels about it, puts that into words for the author with all it knows of the field, and confirms those words with the author. An author often can't put their thinking into words alone, and a story or a title built on the maker's own reading of the subject misses it. From that agreed thinking, the maker understands the subject as a whole. As part of that, it researches the best practices of the field and similar articles and ways of thinking so as not to reinvent them, and uses each one that fits as it stands, such as spec-driven development or AI-DLC in place of a method of the article's own. Only then does it settle, from the author's agreed thinking and from that research, the thinking that the article carries, so that a fitting known method shapes it from the start, and the article isn't designed on a thinking that turns out to be a known method. Where the research overlaps the author's agreed thinking, the maker shows the author the thinking settled anew and designs nothing from it until the author agrees, as an author who first meets it in the Japanese draft has the draft rewritten. Where the research doesn't overlap, the maker asks the author nothing more, so that such an article costs them no more of their time. An article's message comes only from that understanding, and an article that only describes its subject's parts gives its reader nothing that the subject's own pages don't. The article doesn't compare itself with what the research found, as readers don't want to read comparisons. Only where the article takes on a head-on rival, which its reader would otherwise use for the same work, does it compare, as that reader arrives asking which of the two to use, and there it says where it differs and why. The conditions that the understanding and the research meet stand in the article best practice, `.rn/best-practices/article/best-practice.json`.

## Titles

The title of an article says what the article gives its reader, with no lead of a name and a colon, such as `rn:`. Readers meet the title before they know the name, so the lead gives them nothing to go on, and it takes the first words that they read. The article best practice, `.rn/best-practices/article/best-practice.json`, holds the other conditions of a good title.

## Directory structure

One slug, a short form of the title of an article, names each of its files, so that each file shows which article it belongs to. For example, the slug of 「Gitのコミットを小さく保つ3つの習慣」 is `small-git-commits`. Zenn takes a slug of 12 to 50 characters of `a-z`, `0-9`, `-`, and `_`. The files of an article lie where each platform reads them:

- `articles/<slug>.md` holds the Japanese article, and `images/<slug>/` its figures and GIFs, as the GitHub integration of Zenn reads `articles/` and `images/` alone, and deploys each file there.
- `en/<slug>.md` holds the English article, and `en/images/<slug>/` its figures and GIFs, which the workflow `dev.to` sends.
- `social/<slug>.ja.md` holds the Japanese post of the article, and `social/<slug>.en.md` its English post, so that each language's check reads each file whole, with no comment that turns a check off.
- `figures/<slug>/` holds the SVG file of each figure, apart from `images/`, as Zenn takes only PNG, JPEG, GIF, and WebP files there.

A `published` flag in the front matter of each article tracks its state: draft or published. The place of a file doesn't encode it.

Example directory tree:

```
(repository root)/
├── articles/
│   └── my-first-article.md
├── images/
│   └── my-first-article/
│       └── flow.ja.png
├── en/
│   ├── my-first-article.md
│   └── images/
│       └── my-first-article/
│           └── flow.en.png
├── figures/
│   └── my-first-article/
│       ├── flow.ja.svg
│       └── flow.en.svg
└── social/
    ├── my-first-article.ja.md
    └── my-first-article.en.md
```

## Figures

An article tells what it can by its figures, and its text tells only what the figures don't. Readers take in a figure at a glance, and few of them want to read long text.

- Draw each figure as an SVG file in `figures/<slug>/`, so that the place and the order of each element follow the intent of the figure. Mermaid lays out the elements by itself, and it can't draw as much as SVG can.
- Each figure has a Japanese SVG file and an English SVG file, as the text in a figure is in the language of its article. Name them by the figure and the language, such as `flow.ja.svg` and `flow.en.svg`. The English one waits for the owner's agreement to the Japanese article, as Per-article deliverable set says.
- Each SVG file has a PNG file of the same name in the `images/` of its article, which the article uses. The Japanese article refers to it by the absolute path `/images/<slug>/<name>.ja.png`, as Zenn asks. Zenn doesn't take an SVG image, and dev.to turns an SVG image into a raster image, so each platform gets a PNG file.
- Commit each SVG file with its PNG file made from it, so that each commit holds the two files as they match. The PNG file is ready for the editor of each platform, and the repository keeps the figure that each platform shows. The job `png` of `lefthook-repo.yml` makes and stages the PNG file of each staged SVG file before each commit.
- Give each figure a background of its own, so that it reads on a light page and on a dark page alike. A PNG file doesn't follow the theme of the page.

## Per-article deliverable set

The maker makes the English article, the English SVG file of each figure, and the posts of an article only after the owner agrees to its finished Japanese article. Each of them carries the thinking and the facts of the Japanese article, so a maker who made them before then would make each change to the Japanese article again in each of them.

Each article has these files:

- `articles/<slug>.md` holds the Japanese article body, and `en/<slug>.md` holds the English article body. See Writing-language policy.
- `social/<slug>.ja.md` and `social/<slug>.en.md` hold the social post copy for these platforms, in the same conversational tone as the article:
  - X (Twitter) gets a Japanese post in `social/<slug>.ja.md`, which links to the Zenn article. It holds the post, the link, and 1–2 hashtags. Many engineers in Japan read X, and one language for each platform keeps each post whole for its readers.
  - LinkedIn gets, in `social/<slug>.en.md`, an English-language post, a link, and 1–2 hashtags. LinkedIn says that hashtags help viewers see what a post is about, not that they widen its reach, so only the hashtags that name the subject go in.

  Readers meet each post among many in a feed, and don't open each link there. So a post says what its article holds, asks its readers something that they can answer from their own work, and carries the link in its body. It asks only once: where it opens with a question, it doesn't ask again at its end, as readers would meet the same question twice:

  - On X, the post says that the owner wrote the article, gives its gist in a sentence or two, and asks. [MinoDriven](https://qiita.com/MinoDriven/items/6718b5e70e3fb321ff9b), an author on DDD, advises saying that you wrote the article and giving its gist. The question invites replies, and [the code that X publishes](https://github.com/xai-org/x-algorithm) weighs a predicted reply at 5 and a quote at 7 against 0.708 for a like (`home-mixer/params/param.rs`, read on 2026-12-29).
  - On LinkedIn, the post opens with the trouble that its readers know, gives the main points of the article, and asks. It leaves the examples to the article, as they make the post long without adding a point. The points make it of use to one who never opens the article, which is common advice with no data found behind it. The link stays out of the comments, as [MagicPost](https://magicpost.in/blog/linkedin-external-links-reach), a vendor, measured no difference in reach between a link in the first comment and one in the post.

  Each post answers three questions for the readers of its platform:

  - Do its readers see that it's for them? Its first sentence names the trouble that they know, or what they gain, in their own words. On X they're engineers in Japan who use the tools of the article. On LinkedIn they're engineers around the world and the people who hire them, who judge the owner's work by the post.
  - Does the card of its article show? A post attaches no image, so that the card that X or LinkedIn makes from the link of the article shows, as a figure drawn for the article has little impact in a feed. The exception is an image with great impact, such as a GIF of a tool in use, which the file of the post names. The owner chose the card knowing that it has a cost on LinkedIn. MagicPost measured about 35% less reach where the preview card of a link is the only visual, against about 3% less for a URL in a post with an image or text. No official source of LinkedIn gives such figures, or says whether it plays an uploaded GIF, so check the preview of a post with a GIF before it goes out.
  - Does its length suit its platform? The post on X fits in one post of 280 characters, where [X counts](https://docs.x.com/fundamentals/counting-characters) each Japanese character as 2, and each URL as 23. With its link and two hashtags, it holds about 110 Japanese characters. The post on LinkedIn puts its point in its first lines, as LinkedIn shows only the first lines of a long post until its reader opens the rest. It may run longer than the post on X, to about 150 words. [MagicPost](https://magicpost.in/blog/how-long-should-a-linkedin-post-be) counted more likes and comments on longer posts, such as a median of 28 likes at 150 to 199 words against 19 under 25 words, which doesn't show that the length brought them.

  Each post takes the tone that its readers expect on its platform, as the Writing-language policy sets for each article. On X, it speaks in the plain, casual first person of an engineer in Japan, with no hype. On LinkedIn, the owner speaks plainly and with confidence in the first person.

## Publishing flow

The markdown files in this repository are the single source of truth, and the merge of the pull request of an article publishes it on both platforms, so that what each platform shows is what the repository holds:

- Zenn deploys each article in `articles/` on each push to `main`, through its GitHub integration with this repository, and shows it once its front matter says `published: true`. The integration deploys a pull request too, as a draft that only the owner sees on Zenn.
- The workflow `dev.to` runs `scripts/devto.mjs`. The pull request of an article makes its draft on dev.to and commits the `id` that dev.to gives it to the front matter, so that each later run updates the same article. Pull that commit before the next push, or the push is refused. Each push to `main` updates on dev.to each article that it changed, text or figures, and each article that says `published: true` while dev.to holds it unpublished, with `published` of its front matter. Its key is the secret `DEVTO_API_KEY` of the repository.
- The English article refers to each figure by a path relative to itself, such as `images/<slug>/flow.en.png`, which `scripts/devto.mjs` makes a URL on GitHub, as dev.to takes no image by its API.
- An article stays `published: false` while its pull request is open, so that the owner checks both drafts. The last commit before the merge sets `published: true` in both articles.
- The posts of `social/` go out by hand once the articles are out, with the URL of each article in place of its placeholder.

## Writing-language policy

Public articles that a human reviews are each written as an original in their own language:

- The Japanese version (`articles/<slug>.md`) is written natively in Japanese.
- The English version (`en/<slug>.md`) is written natively in English.

Neither version is a translation of the other. Each holds the same thinking and facts, and fits the culture of its readers in tone, such as a humble close in Japanese, and a plain, confident close with no self-deprecation in English. Neither exaggerates.

Before an article goes to the owner for review, its text is refactored by the best practice `refactor-doc` of rn, which keeps only the commas that a sentence needs, words each sentence as its readers do, and builds it so that it reads from the top with no going back. The owner otherwise spends each review on these, and asks for them on every article.

## License

The repository is public, drafts included, as the way that each article is made shows the owner's work too. A license lets others reuse what it shows, which carries the owner's name with each reuse:

- The text of the articles is licensed under **CC BY 4.0** (see `LICENSE`).
- The code, both the code blocks in the articles and the code files of the repository, is licensed under the **MIT License** (see `LICENSE-CODE`), as Creative Commons advises against its licenses for software.
