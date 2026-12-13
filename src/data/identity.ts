// The paths below are exported from the projects' own app resources.
const svg = new Set([
  'voice',
  'express',
  'spark',
  'notice',
  'skylark',
  'moontone',
  'codec',
  'route',
  'sleep',
  'awake',
  'update',
  'fetch',
  'tankv3',
  'mist',
])
const bitmap = new Set([
  'purelisten',
  'perf',
  'zoom',
  'glass',
  'class',
  'bili',
  'playlist',
  'aitank',
])
export function iconFor(id: string) {
  return svg.has(id)
    ? '/icons/' + id + '.svg'
    : bitmap.has(id)
      ? '/icons/' + id + '.webp'
      : undefined
}

export const colors: Record<string, string> = {
  voice: '#81cdb9',
  purelisten: '#7f68d2',
  express: '#ffad79',
  spark: '#a9abff',
  notice: '#91c885',
  skylark: '#72b99d',
  moontone: '#689ee5',
  aitank: '#39c6b4',
  tankv3: '#55d9ee',
  sandlab: '#e3b04b',
  tallworld: '#63b3ed',
  codec: '#afa6ff',
  sleep: '#635ea6',
  awake: '#6abbff',
  route: '#9387ea',
  bili: '#9ddbee',
  perf: '#6caffc',
  glass: '#82b3bc',
  playlist: '#f397ad',
  class: '#fc9a81',
  fetch: '#70c2af',
  update: '#72c695',
  zoom: '#94c3ff',
  iterator: '#adbfde',
  levitation: '#cee6ed',
  memorie: '#a6495a',
  mist: '#4f79b8',
  liquid: '#008c8d',
  lyric: '#2d7a59',
  lidsleep: '#3b5c9e',
}
