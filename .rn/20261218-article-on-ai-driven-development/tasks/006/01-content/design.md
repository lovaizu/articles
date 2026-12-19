# 日本語記事の設計（比較を除いた版）

## 題

AIの性質から考える、AIの力を活かす開発のやり方

比較の部分「従来開発にそのままAIを足すのではなく」を除き、記事が読者に渡すもの、つまりAIの性質から組み立てた開発のやり方を名詞句で言います。「開発のやり方」は開発プロセスを決める読者の言葉で、「考える」は提案の語調を保ちます。slug `development-built-for-ai` は「AIの力を活かす開発」の短縮のままで合います。

## 構成

1. 冒頭（見出しなし）：現場で見た「従来開発にそのままAIを足す」形から入り、AIの性質から開発のやり方を組み立ててはどうかと提案し、行き着く先を示す。仕様駆動開発（Spec Kit、Kiro）とAWSのAI-DLCは部品としてそのまま使う、と一文で添える。
2. AIの性質から、開発のやり方を考える：図「AIの力を活かすには」で、5つの性質とそれぞれに用意するものを一望させる。
3. 書かれていないことは推測で埋めるので、前提と設計をリポジトリに書く：SSoT。要件と開発ルールは仕様駆動開発の置き場（Spec Kitのconstitutionとspec.md、Kiroのsteeringとrequirements.md）をそのまま使い、設計はOpenAPI、スケルトン、DDL、SQLで書く（OpenAPIはSpec Kitの`contracts/`に置ける）。コード例は今のまま。
4. 速く何度でも作り直せるので、先に完璧にせず回しながら良くする：Evolutionary Design（Fowler）をそのまま使う。設計から結合テストまでのループは、AI-DLCのConstructionのやり方で回す。Unit of Workごとに設計とコード生成を回し、検証して人が承認する。
5. 作ったものの正しさを自分では保証できないので、回すたびに自動で確かめる：CIでコンパイル、SQL実行、業務ルールIDの参照を確かめる。アーキテクチャテストは、分野の定義どおりのFitness Functionとして使う。AI-DLCがUnitの区切りごとに実行する検証コマンドに、このCIを入れる。確かめられる範囲の限界も書く。
6. 人は全部を読めないので、コードの設計を図と画面に描き出して見せる：Swagger UI、コードから描くシーケンス図、動く画面。Living Documentation（Martraire）をそのまま使う。AI-DLCで人が承認するときは、このビューを見て判断する。
7. 作りながら教えられるので、新しく入る人はAIと作りながら学ぶ：Learning by Doing。前提とルールがリポジトリにあるので、新しく入る人もAIも同じ前提で作れる（Kiroのsteeringもそれを狙っている）。
8. 開発のやり方はこう変わる：比較図（従来開発＋AIに真っ向から答える部分）と全体像の図で、5つが互いに補い合って初めて回ることを示す。
9. 仕組みはどれもすでにあり、小さく試せる：OpenAPIやCIに加えて、Spec Kit、Kiro、AI-DLCもそのまま使えることを挙げる。最初に用意する3つ、次の課題として品質とレビューだけを挙げ、控えめに締める。

## 取り除くもの

| 今の記事の箇所 | 理由 | 代わりに置くもの |
| --- | --- | --- |
| 節「仕様駆動開発は手順を足し、この考え方はやり方を組み立てる」全体（重なりの一覧、出発点・正とするもの・人が見るものの違い、ベックラー（Böckeler）の引用、限界の段落） | 比較だけの節 | 仕様駆動開発とAI-DLCを3〜6節で部品として使う。限界の段落は5節にすでにある |
| 同じ節のNTT DATAの記事の段落 | 比較として置いたリンク | なし。リンクを外す |
| 4節「XPは実践で変更のコストを下げ…もう一歩進められるのではないか」 | XPとの比較 | Fowlerの記事は、Evolutionary Designの定義と「変更のコストを下げるのはテスト、CI、リファクタリングという実践」という事実だけを使い、5節のCIにつなぐ |
| 5節「この記事では、その考え方を…広げて使っています」 | 分野の読み方との比較 | Fitness Functionはアーキテクチャテストを指す、分野の定義どおりの意味でだけ使う。設計とコードの食い違いを見つけるのは、ただのCIとして書く |
| 6節「Martraireはこれを知識を共有するために使います。この記事では…」 | Martraireとの比較 | コードから毎回描き出すので古くならない図（Living Diagram）として、そのまま使う |

ほかに比較は見つかりませんでした。各節の「従来の開発では…」は、記事が真っ向から答える従来開発＋AIの描写なので残します。

## 既存の考えの置き場所（一次情報で確認済み、2026-12-19）

- **Spec Kit**（[README](https://github.com/github/spec-kit/blob/main/README.md)、[spec-driven.md](https://github.com/github/spec-kit/blob/main/spec-driven.md)、[plan command](https://github.com/github/spec-kit/blob/main/templates/commands/plan.md)）：constitutionをプロジェクトに一度作り、機能ごとにspecify、plan、tasks、implement、convergeを回す。planはdata-model.md、`contracts/`、quickstart.mdを作り、contractsは「プロジェクトの種類に合った形式」で書く（webサービスならエンドポイント）。→ 3節：要件（spec.md）と開発ルール（constitution）の置き場、`contracts/`にOpenAPI。
- **Kiro**（[Specs](https://kiro.dev/docs/specs/)、[Feature Specs](https://kiro.dev/docs/specs/feature-specs/)、[Steering](https://kiro.dev/docs/steering/)）：specは`.kiro/specs/<name>/`にrequirements.md（EARS記法）、design.md、tasks.mdを置く。steeringは`.kiro/steering/`のproduct.md、tech.md、structure.mdをすべてのやり取りに読み込ませ、「新しく入った人も長くいる人も同じ標準で働ける」とする。→ 3節：要件と前提の置き場、7節：新しく入る人。
- **AWS AI-DLC**（[AWSブログ](https://aws.amazon.com/blogs/devops/ai-driven-development-life-cycle/)、Raja SP、2025年7月31日、[awslabs/aidlc-workflows](https://github.com/awslabs/aidlc-workflows)、[Phases and Stages](https://github.com/awslabs/aidlc-workflows/blob/main/docs/guide/04-phases-and-stages.md)）：ブログでは、AIが計画を作り、確認の質問をし、人の承認を得てから実装するという流れを、すべての開発作業で繰り返す。InceptionとConstructionとOperationの3フェーズがあり、スプリントの代わりに時間から日の単位で回る「bolt」、エピックの代わりに「Unit of Work」を使う。ワークフローの実装（v2.12.0）は5フェーズ33ステージで、Constructionの設計ステージとCode GenerationをUnitごとに繰り返し、Unitの区切りで、人が承認した検証コマンドを実行してから人が承認する。→ 4節：ループの回し方、5節：検証コマンドにCIを入れる、6節：承認はビューで。
- **Evolutionary Design**（Fowler「[Is Design Dead?](https://martinfowler.com/articles/designDead.html)」）、**Fitness Function**（[Thoughtworks Radar](https://www.thoughtworks.com/radar/techniques/architectural-fitness-function)：アーキテクチャ特性の客観的な評価で、ユニットテストやメトリクスを含む）、**Living Documentation**（Martraire）：比較の文を除き、それぞれ定義どおりに使う。

## そのままでは使えない事実（オーケストレーター向け。記事には書かない）

- Spec Kitの「仕様が信頼できる情報源で、コードはそこから作り直される出力」（spec-driven.md、The Power Inversion）は、設計をコードで書いてそれを正とするこの記事の考えと合いません。記事ではSpec Kitのコマンドと置き場だけを使い、この主張は引きません。planが作るdata-model.mdはMarkdownなので、DDLを置くにはテンプレートを変えます。READMEは、presetやプロジェクトごとのoverrideでテンプレートを変えられると書いています。
- KiroのDesign-First（擬似コードやアルゴリズムの低レベル設計から始める）はスケルトンから始めることと合いますが、design.mdはMarkdownです。記事では使わずにおきます。Kiroのdesign.mdのシーケンス図はコードより先に書くもので、コードから描き出すビューには当たりません。
- AI-DLCのConstructionの設計ステージが出すのはMarkdown（Functional Designならentities.md、rules.md、functional-spec.md）です。設計をコードで出すには、ステージの出力を変えます。READMEとUser Guideは、ステージやルールを設定だけで作り変えられると書いています（Harness Engineer Guide）。3.6 Build and TestはすべてのUnitの後に1回だけ走るので、1周ごとの確認は、Unitの区切りで走る検証コマンドで行います。InceptionとOperationは記事の範囲（設計から結合テストまで）の外なので、使うのはConstructionだけです。
- Kiroのproperty-based testing、Spec KitのTest-First（Article III）とcontract tests（Article IX）は、品質とテストの話です。記事の範囲外（決定71）なので使いません。
- Spec Kitのコマンド名は、READMEでは`/speckit-specify`、spec-driven.mdでは`/speckit.specify`と、表記が分かれています。記事では「specify」のように名前だけを書きます。
- 比較図のタイトルは旧タイトル「従来開発にそのままAIを足すのではなく、AIの力を活かす開発を考えてみる」のままです。比較図は真っ向から答える部分として残すと決まっているので図は変えません。新しい題とは文言が違いますが、図の見出しとしては成り立ちます。
- 「Learning by Doing」には出典がありません。一般的な言い回しとして使い、出典は付けません。
