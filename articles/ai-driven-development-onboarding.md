---
title: "AI駆動開発は、要件のあとの仕事とオンボーディングを組み直す"
emoji: "🍷"
type: "idea"
topics: ["ai", "ai駆動開発", "ウォーターフォール", "設計", "オンボーディング"]
published: false
---

<!-- TODO(rn@ccpm): the opening lines, which a feed shows with the title: the trouble of a lead who runs a waterfall and hears of AI-driven development, and what this article shows, in the words of those readers. -->

![ウォーターフォールは変更で工程を登ってやり直すのに対し、AI駆動開発は設計・実装・UTを一体で磨き、新規参画者はリポジトリで学ぶ図](/images/ai-driven-development-onboarding/flow.ja.png)

<!-- TODO(rn@ccpm): the two candidates of the figure below are for the user to choose from; remove both once one becomes flow.ja.png. -->

![図の案a：全体像スライド](/images/ai-driven-development-onboarding/candidate-a.ja.png)

![図の案c：インフォグラフィック](/images/ai-driven-development-onboarding/candidate-c.ja.png)

<!-- TODO(rn@ccpm): a glossary of the terms that the figure marks only by who does them: ヒアリング, 作成, チェック (consistency and coverage, by compiling, running SQL, building, static analysis, and tests), レビュー (AI does it, and people approve it on the views), 結果確認, and the three marks 人, AI, and 自動. -->

<!-- TODO(rn@ccpm): the thinking: AI-driven development isn't AI taking over each task of the waterfall; it redesigns the work after the requirements, and the onboarding, so that AI can run them, and people keep the requirements. Written as the author's judgment, without denying the reader's waterfall. -->

## 要件は人が持ち、そのあとの仕事を組み直す

<!-- TODO(rn@ccpm): what the figure shows, stage by stage: the deliverables, the roles of people, AI, and automation, and how each process meets a change. Only what the figure doesn't say. -->

## SSoTは検証できる設計にする

<!-- TODO(rn@ccpm): real examples of the SSoT as short excerpts of a fictional business: OpenAPI YAML, skeleton code with Javadoc, DDL, and SQL, and how compiling and running SQL verify the design. -->

## 人が確認し承認するためのビューを描く

<!-- TODO(rn@ccpm): why the views exist (what code holds stays unseen until it's drawn, such as a sequence diagram to judge coupling and cohesion, and a diagram of SQL), that some have existing tools and AI makes the missing ones. No mention of 納品. -->

## 新規参画者は、作りながら学ぶ

<!-- TODO(rn@ccpm): onboarding by cloning the repository that holds the architecture and the development process, and learning by making with AI. -->

## 仕組みはどれもすでにあり、始めるのにリスクはない

<!-- TODO(rn@ccpm): that each mechanism already exists and starts with no risk, as the author's judgment, with no case from the author's work. -->

## 始めるために用意するもの

<!-- TODO(rn@ccpm): a short list to discuss at a client as it is: the repository that holds everything, the SSoT and the views, and feedback from CI. -->
