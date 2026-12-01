# 地震だ！頭を守ろう

TurboWarp 紙芝居の公式サンプルです。DSL 4.0 チュートリアルの完成版、スターター、追加キットを提供します。Docs が参照する公開記録は `stories/tutorial/public-surfaces.json` にあります。

[作品の説明](stories/tutorial/README.md) · [公開カタログ](https://kubohiroya.github.io/turbowarp-kamishibai-samples/stories/tutorial/)

## ビルド

Node.js と pnpm を用意し、`app-release.json` のコミットで TurboWarp 紙芝居 App をチェックアウトします。App で `pnpm install --frozen-lockfile` と `pnpm run build:lib` を実行します。

```sh
pnpm install --frozen-lockfile
pnpm run fetch:inputs
TURBOWARP_KAMISHIBAI_APP_ROOT=/path/to/turbowarp-kamishibai-app pnpm build
pnpm run pack:publication
```

成果物は `dist/stories/tutorial/` に生成し、`work-publication.zip` にまとめます。
