# `CLAUDE.md`

This file records the operating conventions for this repository. Follow it when creating, editing, or organizing content here.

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

## Directory structure

- Each article gets its own directory, named `YYYYMMDD-slug`, which is a date prefix plus a title slug. For example, `20260707-my-first-article`.
- Article directories live directly at the repository root, not nested under an `articles/` subdirectory. The repository itself is already named `articles`, so it uses no extra `articles/` subfolder.
- The Japanese and English versions of an article live together in the same directory, not split into separate language directories.
- Each article directory contains three files, `ja.md`, `en.md`, and `social.md`, and an `images/` directory for the figures of the article.
- A `published` flag in each file's front matter tracks its state: draft or published. Files are never moved between draft and published directories. The directory location doesn't encode publication state.

Example directory tree:

```
(repository root)/
├── 20260707-my-first-article/
│   ├── ja.md
│   ├── en.md
│   ├── social.md
│   └── images/
│       ├── flow.ja.svg
│       ├── flow.ja.png
│       ├── flow.en.svg
│       └── flow.en.png
└── 20260710-another-article/
    ├── ja.md
    ├── en.md
    ├── social.md
    └── images/
```

## Figures

An article tells what it can by its figures, and its text tells only what the figures don't. Readers take in a figure at a glance, and few of them want to read long text.

- Draw each figure as an SVG file in `images/`, so that the place and the order of each element follow the intent of the figure. Mermaid lays out the elements by itself, and it can't draw as much as SVG can.
- Each figure has a Japanese SVG file and an English SVG file, as the text in a figure is in the language of its article. Name them by the figure and the language, such as `flow.ja.svg` and `flow.en.svg`.
- Each SVG file has a PNG file of the same name, which the article uses. Zenn doesn't take an SVG image, and dev.to turns an SVG image into a raster image, so each platform gets a PNG file.
- Commit each SVG file with its PNG file made from it, so that each commit holds the two files as they match. The PNG file is ready for the editor of each platform, and the repository keeps the figure that each platform shows. The job `png` of `lefthook-repo.yml` makes and stages the PNG file of each staged SVG file before each commit.
- Give each figure a background of its own, so that it reads on a light page and on a dark page alike. A PNG file doesn't follow the theme of the page.

## Per-article deliverable set

Each article directory must contain these files:

- `ja.md` holds the Japanese article body, and `en.md` holds the English article body. See Writing-language policy.
- `social.md` holds the social post copy for these platforms:
  - X (Twitter) gets a Japanese post, which links to the Zenn article. It includes the key points, the link, and 1–2 hashtags. Many engineers in Japan read X, and one language for each platform keeps each post whole for its readers.
  - LinkedIn gets an English-language repost or summary of the article body, a link, and 3–5 hashtags. The link goes in a comment rather than in the post body.

## Publishing flow

- There is no automated publishing. Content is manually copy-pasted into each target platform.
- The markdown files in this repository are the single source of truth and are managed centrally here.

## Writing-language policy

Public articles that a human reviews are each written as an original in their own language:

- The Japanese version (`ja.md`) is written natively in Japanese.
- The English version (`en.md`) is written natively in English.

Neither version is a translation of the other.

## License

The repository is public, drafts included, as the way that each article is made shows the owner's work too. A license lets others reuse what it shows, which carries the owner's name with each reuse:

- The text of the articles is licensed under **CC BY 4.0** (see `LICENSE`).
- The code, both the code blocks in the articles and the code files of the repository, is licensed under the **MIT License** (see `LICENSE-CODE`), as Creative Commons advises against its licenses for software.
