import { skylarkDetails } from './skylark'
import { audioSysDetails } from './audio-sys'
import { productivityDetails } from './productivity'
import { labDetails } from './lab'
import type { ProjectDetail } from './types'

export type {
  ProjectArchitectureNote,
  ProjectDetail,
  ProjectEdition,
  ProjectHighlight,
  ProjectMotif,
  ProjectSpec,
  ProjectStep,
} from './types'

export const details: Record<string, ProjectDetail> = {
  ...skylarkDetails,
  ...audioSysDetails,
  ...productivityDetails,
  ...labDetails,
}

export function detailFor(id: string): ProjectDetail {
  const detail = details[id]
  if (!detail) throw new Error(`Missing ProjectDetail for project "${id}"`)
  return detail
}
