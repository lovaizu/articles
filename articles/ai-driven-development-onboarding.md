---
title: "AI駆動開発を、AIの5つの性質から考えてみる"
emoji: "🍷"
type: "idea"
topics: ["ai", "ai駆動開発", "設計", "開発プロセス", "オンボーディング"]
published: false
---

<!-- TODO(rn@ccpm): the opening, which a feed or a link preview may show with the title. First, lightly and as what the author saw, not as a hypothesis of problems or a judgment of that way: in projects that added AI to existing development, each task that a person did had a prompt or a slash command that did it in their place, a person ran each one and checked its deliverable as they went, and the stages and the deliverables stayed as they were: 従来開発＋AI itself. Then the author's sense, never stated as settled, that AI doesn't fit the existing way of developing as it is. Then the thinking, as a proposal in the author's voice (こう考えている, こうしてはどうか): rather than add AI to the conventional stages, build the way of developing from AI's nature; where that leads, named at once so that 設計をコードで書く isn't read as skipping design: the premises and the design in one repository as code that AI reads (OpenAPI, skeletons with Javadoc, DDL, SQL), design through integration test as one loop that AI runs and CI checks at each turn, and views (sequence diagrams, Swagger UI, a running screen) for people. People's roles stay the same. -->

## AIの性質から、開発のやり方を考える

![AIの5つの性質と、それぞれに用意するもの（SSoT・Evolutionary Design・CI・Living Documentation・Learning by Doing）](/images/ai-driven-development-onboarding/principles.ja.png)

<!-- TODO(rn@ccpm): only what the figure doesn't say: that each answer follows from a trait of AI, not from a taste for a method, and that the sections below take the five rows in turn. Short. It's here because the whole article unfolds from this figure. -->

## 書かれていないことは推測で埋めるので、前提と設計をリポジトリにコードで書く

<!-- TODO(rn@ccpm): SSoT explained in a few words at its first use. What goes into the premises (要件 アーキテクチャ設計 開発ルール 実装ガイド 設計), so that AI finds in the repository what people used to fill with their heads and talk. Then the design written as code that AI reads as written: a short excerpt of a fictional business, an OpenAPI path, a code skeleton with Javadoc, and the SQL it runs. Said as the author's proposal. It's here because a design written as code stays abstract without seeing one. -->

## 速く何度でも作り直せるので、先に完璧にせず回しながら良くする

<!-- TODO(rn@ccpm): design, code, and tests go round together in one loop that AI runs, from design through integration test, without climbing back up the stages. Evolutionary Design explained at its first use, as Fowler's "Is Design Dead?" (martinfowler.com, May 2004) reads it. XP placed as a proposal on Fowler's words, as the steering settles: XP は実践（テスト、継続的インテグレーション、リファクタリング）で変更のコストを下げ、設計を後から育てられるようにした。AI は作り直しのコストを最初から下げるので、同じ発想をもう一歩進められるのではないか. No mention of Beck. -->

## 作ったものの正しさを自分では保証できないので、回すたびに自動で確かめる

<!-- TODO(rn@ccpm): compiling, running SQL, tests, and static analysis check at each turn where the design and the code disagree, and return the result straight to AI, so people no longer reconcile them by hand. Fitness Function explained in a few words, as Ford, Parsons, and Kua read it, checked at the source. What these checks find (types and signatures, the SQL against the DDL) and what they don't (the behaviour written in Javadoc's prose), said plainly. No claim that this assures quality. -->

## 人は全部を読めないので、コードの設計を図と画面に描き出して見せる

<!-- TODO(rn@ccpm): the other side of the design written as code, as the author's judgment: AI reads it easily, people don't, so it is drawn as views that people see, check, and approve: Swagger UI, which builds a page from the OpenAPI that people browse and try, sequence diagrams drawn from the code to judge coupling and cohesion, and screens running on a mock of the API to judge whether they fit the business. The views come from the repository each time, so they don't go out of date. Some views have existing tools, and AI makes the missing ones quickly. Living Documentation explained in a few words, as Martraire reads it, checked at the source. The views aren't framed as proof that what AI made is right. No mention of 納品. -->

## 作りながら教えられるので、新しく入る人はAIと作りながら学ぶ

<!-- TODO(rn@ccpm): kept short: a newcomer clones the repository, which holds the premises and the rules, and learns by making in the same loop with AI, with CI returning their mistakes and the views showing the whole, in place of reading design documents and a sample implementation before they join. -->

## 開発のやり方はこう変わる

![従来開発にそのままAIを足す場合と、AIの力を活かす開発の比較。人とAIの役割は同じで、設計から結合テストまでが1つにまとまり、成果物の形式とオンボーディングが変わる](/images/ai-driven-development-onboarding/comparison.ja.png)

<!-- TODO(rn@ccpm): the landing of the five: only what the figure doesn't say. The rows of people and AI are the same in both tables; three things change: the form of the design, design through integration test merged into one, and onboarding. It's here because the reader, having followed AI's traits, now sees what their own V-model becomes. -->

![AIの力を活かす開発の全体像。人が要件を決め、1つのリポジトリでAIが設計・コード・テストを回し、CIが確かめる。人は動く画面と図で承認し、新しく入る人もAIと学ぶ](/images/ai-driven-development-onboarding/overview.ja.png)

<!-- TODO(rn@ccpm): in a few lines, how the five make up for each other, which no single section gives: the design as code is easy for AI and checkable by CI, at the cost of being hard for people to read, and the views pay that back; fast remaking pays off only because CI checks each turn; newcomers learn in the loop only because the repository, CI, and the views are all in place. So adding one alone doesn't run. -->

## 仕様駆動開発は手順を足し、この考え方はやり方を組み立てる

<!-- TODO(rn@ccpm): kept short, citing GitHub Spec Kit, Kiro, AWS AI-DLC, and Böckeler on martinfowler.com (2025-10-15). Agrees first, as a list: requirements in Markdown decided by people, specs in the repository beside the code (Kiro), tests first (Spec Kit), small iterative steps (Böckeler). Departs, in prose: spec-driven development adds steps fitted to AI (spec, plan, tasks) with an approval gate at each phase, while this article builds the way of developing itself from AI's nature; the mainstream makes the Markdown that people read the master and has AI interpret it, while this article makes code that AI reads and machines check the master and draws what people read from it; people look at the views, not at every Markdown file or line of code (Böckeler: "I'd rather review code than all these markdown files"). Its limit as the author's judgment: Javadoc's prose isn't verified. -->

## 仕組みはどれもすでにあり、小さく試せる

<!-- TODO(rn@ccpm): that nothing here is invented: OpenAPI, DDL, Javadoc, CI, static analysis, Swagger UI, and diagram tools all exist before AI, and only the thinking changes, written as the author's judgment without "no risk" stated as fact. A short list of what to prepare first, to discuss with a team as it is: one repository that holds everything, the design written as code with the views drawn from it, and CI that returns results straight to AI. Then, only raised and not answered, the next problem that readers already know: how people review the mass of what AI makes, and how quality is assured. A humble close in Japanese, as a proposal. -->
