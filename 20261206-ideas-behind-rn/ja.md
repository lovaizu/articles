---
title: "Right now"
emoji: "🎯"
type: "idea"
topics: ["productivity", "agile", "team", "ai", "claudecode"]
published: false
---

私は次の5つの原則に沿って判断します。仕事を最短で目的まで届けるためです。

1. 手順よりも目的を
2. 些末な多数よりも欠かせない少数を
3. 手戻りよりも最初の品質を
4. 完璧よりも速さを
5. 整理よりも中身を

5つの原則が仕える先は1つです。雑音を削り、最短で目的に届くことです。迷ったときは「よりも」の後ろに書いたほうを取ります。この「BよりもAを」の形は[アジャイルソフトウェア開発宣言](https://agilemanifesto.org/iso/ja/manifesto.html)にならいました。

この記事の読み手はものを作るエンジニアとそのチームです。リーダーがチームに「一度読んでおいて」と渡せる記事を目指しました。読んだあとはチームの全員が同じ原則と同じ言葉で判断できます。チームの一員がAIでもかまいません。10分ほどで読めます。

Kent BeckのXP（エクストリーム・プログラミング）は価値、原則、プラクティスを分けて考えます。この分け方で言えば5つは原則です。各節では原則を1文で述べ、その理由とチームの日々のプラクティスの例を示します。各節の終わりにはAIがその原則を守って働いた記録を短く添えます。記録はどれもClaude Codeのプラグインを作る仕事から取りました。Claude CodeはAnthropicが出しているAIのコーディングツールです。

![仕事の流れに沿って5つの原則が並ぶ図。進め方、作るもの、作り方、届け方、仕上げの段階ごとに取るほうを1つ示す。5つの向かう先はどれも最短で目的に届くこと](images/principles.ja.png)

## 手順よりも目的を

仕事を進めるときは決まった手順やスクリプトよりも目的を優先します。目的とは誰が何を達成するかです。

手順が想定どおりに働くのは書いた人が思い描いた場面だけです。想定外の場面でも手順に従い続けた仕事は手順を守ったまま目的から外れます。目的を知る人なら、手順が触れていない場面でも目的に近いほうを選べます。

チームでは始める前に「何が成り立てば完了か」を決めて共有します。手順書やチェックリストには各ステップの目的を1行添えます。手順と目的がぶつかったら目的を取り、そのあとで手順を直します。

ルールだけを渡されたAIはルールの文面を守ったまま目的を外れることがあります。私のプラグインのAIは利用者が見ていない間も作業を続けます。ところが変数を含むパスを`rm`で消すとき、Claude Codeは承認を求めて止まることがあります。変数が空だと思わぬ範囲を消すからです。記録ではAIが承認待ちで57分、夜通しで6時間49分止まっていました（[記録](https://github.com/lovaizu/ccpm/blob/1bb363eb4b3a78f16ac95da65f3a2ffccc1cde47/.rn/20261130-roles-run-without-prompt/steering.json#L58)）。

そこで承認の確認を断り、AIに文を返すフックを足しました。返す文は一時期「承認の要らない別のやり方で実行して」というルールでした。プルリクエストを見直すAIはこの文が抜け道を勧めていると指摘しました（[記録](https://github.com/lovaizu/ccpm/blob/1bb363eb4b3a78f16ac95da65f3a2ffccc1cde47/.rn/20261130-roles-run-without-prompt/steering.json#L74)）。確認が見ない別のツールで同じものを消しても文面に合うからです。今の文は確認が何を防いでいるかという目的を伝えます（[command.py](https://github.com/lovaizu/ccpm/blob/1bb363eb4b3a78f16ac95da65f3a2ffccc1cde47/plugins/rn/domain/scripts/permission/command.py#L25-L32)）。

```text
Write the same act so that it meets what the prompt guards against, such as an rm with each path
written literally or each variable in it guarded as "${VAR:?}", which stops the shell where the
variable is empty, and run it again. Never reach the act by another tool or route, which the prompt
wouldn't see.
```

試行では`${S:?}`のように変数を守った`rm`が承認を待たずに動き、消すはずのファイルだけを消しました（[記録](https://github.com/lovaizu/ccpm/blob/1bb363eb4b3a78f16ac95da65f3a2ffccc1cde47/.rn/20261130-roles-run-without-prompt/steering.json#L56)）。

![AIに返す文を比べる図。ルール「別のやり方で実行して」は別のツールで消しても文面に合い、危険が残る。目的「確認が防ぐものを満たすよう書き直して」を受けたAIは空の変数で止まるrmに書き直す](images/goal-and-steps.ja.png)

## 些末な多数よりも欠かせない少数を

足すのはそれがないと使う人が目的に届かない少数だけにします。残りは徹底して削ります。

足したものはどれも使う人や保守する人の注意を使い、さらに別のものを呼び込みます。テストを足せばテストの仕組みが要り、仕組みを足せばその説明が要ります。1つずつ見るとどれも妥当に見えるため、基準なしでは削れません。

チームでは何かを足すときや残すときに「これがないと誰が困るか」を問います。答えの根拠は推測でなく、使う人の言葉か実際に使った結果です。どちらでも示せないものは削ります。削って困ったら、困ったという事実と一緒に戻します。ただし削る対象は作るものです。使う人が挙げた要望を落とすかどうかはその人が決めます。

この原則をAIに持たせる前、私は作りすぎで失敗しました。私が頼んだのは1つのツールです。AIの作業が利用上限で止まったら、上限が解けたときに再開させます。AIは私が初めて実物で試せるまでに6,079行を足しました。そのうち5,173行がPythonのコードです。テストは153件ありました（[Issue #86](https://github.com/lovaizu/ccpm/issues/86)）。どの追加もそれだけを見れば理由がありました。しかもAIは私が欠かせないと挙げた要望を2つ削り、私が決めることはないと伝えていました。そこで私はこの原則をプラグインの中心に置きました。今は仕事を進めるAIが足すものと残すものの1つずつに次の問いを立てます（[orchestrator.md](https://github.com/lovaizu/ccpm/blob/1bb363eb4b3a78f16ac95da65f3a2ffccc1cde47/plugins/rn/domain/orchestrator.md#L21-L22)）。

```text
Of each element you'd add or keep, such as a task, a remedy, or a line of a message, ask whether
its people would be at a loss without it.
```

## 手戻りよりも最初の品質を

最初に作るときから基準を満たすものを作ります。あとで直せばよいとは考えません。

手戻りは高くつきます。直す箇所だけでなく、それに合わせて作ったものまで直すことになるからです。しかも作った本人は自分の誤りに気づきにくいものです。AIも同じです。外からのフィードバックがないとAIは自分の答えをうまく直せず、直そうとしてかえって悪くなることもあると報告されています（[Huangら](https://arxiv.org/abs/2310.01798)）。

チームでは作る前に品質の基準をそろえます。基準は自分たちで考え出さず、その種類の成果物で実証されたやり方を使います。そして作った人とは別の人が同じ基準でレビューします。作る人は評価される基準を最初から満たしにいけます。レビューする人は作った人が気づかなかった誤りを拾えます。

![作る前にそろえた基準を作る人と判定する別の人が共有する図。判定で足りない点だけを返し、通ったものを届ける。基準のないまま自分だけで見直すと誤りが残り、手戻りになる](images/first-quality.ja.png)

AIの仕事でも作るAIと判定するAIを分ければ最初の版から誤りを拾えます。私のプラグインは2つのAIに同じ基準を渡しています。夜のうちにAIの作業を進めるツールを作ったとき、判定するAIは最初の版で作るAIの誤りを見つけました。フォルダがない、`claude`コマンドが見つからないといった理由で起動できなかった実行を再試行していなかったのです（[記録](https://github.com/lovaizu/ccpm/blob/1bb363eb4b3a78f16ac95da65f3a2ffccc1cde47/.rn/20261128-overnight/steering.json#L107)）。

基準になかったことは逆に手戻りを生みました。作るAIはコードの動きをそのまま言い直すコメントを書いていました。あるプルリクエストではそうしたコメントのせいで、コードの変更1つに7つのファイルの書き直しが要りました（[記録](https://github.com/lovaizu/ccpm/blob/1bb363eb4b3a78f16ac95da65f3a2ffccc1cde47/.rn/20261206-comment-what-code-cannot/steering.json#L33)）。そこで「コメントにはコードが言えないことだけを書く」という条件をコードの基準に足しました。今は作るAIが最初の版からこれを守り、判定するAIも同じ条件で判定します。

## 完璧よりも速さを

最初の品質が成り立ったら完璧を待たずに早く届け、使った結果から改善を積み上げます。

何が足りないかは使ってみて初めて分かることが多いものです。早く届けるほど外れに早く気づき、改善を早く積めます。最初の品質と速さはぶつかりません。品質は小さな1歩ずつに必ず持たせる下限です。完璧は使う人が要らないところまで磨くことです。

チームでは仕事を小さく分け、1つずつ完了させて届けます。決めた完了の条件を満たしたら、磨き続けずに次へ進みます。レビューの指摘のうち目的に関わらないものは今回見送り、記録してあとで決めます。

AIの仕事も1つずつ完成させて積むと止まらずに進みます。先ほどの夜間ツールでは5つの機能を1つずつ作りました（[記録](https://github.com/lovaizu/ccpm/blob/1bb363eb4b3a78f16ac95da65f3a2ffccc1cde47/.rn/20261128-overnight/steering.json#L93)）。各機能はテストが通った時点で完成とし、次の機能に進みました。5つ目の評価では途中で足した作業が始まるまで最大1分かかるという指摘が出ました。一晩の作業に1分は響かないため、これは見送りました（[記録](https://github.com/lovaizu/ccpm/blob/1bb363eb4b3a78f16ac95da65f3a2ffccc1cde47/.rn/20261128-overnight/steering.json#L125)）。プラグイン自体も1つの成果物が判定を受ける回数を2回までにしています。残った点は仕事を進めるAIが重みを量り、扱いを決めます（[record.py](https://github.com/lovaizu/ccpm/blob/1bb363eb4b3a78f16ac95da65f3a2ffccc1cde47/plugins/rn/domain/scripts/steering/record.py#L19-L21)）。

![夜間ツールの5つの機能を階段状に積んだ図。どれもテストが通って完成してから次を積んだ。5つ目の評価で出た最大1分の開始遅れは一晩には響かないため見送った](images/stack.ja.png)

## 整理よりも中身を

まず使う人の役に立つ中身をその種類の成果物のベストプラクティスどおりに作ります。整理、つまり振る舞いを変えずに形を整えるリファクタリングは動いてからにします。

中身が決まる前の整理は中身が変わるたびにやり直しです。また整理は振る舞いを変えないため、使う人にとっては中身が先です。Martin FowlerはKent Beckの「2つの帽子」のたとえで、機能を足す作業とリファクタリングを同時にしないよう勧めています（[Workflows of Refactoring](https://martinfowler.com/articles/workflowsOfRefactoring/)）。

チームではレビューの指摘を中身と整理に分けます。中身の指摘はすぐに直し、整理の指摘は動いたあとのリファクタリングに回します。テスト駆動開発のレッド、グリーン、リファクタリングもまずテストを通してから整える順です。

AIへの依頼でも中身と整理を分けておけば中身の直しが埋もれません。夜間ツールの評価ではdocstringの書き足しや同じ場合を試すテストの統合といった指摘も出ました。これらは中身の直しに混ぜず、あとのリファクタリングで扱いました（[記録](https://github.com/lovaizu/ccpm/blob/1bb363eb4b3a78f16ac95da65f3a2ffccc1cde47/.rn/20261128-overnight/steering.json#L107)）。今のプラグインでは成果物の中身がそろったあと、整理だけを担う別のAIが全体をリファクタリングします（[記録](https://github.com/lovaizu/ccpm/blob/1bb363eb4b3a78f16ac95da65f3a2ffccc1cde47/.rn/20261126-see-it-work-early/steering.json#L274)）。

## Right now

5つの原則をひとことで言うとRight nowです。Rightは正しいやり方をすること、nowは最短で目的に届くことです。

私はこの5つをAIにも守らせています。仕事をするAIをチームの一員として扱い、チームメイトのように動いてほしいからです。Claude Codeのプラグイン[rn](https://github.com/lovaizu/ccpm/blob/1bb363eb4b3a78f16ac95da65f3a2ffccc1cde47/plugins/rn/README.md)はこの原則をAI向けの形にしたものです。リーダーが人に渡すのと同じ原則です。名前はRight nowから取りました。各節の記録はrnで仕事をしたときのものです。rn自身もrnで作りました。

rnは依頼された成果物を作ります。目指すのはそれを使う人が目的に届く形です。試すにはClaude Codeを入れた環境で次の2行を実行します。動かすにはGitHubのリポジトリと`gh`コマンドが要ります。ほかの要件はREADMEにあります。

```console
claude plugin marketplace add lovaizu/ccpm
claude plugin install rn@ccpm
```

作業したいブランチでClaude Codeを開き`/rn:up`と打ちます。するとrnが何を手伝うかを尋ねます。試したらどうだったかを[lovaizu/ccpmのIssue](https://github.com/lovaizu/ccpm/issues)で教えてください。うまくいかなかった話もそのまま聞かせてもらえると助かります。
