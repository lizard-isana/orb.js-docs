import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  site: 'https://lizard-isana.github.io',
  base: '/orb.js-docs',
  integrations: [
    starlight({
      title: 'orb.js',
      description: 'Astronomical calculation library documentation',
      locales: {
        root: { label: 'English', lang: 'en' },
        ja: { label: '日本語', lang: 'ja' }
      },
      social: [
        {
          icon: 'github',
          label: 'GitHub',
          href: 'https://github.com/lizard-isana/orb.js'
        }
      ],
      sidebar: [
        {
          label: 'Start Here',
          translations: { ja: 'はじめに' },
          items: [
            { label: 'Overview', translations: { ja: '概要' }, slug: '' },
            { label: 'Quick Start', translations: { ja: 'クイックスタート' }, slug: 'start-here/quick-start' }
          ]
        },
        {
          label: 'API Reference',
          translations: { ja: 'APIリファレンス' },
          items: [
            { label: 'Package Root', translations: { ja: 'パッケージルート' }, slug: 'reference/package-root' },
            { label: '/time', slug: 'reference/time' },
            { label: '/frames', slug: 'reference/frames' },
            { label: '/vsop87a/*', slug: 'reference/vsop87a' }
          ]
        }
      ]
    })
  ]
});
