# 地震だ！頭を守ろう

TurboWarp 紙芝居の公式サンプルです。DSL 4.0 チュートリアルの完成版、スターター、追加キットを提供します。Docs が参照する公開記録は `stories/tutorial/public-surfaces.json` にあります。

[作品の説明](stories/tutorial/README.md) · [作品の公開ページ](https://kubohiroya.github.io/turbowarp-kamishibai-samples-earthquake/) · [公開カタログ](https://kubohiroya.github.io/turbowarp-kamishibai-samples/stories/tutorial/)

## ビルド

Node.js と pnpm を用意し、`app-release.json` のコミットで TurboWarp 紙芝居 App をチェックアウトします。App で `pnpm install --frozen-lockfile` と `pnpm run build:lib` を実行します。

```sh
pnpm install --frozen-lockfile
pnpm run fetch:inputs
TURBOWARP_KAMISHIBAI_APP_ROOT=/path/to/turbowarp-kamishibai-app pnpm build
node scripts/stage-pages.ts
```

成果物は `dist/stories/tutorial/` に生成します。GitHub Pages には `dist/pages/` の版付き配布先を公開します。
