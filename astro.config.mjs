import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  site: 'https://lizard-isana.github.io',
  base: '/orb.js-docs',
  integrations: [
    starlight({
      title: 'orb.js 3.1.1',
      description: 'Documentation for @lizard-isana/orb 3.1.1',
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
            { label: 'Quick Start', translations: { ja: 'クイックスタート' }, slug: 'start-here/quick-start' }
          ]
        },
        {
          label: 'Core Concepts',
          translations: { ja: '基本概念' },
          items: [
            { label: 'Concept Map', translations: { ja: '概念マップ' }, slug: 'concepts' }
          ]
        },
        {
          label: 'Guides',
          translations: { ja: 'ガイド' },
          items: [
            { label: 'Guide Map', translations: { ja: 'ガイド一覧' }, slug: 'guides' }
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
            { label: 'Migration Map', translations: { ja: '移行ガイド一覧' }, slug: 'migration' }
          ]
        },
        {
          label: 'Development and Models',
          translations: { ja: '開発とモデル' },
          items: [
            { label: 'Overview', translations: { ja: '概要' }, slug: 'development' },
            { label: 'Version and Provenance', translations: { ja: 'バージョンとprovenance' }, slug: 'development/version' }
          ]
        }
      ]
    })
  ]
});
