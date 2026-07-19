# Clinical Flow Commons Pages Starter

GitHub Pagesで公開できる、HTML/CSS/JavaScriptのみの静的サイトです。

## 構造

```text
index.html
assets/
  app.js
  style.css
data/topics/
  index.json
  CFC-001/
    meta.json
    content.md
    tasks.md
  ...
schemas/
scripts/validate.py
.github/workflows/validate.yml
```

## 編集担当者の基本作業

1. 担当テーマの `data/topics/CFC-xxx/` を開く。
2. 主に `content.md` と `tasks.md` を編集する。
3. 状態、更新日、公開可否を変更するときだけ `meta.json` を編集する。
4. 新しいブランチで変更し、Pull Requestを作る。
5. Pull Requestの「医学監修が必要な箇所」を記載する。
6. 医学監修者が確認し、承認後に `main` へマージする。

## 公開

GitHubリポジトリの Settings → Pages で、`main` ブランチの root を公開元に指定します。
このサイトはビルド不要です。

## ローカル確認

`file://` で直接開くとブラウザのfetch制限により動かないことがあります。

```bash
python -m http.server 8000
```

その後、ブラウザで `http://localhost:8000` を開いてください。

## 安全上の原則

- 公開リポジトリには患者情報、施設内部情報、未匿名化症例を置かない。
- `review.publication_allowed` が `false` の項目は医学監修前として表示される。
- 公開前にPull Requestレビューを必須化する。
- 個別診療の代替となる記載は行わない。
