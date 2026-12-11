---
title: "spot：Claude Codeへのフィードバックをもっと気軽に"
emoji: "🍷"
type: "tech"
topics: ["claudecode", "ai", "ai駆動開発", "コードレビュー", "markdown"]
published: false
---

Claude Codeに書いてもらったドキュメントやコードをブラウザで開き、気になったところをクリックしてフィードバックする。そのためのClaude Codeのプラグインとして[spot](https://github.com/lovaizu/ccpm/blob/main/plugins/spot/README.md)を作りました。

ターミナルでフィードバックするときはまずどこの話かを文字で伝えないといけません。返事も届いた順に1つの流れに並びます。MarkdownやMermaidの図をプレビューで見ながら伝えることもできません。

そんなときClaude Codeの[mod](https://code.claude.com/docs/ja/plugins/mods/overview)でブラウザにページを出せると知りました。modはClaude Codeの見た目や動きを自分で変えられるプラグインです。リポジトリのどのファイルにも自由にフィードバックできたら楽になるのでは。そう思って作ったのがspotです。

![ターミナルでは場所を文字で書き、返事が届いた順に1つの流れに並ぶのに対し、spotでは気になった場所をクリックして短いフィードバックを送り、返事がその場所の横のスレッドに返る図](/images/spot-claude-code-feedback/feedback.ja.png)

この記事は使う側の話です。作る側から見たspotの仕組みは会社の技術ブログに「[自作のWeb UIでClaude Codeと会話したくてmodを試してみた](https://developer.mamezou-tech.com/blogs/2026/12/10/ui-agent/)」として書きました。気になったらご覧ください。ここからは私がspotでClaude Codeにフィードバックする流れを紹介します。

## クリックで場所が伝わるので短いフィードバックで足りる

![spotのページでREADME.mdを開き、段落をクリックして「フォルダを省略したときの動きも書いて」と送ると、その段落の横にスレッドができる様子](/images/spot-claude-code-feedback/click-feedback.ja.gif)

Claude Codeで`/spot:up`を実行してページを開いたら左の一覧からファイルを選びます。気になったところをクリックするとすぐ横にフィードバックを書く欄が開きます。ファイルのパスと行番号はプロンプトに入ってClaude Codeに届きます。私は直してほしいことを短く書くだけです。送るとその場所の横にスレッドができてClaude Codeが対応を始めます。

## 気になったところを次々にクリックして送れる

![Claude Codeが作業しているあいだに、README.mdの3つの段落を続けてクリックしてフィードバックを送り、スレッドに返事が届きはじめる様子](/images/spot-claude-code-feedback/rapid-feedback.ja.gif)

Claude Codeの返事を待たずに次の場所をクリックしてフィードバックを送れます。だから全部を見終えるのに時間がかかりません。ファイルの変更は頼んだ順に1つずつ進むので変更どうしがぶつかりません。この連打はやっていてとても爽快です。

## スレッドに届いた返事はあとでまとめて片づける

![返事が届いたスレッドを開いて読み、「解決」を押して2つのスレッドを閉じ、3つ目のスレッドには返信する様子](/images/spot-claude-code-feedback/resolve-threads.ja.gif)

私がほかを見ているあいだもClaude Codeの返事はフィードバックした場所の横のスレッドにたまっていきます。直したファイルも再読み込みなしでページに反映されます。だから私は送るだけ送って返事はあとで読みます。話を続けたいときはスレッドで返信します。済んだスレッドは「解決」ボタンで次々に片づけます。

## ターミナルに戻っても話はそのまま続いている

![ターミナルのセッションにページからのフィードバックとClaude Codeの返事が並び、そこで「ページで決めた、フォルダを省略したときの動きにテストも足して」と続けて頼む様子](/images/spot-claude-code-feedback/terminal.ja.gif)

ページで送ったフィードバックは`/spot:up`を実行したいつものセッションにプロンプトとして届きます。ターミナルに戻ればページでのやりとりを踏まえて話の続きができます。

## Markdownはプレビューで図にまでフィードバックできる

![英語のdesign.mdを開いて「翻訳」で日本語にし、Mermaidの図をクリックして「ドライランの分岐も図に入れて」と送ると、図が書き換わる様子](/images/spot-claude-code-feedback/markdown-translate.ja.gif)

MarkdownはGitHubと同じようにプレビューで開きます。段落やMermaidの図から表のセル1つまでクリックしてフィードバックできます。英語で書かれたファイルも「翻訳」ボタンを押せば日本語で読めます。

## HTMLのスライドや図は要素を選んでフィードバックできる

![HTMLのスライドを矢印キーでめくり、「ポイント」を押してスライドの要素をクリックしてフィードバックすると、スライドが書き換わる様子](/images/spot-claude-code-feedback/html-point.ja.gif)

HTMLファイルはブラウザで見るとおりに開きます。スライドも矢印キーでめくれます。「ポイント」ボタンを押してから要素をクリックするとその要素にフィードバックできます。私はClaude Codeが扱いやすいようにドキュメントや図をテキストでリポジトリに置いています。ソースを見ても仕上がりはわかりません。だから見たままの画面でフィードバックできるのは楽です。

## プルリクエストは差分とプレビューを見ながらフィードバックできる

![ヘッダーでPRに切り替え、追加と削除の印が付いたMarkdownのプレビューを見てから「ソース」で差分を開き、差分の行にフィードバックすると、差分に例が加わる様子](/images/spot-claude-code-feedback/pr-diff.ja.gif)

ページのヘッダーで「PR」に切り替えるとブランチのプルリクエストで変わったファイルが並びます。Markdownは追加と削除の印が付いたプレビューで開きます。「ソース」ボタンを押せば差分の行を見られます。フィードバックするとClaude Codeが直してコミットとプッシュまでします。ページでのフィードバックはプルリクエストのコメントになりません。プルリクエストに届くのは直したコミットだけです。PRの機能そのものもこうして開発中の差分にspotのページでフィードバックしながら仕上げました。

## ターミナルで任せて見たいところだけ見る人に合う

Claude Codeにはターミナルで作業してもらい自分は見たいところを見てフィードバックする。そういう使い方にはspotがいちばん合っていると感じています。作った私自身もいまの使い心地にとても満足しています。

## 試してみる

spotはmacOSかLinuxで動きます。次のものが要ります。

- Claude Code 2.1.341以降
- [Bun](https://bun.com/docs/installation) 1.4.5以降
- Git
- [GitHub CLI](https://cli.github.com/)（プルリクエストを見るときだけ）

インストールはこの2行です。

```console
claude plugin marketplace add lovaizu/ccpm
claude plugin install spot@ccpm
```

リポジトリでClaude Codeを起動して`/spot:up`を実行するとページのアドレスが返ってきます。そのアドレスをブラウザで開けば始められます。終えるときは`/spot:dn`を実行します。

spotはまだ開発中です。この記事はバージョン0.3.0をもとに書いています。詳しい使い方は[README](https://github.com/lovaizu/ccpm/blob/main/plugins/spot/README.md)にまとめています。使ってみた感想やご意見を[Issue](https://github.com/lovaizu/ccpm/issues)でいただけるとうれしいです。

この記事がClaude Codeの書いたものを見直している方のお役に立てば幸いです。
