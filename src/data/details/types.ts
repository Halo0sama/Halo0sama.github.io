export type ProjectMotif =
  | 'waveform'
  | 'vinyl'
  | 'ledger'
  | 'constellation'
  | 'radar'
  | 'mixer'
  | 'mist'
  | 'glass'
  | 'blueprint'

export interface ProjectSpec {
  label: string
  value: string
}

export interface ProjectHighlight {
  badge: string
  title: string
  detail: string
}

export interface ProjectStep {
  step: string
  title: string
  detail: string
}

export interface ProjectArchitectureNote {
  title: string
  detail: string
}

export interface ProjectEdition {
  name: string
  status: string
  detail: string
}

export interface ProjectDetail {
  eyebrow: string
  motif: ProjectMotif
  specs: ProjectSpec[]
  highlights: ProjectHighlight[]
  workflow: ProjectStep[]
  techStack: string[]
  architecture: ProjectArchitectureNote[]
  editions?: ProjectEdition[]
  usageNote: string
  related: string[]
}
