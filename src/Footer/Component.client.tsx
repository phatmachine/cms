'use client'

import React, { useEffect, useRef } from 'react'

import type { Footer as FooterType } from '@/payload-types'

import { CMSLink, resolveHref } from '@/components/Link'

type FooterClientProps = {
  data: FooterType | null
}

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)

/**
 * Weak-signal 80s TV distortion over the footer. Once the footer is 30% in
 * view it runs once: 0.9s of full breakup, then 2.6s clearing with relapses at
 * 1.75s and 2.6s, then a clean frame. Re-arms when the footer leaves. Ported
 * from the design canvas (FieldUnit.dc.html, rtmSignal); skipped entirely
 * under reduced motion.
 */
function startSignal(box: HTMLElement): (() => void) | null {
  if (prefersReducedMotion()) return null
  const text = box.querySelector<HTMLElement>('[data-sig-text]')
  const disp = box.querySelector('[data-sig-disp]')
  const turb = box.querySelector('[data-sig-turb]')
  const cv = box.querySelector<HTMLCanvasElement>('[data-sig-noise]')
  const scan = box.querySelector<HTMLElement>('[data-sig-scan]')
  const roll = box.querySelector<HTMLElement>('[data-sig-roll]')
  const vig = box.querySelector<HTMLElement>('[data-sig-vig]')
  if (!text || !disp || !turb || !cv || !scan || !roll || !vig) return null
  const cx = cv.getContext('2d')
  if (!cx) return null

  let img: ImageData | null = null
  const sizeNoise = () => {
    cv.width = Math.max(80, Math.round(box.clientWidth / 2))
    cv.height = Math.max(60, Math.round(box.clientHeight / 2))
    img = cx.createImageData(cv.width, cv.height)
  }
  sizeNoise()

  const smooth = (x: number) => x * x * (3 - 2 * x)
  let raf: number | null = null
  let visible = false
  let burst = 0
  let rollY = 0
  let seed = 3
  const t0 = performance.now()

  // An event, not a scroll position: when the footer is 30% in view the
  // signal drops out, holds broken for a beat, then pulls into focus with two
  // brief relapses and locks sharp. Re-arms once the footer leaves the view.
  const HOLD = 0.9
  const CLEAR = 2.6
  const END = HOLD + CLEAR + 0.3
  let seqStart: number | null = null
  let armed = true

  const intensity = (now: number) => {
    if (seqStart == null) return 0
    const t = (now - seqStart) / 1000
    if (t >= END) return 0
    if (t < HOLD) return 1
    const base = 1 - smooth(Math.min(1, (t - HOLD) / CLEAR))
    const relapse =
      0.85 * Math.exp(-Math.pow((t - 1.75) / 0.09, 2)) +
      0.55 * Math.exp(-Math.pow((t - 2.6) / 0.07, 2))
    return Math.min(1, base + relapse)
  }

  const clear = () => {
    text.style.filter = 'none'
    text.style.transform = 'none'
    text.style.textShadow = 'none'
    text.style.opacity = '1'
    cv.style.opacity = '0'
    scan.style.opacity = '0'
    roll.style.opacity = '0'
    vig.style.opacity = '0'
  }

  const frame = (now: number) => {
    raf = null
    const I = intensity(now)
    if (Math.random() < 0.05 * I) burst = 1
    burst *= 0.86
    const k = Math.min(1, I + burst * I * 0.9)
    if (k < 0.004) {
      clear()
    } else {
      const tt = (now - t0) / 1000
      seed = (seed + 1) % 97
      turb.setAttribute('seed', String(seed))
      turb.setAttribute('baseFrequency', '0.0006 ' + (0.08 + 0.32 * Math.random() * k).toFixed(3))
      disp.setAttribute('scale', (k * 110 + burst * 120).toFixed(1))
      const ab = k * 8 + burst * 10
      text.style.textShadow = `${ab.toFixed(1)}px 0 rgba(255,40,80,${(0.55 * k).toFixed(2)}), ${(-ab).toFixed(1)}px 0 rgba(0,190,255,${(0.55 * k).toFixed(2)})`
      text.style.filter = `url(#rtm-signal) blur(${(k * 2).toFixed(2)}px) contrast(${(1 + k * 0.35).toFixed(2)}) brightness(${(1 + (Math.random() - 0.5) * 0.18 * k).toFixed(3)}) saturate(${(1 - k * 0.5).toFixed(2)})`
      const jump = (Math.random() < 0.14 * k ? (Math.random() - 0.5) * 50 * k : 0) + Math.sin(tt * 31) * 1.5 * k
      const vhold = burst > 0.3 ? (Math.random() - 0.5) * 24 * burst : 0
      text.style.transform = `translate3d(${jump.toFixed(1)}px,${vhold.toFixed(1)}px,0) skewX(${((Math.random() - 0.5) * 1.5 * k).toFixed(2)}deg)`
      text.style.opacity = (1 - (Math.random() < 0.08 * k ? 0.5 * k : 0)).toFixed(2)
      if (img) {
        const d = img.data
        const W = cv.width
        for (let i = 0, px = 0; i < d.length; i += 4, px++) {
          const row = (px / W) | 0
          const v = 130 + Math.random() * 125 - (row % 3 === 0 ? 40 : 0)
          d[i] = d[i + 1] = d[i + 2] = v
          d[i + 3] = 255
        }
        cx.putImageData(img, 0, 0)
      }
      cv.style.opacity = (k * 0.6).toFixed(3)
      vig.style.opacity = (k * 0.9).toFixed(3)
      scan.style.opacity = k > 0.02 ? (0.25 + k * 0.75).toFixed(3) : '0'
      rollY = (rollY + 0.6 + k * 2.4) % 120
      roll.style.top = `${rollY - 14}%`
      roll.style.opacity = (k * 0.9).toFixed(3)
    }
    const running = seqStart != null && (now - seqStart) / 1000 < END
    if (visible && running) raf = requestAnimationFrame(frame)
    else if (!running) {
      seqStart = null
      clear()
    }
  }

  const io = new IntersectionObserver(
    (entries) => {
      const r = entries[0]?.intersectionRatio ?? 0
      visible = r > 0
      if (!visible) {
        // Left mid-sequence: drop it, or the next glimpse shows a frozen,
        // distorted frame until the footer passes 30% again.
        seqStart = null
        if (raf != null) cancelAnimationFrame(raf)
        raf = null
        clear()
      }
      if (r < 0.04) armed = true
      if (armed && r >= 0.3) {
        armed = false
        seqStart = performance.now()
        if (raf == null) raf = requestAnimationFrame(frame)
      }
    },
    { threshold: [0, 0.04, 0.15, 0.3, 0.5] },
  )
  io.observe(box)
  window.addEventListener('resize', sizeNoise)

  return () => {
    io.disconnect()
    window.removeEventListener('resize', sizeNoise)
    if (raf != null) cancelAnimationFrame(raf)
    clear()
  }
}

type Voice = 'blip' | 'hat' | 'kick' | 'snare'

/**
 * Spring pads: widths follow the pointer on springs; pressing a pad plays a
 * K.O.-style hit from a tiny Web Audio synth (no samples). Sound only starts
 * after a press, so nothing plays on hover until the reader has opted in.
 * Ported from the design canvas (FieldUnit.dc.html, rtmPads).
 */
function startPads(row: HTMLElement): () => void {
  const pads = Array.from(row.querySelectorAll<HTMLElement>('[data-g]'))
  const base = pads.map((p) => Number(p.dataset.g))
  const sum = base.reduce((a, b) => a + b, 0)
  const reduce = prefersReducedMotion()
  const w = base.map((g) => ({ t: g, v: 0, x: g }))
  const d = pads.map(() => ({ v: 0, x: 1 }))
  let mx: number | null = null
  let lastMx: number | null = null
  let raf: number | null = null
  let last = 0
  let ctx: AudioContext | null = null
  let hoverIdx = -1
  const K = 210
  const C = 13
  const KD = 520
  const CD = 15

  const centres = () => {
    let acc = 0
    return base.map((g) => {
      const c = (acc + g / 2) / sum
      acc += g
      return c
    })
  }
  const targets = () => {
    const cs = centres()
    w.forEach((s, i) => {
      if (mx == null) {
        s.t = base[i]
        return
      }
      const infl = Math.exp(-Math.pow((mx - cs[i]) / 0.16, 2))
      s.t = base[i] * (1 - 0.4 * infl)
    })
  }
  const step = (ts: number) => {
    const dt = Math.min(0.032, (ts - (last || ts)) / 1000 || 0.016)
    last = ts
    let moving = false
    w.forEach((s, i) => {
      const a = -K * (s.x - s.t) - C * s.v
      s.v += a * dt
      s.x += s.v * dt
      if (Math.abs(s.v) > 0.002 || Math.abs(s.x - s.t) > 0.002) moving = true
      pads[i].style.flexGrow = Math.max(0.15, s.x).toFixed(4)
    })
    d.forEach((s, i) => {
      const a = -KD * (s.x - 1) - CD * s.v
      s.v += a * dt
      s.x += s.v * dt
      if (Math.abs(s.v) > 0.002 || Math.abs(s.x - 1) > 0.001) moving = true
      pads[i].style.transform = `scaleY(${s.x.toFixed(4)})`
    })
    raf = moving ? requestAnimationFrame(step) : null
    if (raf == null) last = 0
  }
  const kick = () => {
    if (reduce) return
    if (raf == null) raf = requestAnimationFrame(step)
  }

  const audio = () => {
    if (!ctx) {
      const A =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
      if (!A) return null
      ctx = new A()
    }
    if (ctx.state === 'suspended') void ctx.resume()
    return ctx
  }
  const noise = (a: AudioContext, len: number) => {
    const b = a.createBuffer(1, Math.floor(a.sampleRate * len), a.sampleRate)
    const ch = b.getChannelData(0)
    for (let i = 0; i < ch.length; i++) ch[i] = Math.random() * 2 - 1
    const n = a.createBufferSource()
    n.buffer = b
    return n
  }
  const play = (voice: Voice, vol: number) => {
    const a = ctx
    if (!a) return
    const t = a.currentTime
    const out = a.createGain()
    out.gain.value = vol
    out.connect(a.destination)
    const env = (node: AudioNode, peak: number, dec: number) => {
      const g = a.createGain()
      g.gain.setValueAtTime(peak, t)
      g.gain.exponentialRampToValueAtTime(0.0008, t + dec)
      node.connect(g)
      g.connect(out)
    }
    if (voice === 'kick') {
      const o = a.createOscillator()
      o.type = 'sine'
      o.frequency.setValueAtTime(160, t)
      o.frequency.exponentialRampToValueAtTime(42, t + 0.22)
      env(o, 1, 0.45)
      o.start(t)
      o.stop(t + 0.5)
      const c = noise(a, 0.02)
      env(c, 0.25, 0.02)
      c.start(t)
    }
    if (voice === 'blip') {
      const o = a.createOscillator()
      o.type = 'square'
      o.frequency.setValueAtTime(1320, t)
      o.frequency.exponentialRampToValueAtTime(880, t + 0.06)
      env(o, 0.22, 0.16)
      o.start(t)
      o.stop(t + 0.2)
    }
    if (voice === 'hat') {
      const n = noise(a, 0.08)
      const f = a.createBiquadFilter()
      f.type = 'highpass'
      f.frequency.value = 7200
      n.connect(f)
      env(f, 0.5, 0.06)
      n.start(t)
    }
    if (voice === 'snare') {
      const n = noise(a, 0.2)
      const f = a.createBiquadFilter()
      f.type = 'bandpass'
      f.frequency.value = 1900
      f.Q.value = 0.8
      n.connect(f)
      env(f, 0.7, 0.17)
      n.start(t)
      const o = a.createOscillator()
      o.type = 'triangle'
      o.frequency.setValueAtTime(220, t)
      o.frequency.exponentialRampToValueAtTime(150, t + 0.08)
      env(o, 0.5, 0.1)
      o.start(t)
      o.stop(t + 0.15)
    }
  }
  const hit = (i: number) => {
    d[i].v -= 3.2
    w[i].v -= 6
    pads.forEach((_, j) => {
      if (j !== i) w[j].v += 2 * Math.exp(-Math.abs(j - i))
    })
    kick()
  }

  const onMove = (e: PointerEvent) => {
    const r = row.getBoundingClientRect()
    const nx = (e.clientX - r.left) / r.width
    const vel = lastMx == null ? 0 : nx - lastMx
    lastMx = nx
    mx = nx
    targets()
    const cs = centres()
    w.forEach((s, i) => {
      const infl = Math.exp(-Math.pow((nx - cs[i]) / 0.16, 2))
      s.v -= Math.min(0.9, Math.abs(vel) * 20) * infl * base[i]
    })
    const idx = pads.findIndex((p) => {
      const b = p.getBoundingClientRect()
      return e.clientX >= b.left && e.clientX <= b.right
    })
    if (idx !== -1 && idx !== hoverIdx) {
      hoverIdx = idx
      if (ctx && ctx.state === 'running') play(pads[idx].dataset.voice as Voice, 0.18)
    }
    kick()
  }
  const onLeave = () => {
    mx = null
    lastMx = null
    hoverIdx = -1
    targets()
    kick()
  }
  const onDown = (e: PointerEvent) => {
    const i = pads.indexOf(e.currentTarget as HTMLElement)
    if (audio()) play(pads[i].dataset.voice as Voice, 0.9)
    hit(i)
  }
  const onKey = (e: KeyboardEvent) => {
    if (e.key !== 'Enter' && e.key !== ' ') return
    const i = pads.indexOf(e.currentTarget as HTMLElement)
    if (audio()) play(pads[i].dataset.voice as Voice, 0.9)
    hit(i)
  }

  row.addEventListener('pointermove', onMove)
  row.addEventListener('pointerleave', onLeave)
  pads.forEach((p) => {
    p.addEventListener('pointerdown', onDown)
    p.addEventListener('keydown', onKey)
  })
  return () => {
    row.removeEventListener('pointermove', onMove)
    row.removeEventListener('pointerleave', onLeave)
    pads.forEach((p) => {
      p.removeEventListener('pointerdown', onDown)
      p.removeEventListener('keydown', onKey)
    })
    if (raf != null) cancelAnimationFrame(raf)
    if (ctx) void ctx.close()
  }
}

const linkClass = 'no-underline opacity-80 hover:opacity-100 [transition:opacity_0.2s_ease]'

export const FooterClient: React.FC<FooterClientProps> = ({ data }) => {
  const footerRef = useRef<HTMLElement>(null)
  const padsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const offSignal = footerRef.current ? startSignal(footerRef.current) : null
    const offPads = padsRef.current ? startPads(padsRef.current) : null
    return () => {
      offSignal?.()
      offPads?.()
    }
  }, [])

  const {
    copyrightText,
    disclosure,
    legalLinks,
    padSignature,
    topCenter,
    topLeft,
    topRight,
    wordmark,
  } = data || {}

  const words = (wordmark || 'Rethink the machine').trim().split(/\s+/)

  // Legal links that lead somewhere: a URL, or a published page/post. A link
  // to a draft (never-published) page would 404 for visitors, and one whose
  // page was deleted has no href, so both are left out.
  const legal = (legalLinks || []).filter(({ link }) => {
    const target = link?.type === 'reference' ? link.reference?.value : null
    if (target && typeof target === 'object' && '_status' in target) {
      if (target._status !== 'published') return false
    }
    return Boolean(link?.label && resolveHref(link))
  })

  const toTop = (e: React.MouseEvent) => {
    e.preventDefault()
    window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
  }

  return (
    <footer
      className="cw-scope relative min-h-screen overflow-hidden bg-cw-footer text-cw-pad-ink"
      ref={footerRef}
    >
      <svg aria-hidden="true" className="absolute" focusable="false" height="0" width="0">
        <filter
          colorInterpolationFilters="sRGB"
          height="120%"
          id="rtm-signal"
          width="120%"
          x="-10%"
          y="-10%"
        >
          <feTurbulence
            baseFrequency="0.0008 0.09"
            data-sig-turb=""
            numOctaves={1}
            result="n"
            seed={3}
            type="fractalNoise"
          />
          <feColorMatrix
            in="n"
            result="nx"
            type="matrix"
            values="1 0 0 0 0  0 0 0 0 0.5  0 0 0 0 0  0 0 0 1 0"
          />
          <feDisplacementMap
            data-sig-disp=""
            in="SourceGraphic"
            in2="nx"
            scale={0}
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </svg>

      <div
        className="flex min-h-screen flex-col justify-between bg-cw-footer px-3 pt-[72px] pb-3 [will-change:filter,transform]"
        data-sig-text=""
      >
        <div>
          <div className="cw-m grid grid-cols-3 px-5 text-cw-footer-meta max-sm:grid-cols-2">
            <span>{topLeft}</span>
            <span className="text-center max-sm:hidden">{topCenter}</span>
            <span className="text-right">{topRight}</span>
          </div>

          {legal.length > 0 && (
            <nav
              aria-label="Legal"
              className="cw-m flex flex-wrap justify-end gap-x-5 gap-y-2 px-5 pt-4 text-cw-footer-meta"
            >
              {legal.map(({ link }, i) => (
                <CMSLink appearance="inline" className={linkClass} key={i} {...link} />
              ))}
            </nav>
          )}
        </div>

        <div className="flex flex-wrap items-end justify-between gap-8 px-5 pt-[8vh] pb-[6vh]">
          <p className="m-0 max-w-full font-rtm-display text-[min(17vw,21vh)] font-black uppercase leading-[0.8] tracking-[-0.06em]">
            {words.map((word, i) => (
              <React.Fragment key={i}>
                {i > 0 && <br />}
                {word}
              </React.Fragment>
            ))}
          </p>
          {disclosure && (
            <p className="m-0 max-w-[380px] font-cw-serif text-[20px] leading-[1.35] text-cw-footer-meta">
              {disclosure}
            </p>
          )}
        </div>

        <div className="flex h-[50px] gap-1.5 [touch-action:pan-y]" ref={padsRef}>
          <button
            aria-label={copyrightText ? undefined : 'Sound pad'}
            className="cw-fb bg-cw-pad text-cw-pad-fg"
            data-g="6"
            data-voice="kick"
            style={{ '--g': 6 } as React.CSSProperties}
            type="button"
          >
            {copyrightText}
          </button>
          <a
            className="cw-fb bg-cw-accent text-cw-ink"
            data-g="2"
            data-voice="blip"
            href="#top"
            onClick={toTop}
            style={{ '--g': 2 } as React.CSSProperties}
          >
            ↑ Top
          </a>
          <button
            aria-label="Sound pad"
            className="cw-fb bg-cw-pad"
            data-g="1"
            data-voice="hat"
            style={{ '--g': 1 } as React.CSSProperties}
            type="button"
          />
          <button
            aria-label={padSignature ? undefined : 'Sound pad'}
            className="cw-fb justify-end bg-cw-pad-ink text-cw-footer"
            data-g="3"
            data-voice="snare"
            style={{ '--g': 3 } as React.CSSProperties}
            type="button"
          >
            {padSignature}
          </button>
        </div>
      </div>

      <canvas
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[5] h-full w-full opacity-0 mix-blend-multiply"
        data-sig-noise=""
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[6] opacity-0 [background:repeating-linear-gradient(0deg,rgba(20,20,20,.22)_0_1px,transparent_1px_3px)]"
        data-sig-scan=""
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-[7] h-[18%] opacity-0 [background:linear-gradient(to_bottom,transparent,rgba(242,241,237,.45)_45%,rgba(242,241,237,.15)_62%,transparent)]"
        data-sig-roll=""
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[8] opacity-0 [background:radial-gradient(ellipse_75%_70%_at_50%_50%,transparent_55%,rgba(10,10,10,.55))]"
        data-sig-vig=""
      />
    </footer>
  )
}
