// A range track describes a cursor, a highlighted prefix and an optional pair of arcs.
export type Edit = { index: number; from: number }
export type Limits = { capacity: number; min: number; max: number }
export type Line = { calculation: string; label: string; state?: 'stop active' | 'active' | 'idle' | '' }
export type Frame = {
  cursor: number
  cursorLabel: string
  boundary: number
  boundaryLabel: string
  blocked: boolean
  destination: number
  previous: number
  caption: string
  guide: string
  lines: Line[]
  note: string
}

export type TrackModule = {
  parse: (input: string, limits: Limits) => number[] | null
  simulate: (values: number[], edit?: Edit) => { frames: Frame[]; comparison: string }
}
