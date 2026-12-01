'use client'
import { useHeaderTheme } from '@/providers/HeaderTheme'
import { usePathname } from 'next/navigation'
import Link from 'next/link'
import React, { useEffect, useState } from 'react'

import type { Header } from '@/payload-types'

import { CMSLink } from '@/components/Link'
import { cn } from '@/utilities/ui'
import { MenuPanel } from './MenuPanel'

interface HeaderClientProps {
  data: Header
}

const barClass = 'absolute left-0 w-[22px] h-[1.5px] bg-current origin-center [transition:transform_220ms_ease]'
const navLinkClass = 'no-underline opacity-100 hover:opacity-70 [transition:opacity_0.3s_ease]'

/**
 * Colourway nav (design canvas FieldUnit.dc.html): fixed, three equal
 * columns, 10px tracked mono, no background. The whole bar is
 * `mix-blend-mode: difference` in paper white, so it reads dark on paper and
 * light on photography without a scroll state.
 *
 * The blended <nav> must stay a direct child of the page (no fixed,
 * z-indexed or transformed wrapper): any ancestor that creates a stacking
 * context would isolate the blend and the bar would just render white. The
 * mobile menu panel is therefore a sibling, not a child.
 *
 * The bar is fixed, so it no longer takes up height. The spacer below keeps
 * the old --header-height gap that every page and hero is laid out against.
 */
export const HeaderClient: React.FC<HeaderClientProps> = ({ data }) => {
  const [menuOpen, setMenuOpen] = useState(false)
  const { setHeaderTheme } = useHeaderTheme()
  const pathname = usePathname()

  useEffect(() => {
    setHeaderTheme(null)
    setMenuOpen(false)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname])

  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen])

  const navItems = data?.navItems || []
  const cta = data?.enableCtaLink ? data.ctaLink : undefined

  return (
    <>
      <nav
        aria-label="Main"
        className="cw-scope fixed top-[var(--admin-bar-height,0px)] left-0 z-[10001] grid w-full grid-cols-3 items-center px-8 py-[22px] max-sm:grid-cols-[1fr_auto] max-sm:px-5 max-sm:py-4 font-rtm-mono-label text-[10px] uppercase tracking-[0.15em] text-cw-paper mix-blend-difference"
      >
        <Link className={cn(navLinkClass, 'justify-self-start whitespace-nowrap')} href="/">
          [ Rethink the Machine ]
        </Link>

        <div className="text-center max-sm:hidden">
          {navItems.map(({ link }, i) => (
            <CMSLink
              key={i}
              {...link}
              appearance="inline"
              className={cn(navLinkClass, 'mx-3 inline-block')}
            />
          ))}
        </div>

        <div className="flex items-center justify-end gap-5">
          {cta && <CMSLink {...cta} appearance="inline" className={cn(navLinkClass, 'max-sm:hidden')} />}
          <button
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
            className="sm:hidden -m-3 flex border-0 bg-transparent p-3 text-current"
            onClick={() => setMenuOpen((open) => !open)}
            type="button"
          >
            <span className="relative block h-4 w-[22px]">
              <span
                className={cn(barClass, 'top-[4px]', menuOpen && '[transform:translateY(3.5px)_rotate(20deg)]')}
              />
              <span
                className={cn(barClass, 'top-[11px]', menuOpen && '[transform:translateY(-3.5px)_rotate(-20deg)]')}
              />
            </span>
          </button>
        </div>
      </nav>

      <div aria-hidden="true" className="h-[var(--header-height)] shrink-0" />

      <MenuPanel
        ctaLink={cta}
        footerLinks={data?.footerLinks}
        footerNote={data?.footerNote}
        isOpen={menuOpen}
        navItems={navItems}
        onClose={() => setMenuOpen(false)}
      />
    </>
  )
}
