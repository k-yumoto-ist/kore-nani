# これなに？ MVP

公開URL: https://k-yumoto-ist.github.io/kore-nani/

3〜7歳の子どもが、知らないものを声やひらがなで調べるためのシンプルな画像辞典です。

## 起動

```bash
npm install
npm run dev
```

画像取得はAPIキー不要の Wikimedia APIを利用します。処理は `src/services/imageSearch.ts` に分離してあり、将来ほかの画像サービスへ交換できます。

画像取得は、入力の正規化と概念辞書による意味解決を行ったうえで、Wikipedia代表画像 → 意味付きCommons写真検索 → イラスト検索 → 内蔵SVGの順にフォールバックします。文字・漢字・書き順などの候補はメタデータと簡易画像判定で除外します。UIは `getDisplayImages()` だけを呼び出します。

## 視覚辞書

`src/data/concepts/` に27カテゴリ・761語の子ども向け視覚語彙を収録しています。日常語に加え、探し絵・物語で出会いやすいファンタジー、昔のもの、海・釣り、見た目・しるし、手芸、音楽・舞台を優先しています。723語は検証済みCommonsファイルを固定参照し、残りも単語別の内蔵イラストを必ず持ちます。登録語ではリアルタイム画像検索を行いません。未登録語だけが Wikipedia概念検索 → Commons検索へ進みます。

色や持ち主などの修飾語を含む入力（例: `くまの あしあと`、`きんいろの まきげ`）では、文末の具体名詞を安全に解決します。複数の意味に当たる言葉は子どもに選んでもらいます。

開発者向けの全件レビュー画面は `#/dev/dictionary` です。検索・カテゴリ絞り込み・60語単位のページ送りに加え、「絵本の重要語だけ」フィルタで主画像と内蔵イラストを並べて確認できます。

辞書候補の追加作業では、`scripts/dictionary-input.txt` に単語を書いて `npm run dictionary:suggest` を実行できます。出力は候補にすぎず、目視確認後にカテゴリデータへ転記してください。

`npm run dictionary:validate-images` は全語のWikipedia/Wikidata代表画像を再照合し、固定Commonsファイル一覧と `scripts/dictionary-image-report.json` を更新します。

音声入力はブラウザの Web Speech API、読み上げは Speech Synthesis API を利用します。音声認識に未対応、または認識サービス本体を利用できないブラウザ（FireタブレットのSilkなど）では、技術的なエラーを表示せず、ひらがな入力画面へ案内します。
