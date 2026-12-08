---
title: "AIエージェントに手順でなく目的を渡す：ハーネスづくりの4つの考え方"
emoji: "🧭"
type: "tech"
topics: ["claudecode", "aiagent", "ai", "promptengineering", "claude"]
published: false
---

AIエージェントに渡すのは細かな手順ではなく、誰が何を達成するかという目的です。そのうえで目的から外れないための仕組みを4つ持たせます。するとエージェントは作りすぎず、プロンプトが想定していない場面でも目的に沿って動きます。

この記事はAIエージェントやそのハーネスを作っている人に向けて書きました。ハーネスとはエージェントを動かすプロンプトやツール、フック、サブエージェントの組み合わせです。プロンプトを書いてエージェントに何段階かの仕事を任せた経験があれば読めます。読み終えたら次の4つを自分のエージェントやハーネスに取り入れられます。

- 利用者が目的に届くうえで欠かせない少数だけを作り込み、残りは徹底して削る。
- プロンプトの各ステップに目的と意図を書き、ルールは最小にする。
- 他の人が実証したベストプラクティスを丸ごと使い、自分で作り直さない。
- 成果と要望と解決策を1本の木にした機会解決ツリーを持ち、仕事全体を常に目的に向ける。

4つの考え方はすべて私が作っているClaude Codeのプラグイン[rn](https://github.com/lovaizu/ccpm/blob/1bb363eb4b3a78f16ac95da65f3a2ffccc1cde47/plugins/rn/README.md)の設計に組み込んであります。rnは依頼から成果物を作るプラグインです。作る役や評価する役などのサブエージェントに仕事を分けます。rnの開発もrn自身で進め、その記録は公開リポジトリに残っています。各節ではその記録から抜粋を示します。どの考え方もrnなしで取り入れられます。

![4つの考え方がそれぞれエージェントを目的に向ける図](images/overview.ja.png)

## 利用者に欠かせない少数だけを作り込み、残りは削る

何かを足すたび、それがないと利用者が目的に届かないかをエージェントに確かめさせます。すると利用者が最初に試せるものが早く手に入ります。

以前のrnはある依頼を受けました。AIの作業が利用上限で止まったら、上限が解けたときに再開させるという依頼です。rnは利用者が初めて実物を試せるまでに6,079行を足しました。そのうち5,173行がPythonのコードです。テストは153件ありました（[Issue #86](https://github.com/lovaizu/ccpm/issues/86)）。

この結果を受けて私はrnを作り直し、欠かせない少数を作り込んで残りを徹底して削るという考え方を中心に据えました。作り直したrnで同じ依頼を3回試しました。1回目は1時間20分かけて834行を作り、それでも試せるものはありませんでした（[記録](https://github.com/lovaizu/ccpm/blob/1bb363eb4b3a78f16ac95da65f3a2ffccc1cde47/.rn/20261126-see-it-work-early/steering.json#L38)）。リポジトリのチェックを通すため、テストやカバレッジの仕組みを次々に呼び込んだからです。3回目は1時間17分、成果物3つと124行で、利用者が試せるところに届きました（[記録](https://github.com/lovaizu/ccpm/blob/1bb363eb4b3a78f16ac95da65f3a2ffccc1cde47/.rn/20261126-see-it-work-early/steering.json#L38)）。

![同じ依頼で利用者が試せるまでに作った行数を比べた棒グラフ。以前のrnは6,079行、作り直したrnの1回目は834行で試せず、3回目は124行で試せた](images/pareto.ja.png)

「最小限に作って」と頼むだけではこれを防げません。エージェントは何が最小かを決める基準を持たないからです。テストやチェックのような追加は1つずつ見るとどれも妥当に見えます。そこで仕事全体を進めるrnの進行役は足すものと残すものの1つずつに同じ問いを立てます。それがないと利用者は困るかを問い、推測でなく利用者の言葉か実際に使った結果から答えます。どちらでも示せないものは削ります。進行役のプロンプトはこの問いを次のように書いています（[orchestrator.md](https://github.com/lovaizu/ccpm/blob/1bb363eb4b3a78f16ac95da65f3a2ffccc1cde47/plugins/rn/domain/orchestrator.md#L21-L26)）。

```text
Only what its people need to reach their aim soonest. Of each element you'd add or keep, such as a
task, a remedy, or a line of a message, ask whether its people would be at a loss without it.
Answer from the user's words, a proposal they agreed to, or what a use showed, such as a trial or
the user's try, as a guess at what they might want is none of these. Where none shows it, cut the
element, as each part that stays spends its people's attention and draws in more; a cut that
proves wrong comes back with what shows it. What the user decided stays, as only they change it.
```

この考え方はエージェントが成果物を作る仕事ならどれにも合います。目的と最終的な形を先に決め、網羅や正確さはその後で詰めます。コストは削ったものが後で必要になる場合があることです。そのときは必要だと示す事実と一緒に戻します。rnなしで始めるなら、エージェントのプロンプトに次の数行を足します。

```text
何かを足す前と残す前に、それがないと利用者が目的に届かないかを確かめてください。
答えは、利用者の言葉、利用者が同意した提案、実際に使った結果のどれかから出してください。
どれも示さないものは削ってください。削って困ったら、それを示す事実と一緒に戻してください。
```

## ステップには目的と意図を書き、ルールは最小にする

各ステップに書くのは目的と意図、つまり終わったときに成り立つこととその理由です。するとエージェントはプロンプトが名指ししない場面でも書き手の望むほうへ判断します。

rnの役は利用者が見ていない間もバックグラウンドで動きます。ところが変数を含むパスへの`rm`を実行するとき、Claude Codeは承認を省く`bypassPermissions`モードでも承認を求めて止まる場合があります。変数が空なら思わぬ範囲を消すからです。記録では評価する役が57分、作る役が夜通し6時間49分、この承認待ちで止まっていました（[記録](https://github.com/lovaizu/ccpm/blob/1bb363eb4b3a78f16ac95da65f3a2ffccc1cde47/.rn/20261130-roles-run-without-prompt/steering.json#L58)）。

この待ちをなくすため、私は承認プロンプトを断って理由をエージェントに返すフックをrnに足しました。返す文は一時期`Do the act another way that needs no approval`（承認の要らない別のやり方で実行して）というルールでした。プルリクエストを見直す役はこの文が抜け道を勧めていると指摘しました（[記録](https://github.com/lovaizu/ccpm/blob/1bb363eb4b3a78f16ac95da65f3a2ffccc1cde47/.rn/20261130-roles-run-without-prompt/steering.json#L74)）。承認プロンプトが見ない別のツールや手段でも同じ削除はできてしまうからです。私は返す文を書き換え、承認プロンプトが何を防いでいるかという意図を伝えるようにしました（[command.py](https://github.com/lovaizu/ccpm/blob/1bb363eb4b3a78f16ac95da65f3a2ffccc1cde47/plugins/rn/domain/scripts/permission/command.py#L25-L32)）。

```python
TURNED_DOWN = (
    "permission: rn turns down this approval prompt, so that the work runs on without waiting for"
    " the user. Write the same act so that it meets what the prompt guards against, such as an rm"
    ' with each path written literally or each variable in it guarded as "${VAR:?}", which stops'
    " the shell where the variable is empty, and run it again. Never reach the act by another tool"
    " or route, which the prompt wouldn't see. Where you can't write it so, don't run it: ask for"
    " it, saying what it would do and why, and go on with the rest of the work."
)
```

試行では断られた役が返された文のとおりに`rm -- "$S/$n.png"`を`rm -- "${S:?}/${n:?}.png"`へ書き直しました（[記録](https://github.com/lovaizu/ccpm/blob/1bb363eb4b3a78f16ac95da65f3a2ffccc1cde47/.rn/20261130-roles-run-without-prompt/steering.json#L56)）。`${S:?}`は変数が空ならシェルをそこで止めます。書き直した`rm`は承認なしで動き、消すはずだった2つのファイルを消しました。

![返す文がルールのときと目的と意図のときを比べる図。ルールは別の手段での同じ削除を許すと指摘された。目的と意図を返された役はrmを空の変数で止まる形に書き直し、承認なしで2つのファイルを消した](images/rule-and-purpose.ja.png)

ルールは名指しした場面にしか届きません。エージェントは目の前の場面がルールに載っているかどうかで動くため、載っていない場面では手がかりを失います。場面ごとにルールを足していくとプロンプトは膨らみ続けます。目的と意図があればエージェントは名指しされていない場面もそこから判断します。Anthropicの[プロンプトのベストプラクティス](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices#add-context-to-improve-performance)にも`Claude can generalize from the explanation.`とあります。手順を固定したプロンプトやスクリプトはモデルが良くなっても同じ手順をなぞります。これに対して目的と意図で書いたプロンプトはモデルが良くなるたびにその恩恵を受けると考えています。

rnの役のプロンプトはどれもステップの前に次の1文を置いています（[generator.md](https://github.com/lovaizu/ccpm/blob/1bb363eb4b3a78f16ac95da65f3a2ffccc1cde47/plugins/rn/domain/generator.md#L15)）。

```text
Each step says what holds once it's done and why; how is yours.
```

ルールが要るのは毎回同じ結果でなければならない手順です。rnはそうした手順をスクリプトやフックに任せ、プロンプトには任せた理由だけを書きます。コストは書き手が各ステップの目的を言葉にする手間です。エージェントの判断は実行ごとに揺れるため、最後のステップには結果を確かめるチェックを置きます。rnなしで始めるなら、プロンプトのルールを1つ選び、目的と意図に書き換えます。

```text
変更前：承認の要らない別のやり方で実行してください。

変更後：承認プロンプトが防いでいるもの（rmなら、空の変数で消える範囲）を満たすように
同じ操作を書き直し、もう一度実行してください。プロンプトが見ない別のツールや手段では
実行しないでください。書き直せないときは実行せず、何をなぜ行うかを伝えて頼んでください。
```

## 実証済みのベストプラクティスを丸ごと使い、作り直さない

その分野で実証されたやり方を成果物の種類ごとに条件の形でまとめ、ファイルとして持たせます。ファイルは成果物を使う人が何を達成するかという目的から始まり、各条件にはその目的になぜ要るかを添えます。そして作る役と評価する役に同じファイルを渡します。すると2つの役は同じ目的に向かい、品質の基準もモデルの記憶や自作のルール頼みになりません。

rnのベストプラクティスはREADMEやコード、記事など成果物の種類ごとに1つあるJSONファイルです。目的、成功要因、必要条件を持ちます。必要条件は成果物だけを見てYesかNoで答える問いです。各条件にはその条件が要る理由と出典、そして条件を満たす手順を書きます。手順もそれぞれ何をもたらすかという目的から始まります。たとえばコードのベストプラクティスにある手順の1つは次のように始まります（[code/best-practice.json](https://github.com/lovaizu/ccpm/blob/1bb363eb4b3a78f16ac95da65f3a2ffccc1cde47/plugins/rn/domain/best-practices/code/best-practice.json#L52)）。

```text
So that the maintainer has no comment to change along with the code it says again, ...
```

この手順の目的は保守する人がコードと一緒に直すコメントを残さないことです。

![ベストプラクティスのファイルが目的、成功要因、必要条件を持ち、各必要条件の手順は何をもたらすかから始まる。作る役と評価する役が同じ必要条件を読む図](images/best-practice.ja.png)

以前rnが作るコードにはコードの動きをそのまま言い直すコメントが入っていました。あるプルリクエストではモジュール冒頭にあるこうした説明文のせいで、コードを1か所変えるだけで7つのファイルを書き直す必要がありました（[記録](https://github.com/lovaizu/ccpm/blob/1bb363eb4b3a78f16ac95da65f3a2ffccc1cde47/.rn/20261206-comment-what-code-cannot/steering.json#L33)）。rnは作る役のプロンプトに独自のルールを足してこれを直したのではありません。コードのベストプラクティスに条件を1つ足し、Fowlerの『リファクタリング』にあるコードの臭い「コメント」をその根拠にしました（[code/best-practice.json](https://github.com/lovaizu/ccpm/blob/1bb363eb4b3a78f16ac95da65f3a2ffccc1cde47/plugins/rn/domain/best-practices/code/best-practice.json#L48-L49)）。

```json
"what": "Does each comment in the code say only what the code can't, such as the reason for a choice, a measured fact, or a step to take by hand?",
"why": "A comment that says again what the code under it does is a second place that the maintainer must change with each change of the code, and misleads them once it no longer matches, while a comment on what the code can't say, such as why it waits before a retry, keeps them from undoing what the code is there for. The items follow the practice of Fowler's smell Comments in Refactoring: say in the code what a comment would explain, and keep a comment for what no code can say."
```

「良いコメントを書いて」と頼むだけなら、何が良いかはモデルの記憶任せです。自分で書いたルールは出典や理由を持たないまま増えていきます。作る役と評価する役の基準が別々なら、作る役は評価で差し戻され続けます。実証済みのやり方を出典ごと1つのファイルにして両方に渡すなら、作る役は評価される条件を最初から満たしにいくと考えています。

ベストプラクティスのない種類には作る前にそれを用意します。この記事がその例です。rnは記事を書く前に広く受け入れられた書き方のガイドを調べ、記事のベストプラクティスを作りました。その条件の1つはNielsen Norman Groupの逆ピラミッドを出典とし、結論を冒頭に置くよう求めています（[best-practice.json](https://github.com/lovaizu/articles/blob/7e5dd533c26ee8a270086d9d2799ac2a8ac3439a/.rn/best-practices/article/best-practice.json#L53)）。この記事が冒頭で結論を述べているのはその条件に従ったからです。

この考え方は同じ種類の成果物を繰り返し作るときに合います。コストは最初の1つを作る手間です。条件が多いほど作る役に時間がかかる点もコストになります。rnなしで始めるなら、よく作る成果物の種類を1つ選び、次の形のファイルを作ります。そして作るエージェントと評価するエージェントの両方に読ませます。

```json
{
  "goal": "この成果物を使う人が、何を達成するか",
  "necessary_conditions": [
    {
      "what": "各コメントは、コードが言えないことだけを書いているか",
      "why": "コードを言い直すコメントは、コードを変えるたびに直す場所になる。出典：Fowler『リファクタリング』のコードの臭い「コメント」",
      "items": ["コードと一緒に直す場所を増やさないよう、テストが通ったら、コードを読めば分かることを言い直すコメントを消す"]
    }
  ]
}
```

## 機会解決ツリーで仕事全体を常に目的に向ける

仕事の始めに成果、利用者の要望、解決策を1本の木にしたファイルを書かせます。するとエージェントは長い仕事の間も目的を見失わず、利用者が挙げた要望を勝手に落としません。

[機会解決ツリー](https://www.producttalk.org/opportunity-solution-trees/)（Opportunity Solution Tree）はTeresa Torresが広めたプロダクト開発の手法です。根には誰が何を得るかという成果を置きます。その下には利用者の言葉で書いた要望や困りごとを枝分かれさせます。この要望や困りごとを機会と呼びます。各機会の下に解決策を置きます。各解決策の下にはそれが成り立つための前提を置きます。

先ほど6,079行を作った仕事でrnは利用者の要望を2つ削りました。利用者が最初のコメントで挙げた4番目と5番目の要望です。利用者はその2つを欠かせない少数に入れていました。それでもrnは利用者に決めてもらうことはないと伝えていました（[Issue #86](https://github.com/lovaizu/ccpm/issues/86)）。1つ目の考え方で削ってよいのは作るものです。利用者の要望ではありません。

作り直したrnは仕事ごとに機会解決ツリーをファイルに持ちます。利用者が挙げた要望は機会として木に残り、どれを作るかは利用者が選びます。作らなかった機会は仕事の終わりで利用者へ示し、今作るかIssueに残すかを尋ねます。この教訓そのものもrnを作り直す仕事の木に機会として入りました。

![rnを作り直した仕事の機会解決ツリー。成果の下に機会が2つある。狙った機会の下には解決策と前提がある。もう1つの機会の下には要望を了承なしに落とさないという機会がある](images/opportunity-solution-tree.ja.png)

その機会は由来とともに次のように書かれています（[記録](https://github.com/lovaizu/ccpm/blob/1bb363eb4b3a78f16ac95da65f3a2ffccc1cde47/.rn/20261126-see-it-work-early/steering.json#L61-L67)）。

```json
{
  "id": "O2.3",
  "opportunity": "No need I named is dropped without my say.",
  "by": "#86: requests 4 and 5 of #62 cut in #85",
  "opportunities": [],
  "solution": null
}
```

タスクの一覧だけを持つエージェントは各タスクが目的にどうつながるかを知りません。そのため目的に役立たないタスクを続けます。作るものと同じように利用者の要望まで削ることもあります。木があれば各タスクは解決策を通じて成果につながり、利用者の要望は機会として残ります。依頼が小さいと木は枝1本で済みます。それでもrnは木のない仕事を作りません（[orchestrator.md](https://github.com/lovaizu/ccpm/blob/1bb363eb4b3a78f16ac95da65f3a2ffccc1cde47/plugins/rn/domain/orchestrator.md#L31-L32)）。

この考え方はエージェントが数時間以上動く仕事や複数の要望を含む依頼に合います。コストは木を書いて更新し続ける手間です。rnでは木を含むファイルをスクリプトだけが書きます。書き手が増えて木が崩れるのを防ぐためです。rnなしで始めるなら、次の形のファイルを仕事の始めに書かせます。各タスクにはどの解決策のためかを書かせます。仕事の終わりには作らなかった機会をそれぞれ利用者に示し、今作るか残すかを決めてもらいます。

```json
{
  "outcome": "誰が、何を得るか。それはなぜか",
  "opportunities": [
    {
      "opportunity": "利用者の言葉で書いた要望",
      "by": "誰がどこで挙げたか",
      "solutions": [
        {
          "solution": "利用者が何をして、何を得るか",
          "target": true,
          "assumptions": ["利用者の手で確かめる前提"]
        }
      ]
    }
  ]
}
```

## まずはルールを1つ、目的と意図に書き換える

最初に取り入れるなら2つ目の考え方をおすすめします。今あるプロンプトのルールを1つ書き換えるだけで始められ、結果は次の実行で確かめられます。ほかの3つもプロンプトには目的と意図として書きます。rnの設計とrnをrnで作った記録はすべて[lovaizu/ccpm](https://github.com/lovaizu/ccpm)にあります。
