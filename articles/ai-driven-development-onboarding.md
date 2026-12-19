---
title: "AI駆動開発では、設計をAIが読めるコードで書き、人には図と画面で見せる"
emoji: "🍷"
type: "idea"
topics: ["ai", "ai駆動開発", "ウォーターフォール", "設計", "オンボーディング"]
published: false
---

<!-- TODO(rn@ccpm): the opening, which a feed or a link preview may show with the title. It names the reader's trouble in their words: the team uses AI agents, yet people still write design documents, reconcile them with the code, and review stage by stage, so the whole goes little faster. Then the thinking, as the author's judgment: rather than add AI to the conventional stages, change how development works to fit AI's traits, so that AI's strength is put to use and productivity rises; the design goes in one repository as code that AI reads and machines check (OpenAPI, skeletons with Javadoc, DDL, SQL), named at once so that 設計をコードで書く isn't read as skipping design; design through integration test becomes one loop that AI runs; and as code is hard for people to read, it is drawn as views (sequence diagrams, Swagger UI, a running screen) that people look at, check, and approve. It says that people's roles stay the same. It's here so that the reader knows where the article heads before they meet a figure that changes their process. -->

## 工程にAIを足すだけでは、人の突き合わせとレビューが追いつかない

![従来開発にそのままAIを足す場合と、AIの力を活かす開発の比較。人とAIの役割は同じで、設計から結合テストまでが1つにまとまり、成果物の形式とオンボーディングが変わる](/images/ai-driven-development-onboarding/comparison.ja.png)

<!-- TODO(rn@ccpm): only what the figure doesn't say, as the author's judgment. Why adding AI to each stage falls short: people filled the gaps of the design documents with their heads and talk, at a pace that review kept up with; AI makes fast, guesses what isn't written, and can't align by talk, so people end up reconciling documents with code stage by stage, and AI's speed is lost there. Then what the lower table changes and what it doesn't: the rows of people and AI are the same in both, and only three things change (the form of the design, design through integration test merged into one, onboarding). It's here because the reader starts from the V-model they know, and fears an article that takes their people's work away. -->

## AIの5つの性質に合わせて、5つのものを用意する

![AIの5つの性質と、それぞれに用意する5つのもの（SSoT・Evolutionary Design・CI・Living Documentation・Learning by Doing）](/images/ai-driven-development-onboarding/principles.ja.png)

<!-- TODO(rn@ccpm): only what the figure doesn't say: that each answer follows from a trait of AI, not from a taste for a method, and a line each where the figure's words leave the reader unsure, such as what goes into the premises (要件 アーキテクチャ設計 開発ルール 実装ガイド) and what CI checks. Each English concept name is explained in a few words at its first use, as its field reads it (Evolutionary Design: Fowler; Fitness Function: Ford, Parsons, and Kua; Living Documentation: Martraire), checked at the source. It's here so that the reader sees why the comparison changes what it changes. -->

## 設計は、AIが読めて機械が確かめられるコードで書く

<!-- TODO(rn@ccpm): the point where this article departs most from the mainstream, made concrete. A short excerpt of a fictional business: an OpenAPI path, a code skeleton with Javadoc, and the SQL it runs. Then why code: AI reads it as written and builds from it directly, and compiling, running SQL, and CI find where the design and the code disagree and return it to AI, so people no longer reconcile them by hand. What they check (types and signatures, the SQL against the DDL) and what they don't (the behaviour written in Javadoc's prose) is said plainly. No claim that this assures quality. It's here because a design written as code stays abstract without seeing one. -->

## コードの設計は人には読みにくいので、図と画面に描き出して見せる

<!-- TODO(rn@ccpm): the other side of the previous section, as the author's judgment: a design written as code is easy for AI and hard for people to read, so it is drawn as views that people can see, check, and approve: Swagger UI, which builds a page from the OpenAPI that people can browse and try (as its README says), sequence diagrams drawn from the code to judge coupling and cohesion, and screens running on a mock of the API to judge whether they fit the business. The views come from the repository each time, so they don't go out of date. Some views have existing tools, and AI makes the missing ones quickly. The views aren't framed as proof that what AI made is right. No mention of 納品. It's here, right after the code-based design, because the reader asks at once whether people can read a design written as code. -->

## 新しく入る人は、AIと作りながら学ぶ

<!-- TODO(rn@ccpm): the third change of the comparison, kept short: a newcomer clones the repository, which holds the premises and the rules, and learns by making in the same loop with AI, with CI returning their mistakes and the views showing the whole, in place of reading a sample implementation and design documents before they join. It's here because onboarding is one of the three things that change, and it decides whether the process holds as the team grows. -->

## 5つの仕組みは、互いの足りないところを補い合う

![AIの力を活かす開発の全体像。人が要件を決め、1つのリポジトリでAIが設計・コード・テストを回し、CIが確かめる。人は動く画面と図で承認し、新しく入る人もAIと学ぶ](/images/ai-driven-development-onboarding/overview.ja.png)

<!-- TODO(rn@ccpm): how the parts hold together, which no description of a single part gives: writing the design as code makes it easy for AI and checkable by machines at the cost of being hard for people to read, and the views pay that cost back; SSoT alone doesn't notice when the design and the code disagree, and CI does; CI checks only what is written, and SSoT decides what; the views stay current because they come from the repository; the loop can be fast because CI checks each turn; newcomers learn in it because the repository, CI, and the views are all in place. So adding one part alone doesn't run. It's here so that the reader, having met the parts, sees the whole on the figure that the social posts attach. -->

## 仕様駆動開発とは、何を正とし、人に何を見せるかが違う

<!-- TODO(rn@ccpm): the comparison with mainstream spec-driven development, weighed honestly, citing GitHub Spec Kit, Kiro, AWS AI-DLC, and Böckeler on martinfowler.com (2025-10-15). Agrees first, as a list: requirements in Markdown decided by people, specs in the repository beside the code (Kiro), tests first (Spec Kit), small iterative steps (Böckeler). Departs, with the reasons in prose: the mainstream makes the Markdown that people read the master and has AI interpret it, checked by checklists that AI interprets, while this article makes the code that AI reads and machines check the master and draws what people read from it; design through integration test as one loop, against an approval gate at each phase; people look at the views, not at every Markdown file or every line of code (Böckeler: "I'd rather review code than all these markdown files"). Places this article near spec-anchored in Böckeler's terms, not spec-as-source. Says its limit as the author's judgment: Javadoc's prose isn't verified. Kept shorter than the other parts. It's here because a reader who knows spec-driven development takes this article for it until they see the difference. -->

## 仕組みはどれもすでにあり、小さく始められる

<!-- TODO(rn@ccpm): that nothing here is invented: OpenAPI, DDL, Javadoc, CI, static analysis, Swagger UI, and diagram tools all exist before AI, and only the thinking changes, written as the author's judgment without "no risk" stated as fact. Then a short list of what to prepare first, to discuss with a team as it is: one repository that holds everything, the design written as code with the views drawn from it, and CI that returns results straight to AI. Then, only raised and not answered, the next problem that readers already know: how people review the mass of what AI makes, and how quality is assured. A humble close in Japanese. It's here so that the reader who agrees knows where to start. -->
