/** Card/tile colourways shared by the colour tiles and two-up cards. */
const tones = ['blue', 'grey', 'ink', 'teal', 'yellow', 'guava', 'pumpkin'] as const
export type Tone = (typeof tones)[number]

export const toneClass: Record<Tone, string> = {
  blue: 'bg-cw-blue text-cw-paper',
  grey: 'bg-cw-grey text-cw-ink',
  ink: 'bg-cw-ink text-cw-bg',
  teal: 'bg-cw-accent text-cw-ink',
  yellow: 'bg-cw-yellow-tile text-cw-ink',
  guava: 'bg-cw-guava text-cw-ink',
  pumpkin: 'bg-cw-pumpkin text-cw-ink',
}

/** Pill shown on a card: dark on light tones, light on dark tones. */
export const tonePill: Record<Tone, string> = {
  blue: 'cw-pill-light',
  grey: 'cw-pill-ink',
  ink: 'cw-pill-accent',
  teal: 'cw-pill-ink',
  yellow: 'cw-pill-ink',
  guava: 'cw-pill-ink',
  pumpkin: 'cw-pill-ink',
}

export const asTone = (value: unknown): Tone =>
  (tones as readonly unknown[]).includes(value) ? (value as Tone) : 'grey'

/** Split a textarea on newlines for display headings. */
export const lines = (text?: string | null) =>
  (text || '')
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean)
