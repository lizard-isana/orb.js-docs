// Data shared by Astro and the offline repository indexes. Order is editorial.
import evidence from '../api/targets/evidence.json' with { type: 'json' };
import positions from './positions.json' with { type: 'json' };
import events from './events.json' with { type: 'json' };
import satellites from './satellites.json' with { type: 'json' };
import orbits from './orbits.json' with { type: 'json' };
import coordinates from './coordinates.json' with { type: 'json' };
import validation from './validation.json' with { type: 'json' };

export const topics = [positions, events, satellites, orbits, coordinates, validation];
export const inputs = {
  time: { en: 'Date or time', ja: '日時・時刻' },
  site: { en: 'Observing site', ja: '観測地点' },
  interval: { en: 'Time interval', ja: '探索期間' },
  tle: { en: 'Satellite TLE', ja: '人工衛星のTLE' },
  elements: { en: 'Orbital elements', ja: '軌道要素' },
  state: { en: 'Position or state vector', ja: '位置・状態ベクトル' },
  direction: { en: 'Right ascension and declination', ja: '赤経・赤緯' },
  function: { en: 'Time-dependent function', ja: '時刻の関数' },
  runtime: { en: 'Runtime or tokens', ja: '実行環境・識別子' }
};

export function tasksFor(version) {
  return topics.flatMap(topic => topic.tasks.flatMap(({ versions, also = [], ...base }) => {
    // Reference pages follow the evidence target even during a manual preview.
    const reference = base.page.startsWith('reference/');
    const target = reference ? evidence.version : version;
    // A new example can opt out of a historical release without inventing an old API.
    if (versions?.[target] === null) return [];
    const task = { ...base, ...versions?.[target] };
    const anchor = reference ? task.anchor : 'task-' + task.id;
    return {
      ...task,
      topics: [topic.id, ...also],
      example: 'examples/' + target + '/' + task.example,
      href: task.page + '/#' + anchor
    };
  }));
}
