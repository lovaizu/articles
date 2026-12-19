---
title: "AI駆動開発では、設計を検証できる形で書き、設計から結合テストまでを1つのループで回す"
emoji: "🍷"
type: "idea"
topics: ["ai", "ai駆動開発", "ウォーターフォール", "設計", "オンボーディング"]
published: false
---

<!-- TODO(rn@ccpm): the opening, which a feed or a link preview may show with the title. It names the reader's trouble in their words (the team uses AI agents, yet people still reconcile design documents with code and review stage by stage, and can't keep up; what they read of AI駆動開発 and 仕様駆動開発 doesn't show how their own process changes). Then the thinking in one sentence, as the author's judgment: rather than add AI to the conventional stages, fit development to AI's traits, writing the premises and the design in one repository in a form that can be verified, and making design through integration test one loop that AI runs; people judge whether what AI made is right on two kinds of evidence that the repository gives each time, CI's results and the views drawn from it. It says at once what sets this apart from articles that also say "don't just add AI" (the verifiable design and the loop), and that people's roles stay the same. It's here so that the reader knows where the article heads before they meet a figure that changes their process. -->

## 工程にAIを足すと、確認する人が追いつかなくなる

![従来開発にそのままAIを足す場合と、AIの力を活かす開発の比較。人とAIの役割は同じで、設計から結合テストまでが1つにまとまり、成果物の形式とオンボーディングが変わる](/images/ai-driven-development-onboarding/comparison.ja.png)

<!-- TODO(rn@ccpm): only what the figure doesn't say, as the author's judgment. Why adding AI to each stage falls short: people filled the gaps of the design documents with their heads and talk, at a pace that review kept up with; AI makes fast, guesses what isn't written, and can't align by talk, so people end up reconciling documents with code and reading more than they can. Then what the lower table changes and what it doesn't: the rows of people and AI are the same in both, and only three things change (the form of the design, design through integration test merged into one, onboarding). It's here because the reader starts from the V-model they know, and fears an article that takes their people's work away. -->

## AIの5つの性質に合わせて、5つのものを用意する

![AIの5つの性質と、それぞれに用意する5つのもの（SSoT・Evolutionary Design・CI・Living Documentation・Learning by Doing）](/images/ai-driven-development-onboarding/principles.ja.png)

<!-- TODO(rn@ccpm): only what the figure doesn't say: that each answer follows from a trait of AI, not from a taste for a method, and a line each where the figure's words leave the reader unsure, such as what goes into the premises (要件 アーキテクチャ設計 開発ルール 実装ガイド) and what CI checks. Each English concept name is explained in a few words at its first use, as its field reads it (Evolutionary Design: Fowler; Fitness Function: Ford, Parsons, and Kua; Living Documentation: Martraire), checked at the source. It's here so that the reader sees why the comparison changes what it changes. -->

## 設計は、コンパイルとテストで確かめられる形で書く

<!-- TODO(rn@ccpm): the point where this article departs most from the mainstream, made concrete. A short excerpt of a fictional business: an OpenAPI path, a code skeleton with Javadoc that names the requirement ID it meets, and the SQL it runs, with what compiling, running SQL, and CI check (types and signatures, the SQL against the DDL, each requirement ID referenced from Javadoc and tests) and what they don't (whether the behaviour written in Javadoc is right, whether the design is good). It's here because "a design that can be verified" stays abstract without seeing one. -->

## 人は、CIの結果と描き出したビューを証拠に承認する

<!-- TODO(rn@ccpm): the reader's first question, what people look at to know that what AI made is right, answered plainly: two kinds of evidence, both drawn from the repository each time, so neither goes out of date. CI's results (compiling, running SQL, tests, static analysis, architecture tests, the requirement IDs referenced, coverage) show that what AI made doesn't contradict what is written: it's built right. The views (a running screen on a mock of the API, sequence diagrams drawn from the code to judge coupling and cohesion, the Given/When/Then scenarios) show that what is written, and what AI made from it, is what people meant: it's the right thing, which only people judge, and on which they approve. Neither alone lets people approve: CI alone builds the wrong thing as written, and views alone can't show that the code behind the screen still matches the design. The plain words 書いたとおりか and 意図どおりか lead, with verification and validation named once as the field names them, checked at Boehm's source. Some views have existing tools, and AI makes the missing ones quickly. No mention of 納品. It's here, right after the verifiable design, because the reader, who decides the process, asks first what people still do. -->

## テストはAIが作り、人は期待値をシナリオで承認する

<!-- TODO(rn@ccpm): the reader's second question, whether they must just trust AI's tests, answered honestly by splitting what machines check from what people judge. Who makes them: AI makes, runs, and checks the tests up to the integration test inside the loop, in Given/When/Then; the system test stays outside the loop, its spec decided in the requirements and reviewed by people, as before. What machines check, with what each can't: requirement IDs referenced from Javadoc and tests, and coverage tools, show that each requirement has a test, not that it's right; mutation testing (PIT, Stryker) shows that the tests catch a change in the code, not that the expected results are right; CI runs them each time. What people judge: the expected results, the test oracle problem (Barr et al., IEEE TSE, 2015, checked at the paper), which the article answers by showing them as Given/When/Then scenarios in business words that people read and approve as a view, in place of the test code (Fowler's GivenWhenThen and Specification by Example). The risk that AI writes code and tests from the same misreading, which Fowler's double-check (its value lies in saying the thing two different ways) explains, met as the author's judgment by writing the scenarios from the requirements and the design before the code, keeping their expected results out of the loop until people approve them, and keeping the work that writes scenarios apart from the work that writes code, which lowers the risk but doesn't remove it. Left open, said plainly: whether the expected results are right and whether the cases that matter are covered stay people's judgment, and machines alone don't guarantee a test is right. It's here, after the evidence, because it applies the same split to the tests. -->

## 新しく入る人は、AIと作りながら学ぶ

<!-- TODO(rn@ccpm): the third change of the comparison, kept short: a newcomer clones the repository, which holds the premises and the rules, and learns by making in the same loop with AI, with CI returning their mistakes, in place of reading a sample implementation and design documents before they join. It's here because onboarding is one of the three things that change, and it decides whether the process holds as the team grows. -->

## 5つの仕組みは、互いの足りないところを補い合う

![AIの力を活かす開発の全体像。人が要件を決め、1つのリポジトリでAIが設計・コード・テストを回し、CIが確かめる。人は動く画面と図で承認し、新しく入る人もAIと学ぶ](/images/ai-driven-development-onboarding/overview.ja.png)

<!-- TODO(rn@ccpm): how the parts hold together, which no description of a single part gives: SSoT alone isn't verified, and CI verifies it; CI checks only what is written, and SSoT decides what; CI shows that what AI made is as written and the views show that it's what people meant, and people approve only on both; tests are checked by machines for presence and strength and by people for their expected results; the views stay current because they come from SSoT; the loop can be fast because CI checks each turn; newcomers learn in it because all of this is in place. So adding one part alone doesn't run. It's here so that the reader, having met the parts, sees the whole on the figure that the social posts attach. -->

## 仕様駆動開発とは、設計を書く形と人が承認するものが違う

<!-- TODO(rn@ccpm): the comparison with mainstream spec-driven development, weighed honestly, citing GitHub Spec Kit, Kiro, AWS AI-DLC, and Böckeler on martinfowler.com (2025-10-15). Agrees first: requirements in Markdown decided by people, specs in the repository beside the code (Kiro), tests first (Spec Kit), small iterative steps and a memory bank apart from feature specs (Böckeler). Departs, and why: the design as code, YAML, and SQL that compiling and CI verify, against Markdown checked by checklists that AI interprets; design through integration test as one loop, against an approval gate at each phase; people approve on two kinds of evidence, CI's results and views drawn from the repository, against reading every Markdown file. Says that whether a test's expected results are right is left to people in spec-driven development and here alike. Kept shorter than the other parts: the agreements as a list, the reasons for each departure in prose. Places this article near spec-anchored in Böckeler's terms, not spec-as-source. Marks as the author's judgment that a verifiable design suffices, and says its limit (Javadoc's prose isn't verified). It's here because a reader who knows spec-driven development takes this article for it until they see the difference. -->

## 仕組みはどれもすでにあり、小さく始められる

<!-- TODO(rn@ccpm): that nothing here is invented: OpenAPI, DDL, Javadoc, CI, static analysis, architecture tests, coverage tools, mutation testing, Given/When/Then, and diagram tools all exist before AI, and only the thinking changes, written as the author's judgment without "no risk" stated as fact. Then a short list of what to prepare first, to discuss with a team as it is: one repository that holds everything, the design in a verifiable form with the views drawn from it, and CI that returns results straight to AI. A humble close in Japanese. It's here so that the reader who agrees knows where to start. -->
