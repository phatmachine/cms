/** Card/tile colourways shared by the colour tiles and two-up cards. */
export type Tone = 'blue' | 'grey' | 'ink' | 'teal' | 'yellow'

export const toneClass: Record<Tone, string> = {
  blue: 'bg-cw-blue text-cw-paper',
  grey: 'bg-cw-grey text-cw-ink',
  ink: 'bg-cw-ink text-cw-bg',
  teal: 'bg-cw-accent text-cw-ink',
  yellow: 'bg-cw-yellow text-cw-ink',
}

/** Pill shown on a card: dark on light tones, light on dark tones. */
export const tonePill: Record<Tone, string> = {
  blue: 'cw-pill-light',
  grey: 'cw-pill-ink',
  ink: 'cw-pill-accent',
  teal: 'cw-pill-ink',
  yellow: 'cw-pill-ink',
}

export const asTone = (value: unknown): Tone =>
  value === 'blue' || value === 'grey' || value === 'ink' || value === 'teal' || value === 'yellow'
    ? value
    : 'grey'

/** Split a textarea on newlines for display headings. */
export const lines = (text?: string | null) =>
  (text || '')
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean)
