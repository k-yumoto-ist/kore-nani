# これなに？ MVP

公開URL: https://k-yumoto-ist.github.io/kore-nani/

3〜7歳の子どもが、知らないものを声やひらがなで調べるためのシンプルな画像辞典です。

## 起動

```bash
npm install
npm run dev
```

画像はAPIキー不要の Wikimedia Commons APIから1〜3枚取得します。取得処理は `src/services/imageSearch.ts` の `searchImages()` に分離してあり、将来ほかの画像サービスへ交換できます。

画像取得は、入力の正規化と概念辞書による意味解決を行ったうえで、Wikipedia代表画像 → 意味付きCommons写真検索 → イラスト検索 → 内蔵SVGの順にフォールバックします。文字・漢字・書き順などの候補はメタデータと簡易画像判定で除外します。UIは `getDisplayImages()` だけを呼び出します。

音声入力はブラウザの Web Speech API、読み上げは Speech Synthesis API を利用します。音声認識に未対応のブラウザでは、ひらがな入力画面へ案内します。
