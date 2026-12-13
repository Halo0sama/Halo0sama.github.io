export interface ImageDimensions {
  width: number
  height: number
}

// Intrinsic dimensions of files under public/previews/<id>.webp.
export const previewSizes: Record<string, ImageDimensions> = {
  aitank: { width: 1366, height: 768 },
  codec: { width: 985, height: 870 },
  express: { width: 600, height: 1225 },
  glass: { width: 1400, height: 892 },
  iterator: { width: 1440, height: 1080 },
  levitation: { width: 960, height: 810 },
  liquid: { width: 2400, height: 1800 },
  lyric: { width: 1366, height: 771 },
  mist: { width: 1366, height: 790 },
  moontone: { width: 600, height: 1304 },
  notice: { width: 600, height: 1304 },
  perf: { width: 884, height: 1072 },
  purelisten: { width: 1456, height: 1009 },
  sandlab: { width: 1440, height: 900 },
  skylark: { width: 600, height: 1334 },
  sleep: { width: 600, height: 1334 },
  spark: { width: 330, height: 733 },
  tankv3: { width: 1440, height: 810 },
  voice: { width: 600, height: 1304 },
}

export function previewSizeFor(id: string): ImageDimensions | undefined {
  return previewSizes[id]
}
