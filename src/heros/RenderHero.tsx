import React from 'react'

import type { Page } from '@/payload-types'

import { ColourwayHero } from '@/heros/Colourway'
import { HighImpactHero } from '@/heros/HighImpact'
import { LowImpactHero } from '@/heros/LowImpact'
import { MediumImpactHero } from '@/heros/MediumImpact'
import { NebulaHero } from '@/heros/Nebula'
import { PaperHero } from '@/heros/PaperHero'
import { SignalCarouselHero } from '@/heros/SignalCarousel'

const heroes = {
  colourway: ColourwayHero,
  highImpact: HighImpactHero,
  lowImpact: LowImpactHero,
  mediumImpact: MediumImpactHero,
  nebula: NebulaHero,
  paper: PaperHero,
  signalCarousel: SignalCarouselHero,
}

export const RenderHero: React.FC<Page['hero']> = (props) => {
  const { type } = props || {}

  if (!type || type === 'none') return null

  const HeroToRender = heroes[type]

  if (!HeroToRender) return null

  return <HeroToRender {...props} />
}
