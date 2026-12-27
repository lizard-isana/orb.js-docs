import { build } from 'esbuild';
import { readFileSync, writeFileSync } from 'node:fs';

const { outputFiles } = await build({
  stdin: {
    contents: `import { display } from './observe-mars.mjs';
      document.querySelector('#mars').textContent = JSON.stringify(display, null, 2);`,
    resolveDir: process.cwd()
  },
  bundle: true, write: false, platform: 'browser', format: 'iife',
  target: 'es2020', legalComments: 'inline'
});
const code = outputFiles[0].text;
if (/<\/script/i.test(code)) throw new Error('Unexpected inline script terminator');

const pkg = import.meta.resolve('@lizard-isana/orb/package.json');
const notices = ['MIT-LICENSE', 'src/models/earth-epv00/LICENSE-ERFA',
  'src/sgp4/LICENSE-python-sgp4'].map(file => readFileSync(new URL(file, pkg), 'utf8'));
const credits = notices.join('\n').replaceAll('&', '&amp;').replaceAll('<', '&lt;');
writeFileSync('mars.html', `<!doctype html><meta charset="utf-8">
<title>Mars over Tokyo</title><pre id="mars"></pre>
<details><summary>Licenses</summary><pre>${credits}</pre></details>
<script>${code}</script>`);
