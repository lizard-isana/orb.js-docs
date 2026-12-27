import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import manual from './api/targets/manual.json';

const preview = manual.status === 'preview';

export default defineConfig({
  site: 'https://lizard-isana.github.io',
  base: '/orb.js-docs',
  integrations: [
    starlight({
      title: `orb.js ${manual.manualVersion}${preview ? ' Preview' : ''}`,
      description: `${preview ? 'Preview documentation' : 'Documentation'} for @lizard-isana/orb ${manual.manualVersion}`,
      favicon: '/favicon.svg',
      editLink: {
        baseUrl: 'https://github.com/lizard-isana/orb.js-docs/edit/main/'
      },
      lastUpdated: true,
      credits: true,
      customCss: ['./src/styles/custom.css'],
      locales: {
        root: { label: 'English', lang: 'en' },
        ja: { label: '日本語', lang: 'ja' }
      },
      social: [
        {
          icon: 'github',
          label: 'orb.js source',
          href: 'https://github.com/lizard-isana/orb.js'
        },
        {
          icon: 'github',
          label: 'Documentation source',
          href: 'https://github.com/lizard-isana/orb.js-docs'
        }
      ],
      sidebar: [
        {
          label: 'Start Here',
          translations: { ja: 'はじめに' },
          items: [
            { label: 'Overview', translations: { ja: '概要' }, slug: 'start-here' },
            { label: 'Installation', translations: { ja: 'インストール' }, slug: 'start-here/installation' },
            { label: 'Quick Start', translations: { ja: 'クイックスタート' }, slug: 'start-here/quick-start' },
            { label: 'Choosing an API', translations: { ja: 'APIを選ぶ' }, slug: 'start-here/api-surfaces' },
            { label: 'Browser Usage', translations: { ja: 'ブラウザで使う' }, slug: 'start-here/browser' }
          ]
        },
        {
          label: 'orb.js Model',
          translations: { ja: 'orb.jsの基本構造' },
          items: [
            { label: 'Model Map', translations: { ja: '構造マップ' }, slug: 'concepts' },
            { label: 'Integrated and Module APIs', translations: { ja: '統合APIとモジュールAPI' }, slug: 'concepts/composition' },
            { label: 'Time Representation', translations: { ja: '時刻の表現' }, slug: 'concepts/time' },
            { label: 'Frames and Centers', translations: { ja: '座標系と中心' }, slug: 'concepts/frames-centers' },
            { label: 'Units and State', translations: { ja: '単位と状態' }, slug: 'concepts/units-state' },
            { label: 'Models and Corrections', translations: { ja: 'モデルと補正' }, slug: 'concepts/models-corrections' },
            { label: 'Accuracy and Provenance', translations: { ja: '精度とprovenance' }, slug: 'concepts/accuracy-provenance' }
          ]
        },
        {
          label: 'Guides',
          translations: { ja: 'ガイド' },
          items: [
            { label: 'Guide Map', translations: { ja: 'ガイド一覧' }, slug: 'guides' },
            { label: 'Time Scale Conversion', translations: { ja: '時刻系の変換' }, slug: 'guides/time' },
            { label: 'Frame Transformation', translations: { ja: '座標系の変換' }, slug: 'guides/frames' },
            { label: 'Geodetic Conversion', translations: { ja: '測地座標の変換' }, slug: 'guides/geodesy' },
            { label: 'Earth and Sun EPV00', translations: { ja: '地球・太陽のEPV00' }, slug: 'guides/earth-sun-epv00' },
            { label: 'Sun, Moon, and Planets', translations: { ja: '太陽・月・惑星' }, slug: 'guides/positions' },
            { label: 'Apparent Positions', translations: { ja: '天体の視位置' }, slug: 'guides/observers' },
            { label: 'Keplerian Elements', translations: { ja: 'ケプラー軌道要素' }, slug: 'guides/kepler' },
            { label: 'Two-Body Propagation', translations: { ja: '二体問題の状態伝播' }, slug: 'guides/two-body' },
            { label: 'Sampled and Mean Orbits', translations: { ja: '軌道の補間と平均軌道要素' }, slug: 'guides/sampled-orbits' },
            { label: 'SGP4', slug: 'guides/sgp4' },
            { label: 'Events', translations: { ja: 'イベント' }, slug: 'guides/events' },
            { label: 'Full VSOP87A', translations: { ja: '完全版VSOP87A' }, slug: 'guides/full-vsop87a' },
            { label: 'Errors and Reproducibility', translations: { ja: 'エラーと再現性' }, slug: 'guides/errors-reproducibility' }
          ]
        },
        {
          label: 'API Reference',
          translations: { ja: 'APIリファレンス' },
          items: [
            { label: 'Reference Map', translations: { ja: 'リファレンス一覧' }, slug: 'reference' },
            { label: 'Package Root', translations: { ja: 'パッケージルート' }, slug: 'reference/package-root' },
            { label: '/compatibility', slug: 'reference/compatibility' },
            { label: '/time', slug: 'reference/time' },
            { label: '/frames', slug: 'reference/frames' },
            { label: '/geodesy', slug: 'reference/geodesy' },
            { label: '/vocab', slug: 'reference/vocab' },
            { label: '/kepler', slug: 'reference/kepler' },
            { label: '/interpolation + /mean-elements', slug: 'reference/sampled-orbits' },
            { label: '/models/earth-epv00', slug: 'reference/earth-epv00' },
            { label: '/observer', slug: 'reference/observer' },
            { label: '/events', slug: 'reference/events' },
            { label: '/sgp4', slug: 'reference/sgp4' },
            { label: '/vsop87a/*', slug: 'reference/vsop87a' }
          ]
        },
        {
          label: 'Migration',
          translations: { ja: '移行' },
          items: [
            { label: 'Migration Map', translations: { ja: '移行ガイド一覧' }, slug: 'migration' },
            { label: 'v3.1 to v3.2', translations: { ja: 'v3.1からv3.2' }, slug: 'migration/v3-1-to-v3-2' },
            { label: 'v2.4.1 to v3.1', translations: { ja: 'v2.4.1からv3.1' }, slug: 'migration/v2-4-1-to-v3-1' },
            { label: 'v3.0 to v3.1', translations: { ja: 'v3.0からv3.1' }, slug: 'migration/v3-0-to-v3-1' }
          ]
        },
        {
          label: 'Development and Models',
          translations: { ja: '開発とモデル' },
          items: [
            { label: 'Overview', translations: { ja: '概要' }, slug: 'development' },
            { label: 'Version and Provenance', translations: { ja: 'バージョンとprovenance' }, slug: 'development/version' },
            { label: 'Environments', translations: { ja: '対応環境' }, slug: 'development/environments' },
            { label: 'Numerical Sources', translations: { ja: '数値モデルの出典' }, slug: 'development/numerical-sources' },
            { label: 'Fixtures', translations: { ja: 'Fixture' }, slug: 'development/fixtures' },
            { label: 'Package Architecture', translations: { ja: 'Package構造' }, slug: 'development/package-architecture' },
            { label: 'Contributing', translations: { ja: '貢献方法' }, slug: 'development/contributing' }
          ]
        }
      ]
    })
  ]
});
