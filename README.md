# 🎍 おみくじアプリ

React Native (Expo) で作成したシンプルなおみくじアプリです。

![React Native](https://img.shields.io/badge/React%20Native-Expo-blue)
![Platform](https://img.shields.io/badge/Platform-iOS%20%7C%20Android-green)
![License](https://img.shields.io/badge/License-MIT-yellow)

## 📱 スクリーンショット

アプリの画面イメージ:
- おみくじ箱が表示される
- ボタンを押すと運勢が表示される
- 振動フィードバック付き

## ✨ 機能

- 🎲 **ランダムおみくじ** - 6種類の運勢からランダムで結果を表示
- 📦 **シェイクアニメーション** - おみくじ箱が揺れる演出
- 📳 **振動フィードバック** - タップ時と結果表示時にiPhoneが振動
- 🎨 **美しいUI** - ダークテーマのモダンなデザイン

## 🎯 運勢の種類

| 運勢 | 絵文字 | メッセージ |
|------|--------|-----------|
| 大吉 | 🌟 | 最高の運勢！何をやってもうまくいく！ |
| 中吉 | ✨ | 良い運勢！積極的に行動しよう！ |
| 小吉 | 🍀 | まずまずの運勢！コツコツ頑張ろう！ |
| 吉 | 😊 | 普通の運勢！平穏な一日を過ごせる！ |
| 末吉 | 🌱 | これから良くなる！希望を持って！ |
| 凶 | 💦 | 注意が必要！慎重に行動しよう！ |

## 🚀 セットアップ

### 必要なもの

- Node.js (v18以上)
- npm または yarn
- Expo Go アプリ（iOS/Android）

### インストール

```bash
# リポジトリをクローン
git clone https://github.com/shuhei030924/omikuji-app.git
cd omikuji-app

# 依存関係をインストール
npm install

# 開発サーバーを起動
npx expo start
```

### iPhoneで実行

1. App Store から **Expo Go** をインストール
2. `npx expo start` を実行してQRコードを表示
3. iPhoneのカメラでQRコードを読み取る
4. Expo Go でアプリが起動！

## 🛠️ 使用技術

- [React Native](https://reactnative.dev/) - クロスプラットフォームアプリ開発
- [Expo](https://expo.dev/) - React Native開発プラットフォーム
- [expo-haptics](https://docs.expo.dev/versions/latest/sdk/haptics/) - 振動フィードバック

## 📁 プロジェクト構成

```
omikuji-app/
├── App.js          # メインアプリケーション
├── app.json        # Expo設定ファイル
├── package.json    # 依存関係
└── README.md       # このファイル
```

## 🎨 カスタマイズ

### 運勢を追加・変更する

`App.js` の `omikujiResults` 配列を編集してください：

```javascript
const omikujiResults = [
  { rank: '大吉', emoji: '🌟', color: '#FFD700', message: 'あなたのメッセージ' },
  // 新しい運勢を追加...
];
```

### 色を変更する

`styles` オブジェクトで背景色やボタンの色を変更できます。

## 📝 ライセンス

MIT License

## 👤 作者

- GitHub: [@shuhei030924](https://github.com/shuhei030924)

---

⭐ このプロジェクトが気に入ったら、スターをお願いします！
