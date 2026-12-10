---
title: "Claude Codeの書いたものに、ブラウザで気になったところをクリックしてフィードバックする"
emoji: "🍷"
type: "tech"
topics: ["claudecode", "ai", "ai駆動開発", "コードレビュー", "markdown"]
published: false
---

Claude Codeに書いてもらったドキュメントやコードをブラウザで開き、気になったところをクリックしてフィードバックする。そのためのClaude Codeのプラグイン、[spot](https://github.com/lovaizu/ccpm/blob/main/plugins/spot/README.md)を作りました。使ってみると、書いてもらったものをターミナルでやりとりするよりはるかに改善しやすいです。

ターミナルでフィードバックするときは、まずどこの話かを文字で伝えないといけません。返事も届いた順に1つの流れに並びます。差分だけで足りるなら、差分を見るツールが便利です。でも私は、差分にも差分以外にもフィードバックしたいです。MarkdownやMermaidの図なら、表示された見た目のままフィードバックしたいです。

そんなときClaude Codeの[mod](https://code.claude.com/docs/ja/plugins/mods/overview)でブラウザにページを出せると知りました。modはプラグインに入れてClaude Codeの中で動かすTypeScriptのフックです。リポジトリのどのファイルにも自由にフィードバックできたら楽になるのでは。そう思って作ったのがspotです。

![ターミナルでは場所を文字で書き、返事が届いた順に1つの流れに並ぶのに対し、spotではファイルの場所をクリックして一言でフィードバックし、返事がその場所の横のスレッドに返る図](/images/spot-claude-code-feedback/feedback.ja.png)

ここからは私がspotでする1回のレビューを追います。そのあと、図の入ったMarkdown、HTMLのスライドや図、プルリクエストの差分にも、表示されたままフィードバックできることを紹介します。spotがどう動いているかは、会社の技術ブログに「[自作のWeb UIでClaude Codeと会話したくてmodを試してみた](https://developer.mamezou-tech.com/blogs/2026/12/10/ui-agent/)」として書いています。

## クリックした場所ごと届くので、一言で足りる

![spotのページでREADME.mdを開き、段落をクリックして「フォルダを省略したときの動きも書いて」と送ると、その段落の横にスレッドができる様子](/images/spot-claude-code-feedback/click-feedback.ja.gif)

Claude Codeで`/spot:up`を実行して開いたページで、ファイルを開きます。目についたところをクリックすると、そこにフィードバックを書けます。ファイルのパスと行番号はプロンプトに入ってClaude Codeに届くので、私が書くのは何がおかしいかの一言だけです。

## 気になったところを、次々にクリックして送れる

![Claude Codeが作業しているあいだに、README.mdの3つの段落を続けてクリックしてフィードバックを送り、スレッドに返事が届きはじめる様子](/images/spot-claude-code-feedback/rapid-feedback.ja.gif)

Claude Codeが作業しているあいだも、次の場所をクリックしてフィードバックを送れます。ファイルの変更は頼んだ順に1つずつ進むので、変更どうしがぶつかりません。気になったところを次々にクリックして送るので、全部を見終えるのに時間がかかりません。この連打はやっていてとても爽快です。

## 返事は届いたら表示されるので、あとでResolveで片づける

![返事が届いたスレッドを開いて読み、「解決」を押して2つのスレッドを閉じ、3つ目のスレッドには返信する様子](/images/spot-claude-code-feedback/resolve-threads.ja.gif)

Claude Codeの返事は届いたときに、フィードバックした場所の横のスレッドに表示されます。Claude Codeが直したファイルも、再読み込みしなくてもページに映ります。だから私は送るだけ送って、返事はあとで見ます。話を続けたいときはスレッドで返信し、済んだスレッドは**Resolve**を押して次々に片づけます。

## ターミナルに戻っても、話はそのまま続いている

![ターミナルのセッションにページからのフィードバックとClaude Codeの返事が並び、そこで「ページで決めた、フォルダを省略したときの動きにテストも足して」と続けて頼む様子](/images/spot-claude-code-feedback/terminal.ja.gif)

ページで送ったフィードバックは、`/spot:up`を実行したいつものセッションにプロンプトとして届きます。ターミナルに戻れば、ページでのやりとりを踏まえて話の続きができます。

## Markdownは、図まで表示されたままフィードバックできる

![英語のdesign.mdを開いて「翻訳」で日本語にし、Mermaidの図をクリックして「ドライランの分岐も図に入れて」と送ると、図が書き換わる様子](/images/spot-claude-code-feedback/markdown-translate.ja.gif)

MarkdownはGitHubと同じように表示されます。段落やMermaidの図、表のセル1つまで、クリックしてフィードバックできます。英語で書かれたファイルも**Translate**を押せば日本語で読めます。

## HTMLのスライドや図は、要素を選んでフィードバックできる

![HTMLのスライドを矢印キーでめくり、「ポイント」を押してスライドの要素をクリックしてフィードバックすると、スライドが書き換わる様子](/images/spot-claude-code-feedback/html-point.ja.gif)

HTMLファイルはブラウザで見るとおりに表示され、そのまま動きます。**Point**を押して要素をクリックすると、その要素にフィードバックできます。私はAIが扱いやすいように、ドキュメントや図をテキストのままリポジトリに置いています。だから見た目のままフィードバックできるのは、とても楽です。

## プルリクエストは、差分とプレビューを見ながらフィードバックできる

![ヘッダーでPRに切り替え、追加と削除の印が付いたMarkdownのプレビューを見てから「ソース」で差分を開き、差分の行にフィードバックすると、差分に例が加わる様子](/images/spot-claude-code-feedback/pr-diff.ja.gif)

ページのヘッダーで**PR**に切り替えると、ブランチのプルリクエストで変わったファイルが並びます。Markdownは追加と削除の印が付いたプレビューで表示されます。**Source**を押せば差分の行を見られます。フィードバックすると、Claude Codeが直してコミットし、プルリクエストにプッシュします。spotはフィードバック自体をプルリクエストに書き込みません。この機能も、この機能を入れるプルリクエストをspotのページでレビューしながら仕上げました。

## ターミナルで任せて、見たいところだけ見る人に合う

ターミナルでエージェントに作業してもらい、自分は見たいところを見てフィードバックする。そういう使い方にはspotがいちばん合っていると感じています。作った私自身、いまの使い心地にとても満足しています。

## 試してみる

spotはmacOSかLinuxで動き、次のものが要ります。

- Claude Code 2.1.341以降
- [Bun](https://bun.com/docs/installation) 1.4.5以降
- Git
- [GitHub CLI](https://cli.github.com/)（プルリクエストを見るときだけ）

インストールはこの2行です。

```console
claude plugin marketplace add lovaizu/ccpm
claude plugin install spot@ccpm
```

リポジトリでClaude Codeを起動して`/spot:up`を実行すると、ページのアドレスが返ってきます。そのアドレスをブラウザで開けば始められます。終えるときは`/spot:dn`を実行します。

spotはまだ開発中です。この記事はバージョン0.3.0をもとに書いています。詳しい使い方は[README](https://github.com/lovaizu/ccpm/blob/main/plugins/spot/README.md)にまとめています。使ってみた感想やご意見を[Issue](https://github.com/lovaizu/ccpm/issues)でいただけると、とてもうれしいです。

この記事が、Claude Codeの作ったものを見直している方のお役に立てば幸いです。
