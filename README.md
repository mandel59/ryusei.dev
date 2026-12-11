# ryusei.dev

ryusei.dev で公開しているサイトを用途別に紹介します。Eleventy と Nunjucks で HTML を生成し、Open Props を使った CSS とともに Cloudflare Workers の静的アセットとして配信します。

## 編集と確認

初回は `npm ci`、編集時は `npm run dev` を実行します。掲載内容は `src/_data/sites.json`、画面構成は `src/index.njk`、スタイルは `src/assets/style.css` で編集します。

日本語版は `/`、英語版は `/en/` です。分類、サイト名、説明、画像の代替テキストを `ja` と `en` で記入します。URL と画像ファイルは両言語で共用します。

サイトは分類内の表示順に追加します。スクリーンショットを載せる場合は 1000 × 675 ピクセルの WebP を `src/assets/screenshots/` に保存し、`screenshot.file` にファイル名、`screenshot.alt` に画面の内容を記入します。画像がないサイトは `screenshot` を省略できます。

`npm run build` は `dist/` にサイトを生成し、`public/.well-known/` を同じパスにコピーします。`npm run preview` で Wrangler を起動すると、トップページ、Nostr の検証ファイル、404 応答をローカルで確認できます。

## デプロイ

```sh
npx wrangler login
npm run deploy
```

`wrangler.jsonc` のカスタムドメイン設定により `ryusei.dev` と `www.ryusei.dev` で同じサイトマップを配信します。
`mandel59.ryusei.dev` からポートフォリオへの転送は既存の設定が担当します。
Cloudflare アカウント内に `ryusei.dev` の有効なゾーンが必要です。
同じホスト名に既存の Web 用 DNS レコード（A / AAAA / CNAME）がある場合は、
カスタムドメインへの切り替え時に置き換えが必要です。
Cloudflare の DNS 設定で対象のレコードを削除してからデプロイしてください。
Wrangler の置き換え確認を承認してもエラー `100117` が返る場合は、
DNS 編集権限を持つ認証で既存レコードを削除する必要があります。

デプロイ前には自動でビルドが実行されます。設定とアップロード内容は `npm run deploy -- --dry-run` で確認できます。
