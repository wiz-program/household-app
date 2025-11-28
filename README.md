# 家計簿アプリ (Household App)

このアプリは、「ポテ ナス」さんのUdemy講座を参考に作成した家計簿管理アプリケーションです。

## 概要

収入と支出を管理し、家計の状況を可視化するWebアプリケーションです。Firebaseを使用してデータを保存し、カレンダー表示やグラフによる分析機能を提供します。

## 主な機能

- **取引の登録・編集・削除**
  - 収入・支出の入力
  - カテゴリ別の分類（食費、交通費、給与など）
  - 日付、金額、内容の記録

- **カレンダー表示**
  - 月別の取引をカレンダー上で確認
  - 日付をクリックしてその日の取引を表示

- **月次サマリー**
  - 月ごとの収入・支出・残高を表示

- **レポート機能**
  - カテゴリ別の円グラフ表示
  - 日別の収支を棒グラフで表示
  - 取引一覧テーブル

- **レスポンシブデザイン**
  - PC・モバイル両対応

## 技術スタック

- **フロントエンド**
  - React 19.1.1
  - TypeScript
  - Material-UI (MUI) 7.3.2
  - React Hook Form 7.65.0
  - Zod 4.1.12 (バリデーション)
  - Chart.js 4.5.1 / react-chartjs-2 5.3.0 (グラフ表示)
  - FullCalendar 6.1.19 (カレンダー表示)
  - date-fns 4.1.0 (日付処理)

- **バックエンド**
  - Firebase 12.3.0 (Firestore)

## セットアップ

### 必要な環境

- Node.js (v16以上推奨)
- npm または yarn

### インストール

```bash
# リポジトリをクローン
git clone https://github.com/wiz-program/household-app.git

# プロジェクトディレクトリに移動
cd household-app

# 依存パッケージをインストール
npm install
```

### Firebase設定

1. Firebaseプロジェクトを作成
2. Firestore Databaseを有効化
3. `src/firebase.ts` にFirebase設定を追加

```typescript
// src/firebase.ts の例
import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  // あなたのFirebase設定
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
```

## 使用方法

### 開発サーバーの起動

```bash
npm start
```

ブラウザで [http://localhost:3000](http://localhost:3000) を開きます。

### ビルド

```bash
npm run build
```

本番環境用のビルドが `build` フォルダに生成されます。

### デプロイ

GitHub Pagesにデプロイする場合：

```bash
npm run deploy
```

## 利用可能なスクリプト

- `npm start` - 開発サーバーを起動
- `npm run build` - 本番用ビルドを作成
- `npm test` - テストを実行
- `npm run deploy` - GitHub Pagesにデプロイ

## プロジェクト構造

```
src/
├── components/          # コンポーネント
│   ├── common/         # 共通コンポーネント
│   │   ├── Calender.tsx
│   │   ├── TransactionForm.tsx
│   │   └── ...
│   ├── layout/         # レイアウトコンポーネント
│   └── ...
├── pages/              # ページコンポーネント
│   ├── Home.tsx
│   └── Report.tsx
├── types/              # TypeScript型定義
├── utils/              # ユーティリティ関数
├── validations/        # バリデーションスキーマ
└── firebase.ts         # Firebase設定
```

## ライセンス

このプロジェクトは個人利用・学習目的で作成されています。

## 参考資料

- 「ポテ ナス」さんのUdemy講座を参考に作成しました
