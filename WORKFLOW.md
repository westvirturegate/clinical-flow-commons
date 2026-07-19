# 編集・医学監修ワークフロー

## 役割

### 編集・運営担当者
- `content.md` の構造化、文章整理、看護師視点の観察・報告項目を作成
- `tasks.md` の成果物作成
- 出典候補の列挙
- 医学判断が必要な箇所をPull Requestに記載

### 医学監修者
- red flag、閾値、緊急度、診断・治療、薬剤、画像適応を確認
- `meta.json` の公開可否を変更
- Pull Requestを承認または修正依頼

## ステータス

1. `registered`
2. `editorial_draft`
3. `medical_review`
4. `approved`
5. `published`

## 推奨ブランチ名

- `edit/CFC-001-postop-round`
- `review/CFC-002-magnesium`
- `fix/CFC-004-fall-wording`

## 原則

- `main`へ直接書き込まない
- 1 Pull Request = 原則1テーマ
- 医学監修前の内容を公開可にしない
- 公開リポジトリへ患者由来の生データを置かない
