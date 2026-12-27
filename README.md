# orb.js documentation

Documentation site for [`@lizard-isana/orb`](https://github.com/lizard-isana/orb.js).

[English manual](https://lizard-isana.github.io/orb.js-docs/) · [日本語マニュアル](https://lizard-isana.github.io/orb.js-docs/ja/)

## Find an API · 目的から探す

Start with the [task index](TASKS.md) to choose a calculation by
input and desired result. Each row leads to an executable example with its
imports. If you know a symbol, search the [API index](API.md) for its
module, contract group and related examples.
[目的・入力](TASKS.md)と[API名](API.md)から実行例と仕様を探せます。

The [manual](api/targets/manual.json), [examples](examples/3.2.0/) and
[API contracts](api/reference/3.2.0/contracts.json) target `@lizard-isana/orb@3.2.0`.
Check the [verified artifact](api/snapshots/3.2.0/provenance.json) and
[changes since 3.1](src/content/docs/migration/v3-1-to-v3-2.mdx) before
comparing saved results. The [3.1.1 examples](examples/3.1.1/) are archived.

For a Cartesian state, use [two-body propagation](examples/3.2.0/kepler/propagate-two-body.mjs).
`propagateKepler` remains an alias of `propagateTwoBody`.
For a planetary moon, see the examples for
[interpolating states](examples/3.2.0/orbits/state.mjs),
[interpolating elements](examples/3.2.0/orbits/elements.mjs) and
[fitting and replaying mean elements](examples/3.2.0/orbits/mean.mjs).
The [planet example](examples/3.2.0/vsop87a/apparent-mars.mjs) selects
Earth and planet tables and enables both observational corrections.

3.1.3 では Kepler の時刻処理などに変更があります。惑星の衛星の接触軌道要素から
[平均軌道要素を推定する例](examples/3.2.0/orbits/mean.mjs) と
[惑星の観測方向を補正する例](examples/3.2.0/vsop87a/apparent-mars.mjs)
は 3.2.0 で検証しました。人工衛星の TLE には SGP4 を使います。

## From data to a local sky · 3.2の星空表示

- [Observe Mars / 火星の方位角・高度](examples/3.2.0/observer/observe-mars.mjs) ·
  [correction settings](src/content/docs/guides/observers.mdx) ·
  [地球モデルと補正の選択](src/content/docs/ja/guides/observers.mdx)
- [Observe an interpolated body / 補間した天体を観測](examples/3.2.0/observer/observe-interpolated.mjs)
- [Rotate star directions / 恒星の地平座標](examples/3.2.0/frames/star-direction.mjs)
- [Build a single offline HTML file](src/content/docs/start-here/browser.mdx) ·
  [オフライン用の単一HTMLを作る](src/content/docs/ja/start-here/browser.mdx) ·
  [build.mjs](tools/offline/build.mjs)

## Development

Use Node 22.19 or later. CI and `.nvmrc` use Node 22.24.0.

```sh
npm ci
npm run dev
npm run check
npm run check:public-release
```

Edit the topic files in [tasks/](tasks/) and the English and Japanese MDX
guides. Run `npm run tasks` to regenerate both Markdown indexes and
`npm run check` to validate them. See the [authoring guide](.ai/CONTENT_GUIDE.md)
and [version comparison procedure](.ai/decisions/2026-12-27-modular-task-guides.md).
Project architecture and status are recorded in `.ai/`.

GitHub Pages serves the contents of `dist/` after both checks pass on a push
to `main`. Pull requests build and validate the site without deploying it.
