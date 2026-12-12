The body of articles/spot-claude-code-feedback.md describes spot 0.3.0, and spot's main has since changed what its users see. The Unreleased part of /Users/kiyo/work/lovaizu/ccpm/plugins/spot/CHANGELOG.md says what changed; spot's README (/Users/kiyo/work/lovaizu/ccpm/plugins/spot/README.md) and the page's Japanese labels in /Users/kiyo/work/lovaizu/ccpm/plugins/spot/dist confirm it. The user asked that the body reflect what the article needs of it, and named these three first:

1. A Markdown file's diff in PR mode shows a rewritten paragraph, heading, or list item once and marks the words added and removed in it. The section 「プルリクエストも変更を見ながら伝えられる」 says only 「追加と削除の印が付いたプレビュー」.
2. 停止 and 解決 stop Claude Code's work on a comment at any point, even right after it's sent. The body never says one can stop a comment's work.
3. A comment's work keeps its answers and its real end across /spot:dn and /spot:up. The body says nothing of closing the page and coming back.

Two sentences are now wrong:

- 「ファイルの変更は頼んだ順に1つずつ進むので変更どうしがぶつかりません」: each comment now goes at once to a worker of its own, beside the session; comments on different files are worked on at once, and on one file one at a time.
- 「ページで送ったフィードバックは`/spot:up`を実行したいつものセッションにプロンプトとして届きます」 and the section 「ターミナルに戻っても話が途切れない」: comments are no longer prompts of the session. When you next talk in the terminal, Claude Code knows what your comments asked and what their work changed. The README asks to write in each comment what it needs from the terminal.

Each comment also shows 待機中, 対応中, or 完了 in its thread; Claude Code writes a first word in the thread at once. Put in only what the article's readers need for its story, each as a point in a line or so in the section where it belongs, in the article's voice (see the decisions on the user's feedback: the author's own wishes, no needless comma, no redundant phrase, headings name the benefit). Leave each GIF and its alt text as they are; task 031 records them again on spot's main once the body is mended.
