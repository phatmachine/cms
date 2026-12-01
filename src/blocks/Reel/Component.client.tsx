'use client'

import React, { useEffect, useRef, useState } from 'react'

const pad = (n: number) => String(Math.max(0, Math.floor(n))).padStart(2, '0')
const clock = (t: number) => `${pad(t / 60)}:${pad(t % 60)}`

type ReelClientProps = {
  description?: string | null
  label?: string | null
  poster?: string | null
  src: string
  type?: string | null
}

/**
 * Colourway reel (FieldUnit.dc.html, section 4): a 200vh track whose sticky
 * frame grows from an inset rounded card to full-bleed as it scrolls in,
 * then stays pinned for one screen. Tape-deck controls: play/pause, a
 * ticked seek bar, and a time readout.
 */
export const ReelClient: React.FC<ReelClientProps> = ({ description, label, poster, src, type }) => {
  const trackRef = useRef<HTMLElement>(null)
  const frameRef = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)
  const [t, setT] = useState(0)
  const [dur, setDur] = useState(0)

  useEffect(() => {
    const track = trackRef.current
    const frame = frameRef.current
    if (!track || !frame) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      frame.style.clipPath = 'none'
      return
    }
    let raf: number | null = null
    const ease = (x: number) => x * x * (3 - 2 * x)
    const update = () => {
      raf = null
      const top = track.getBoundingClientRect().top
      const e = ease(Math.min(1, Math.max(0, 1 - top / window.innerHeight)))
      const k = 1 - e
      frame.style.clipPath =
        k < 0.001
          ? 'inset(0 0 round 0px)'
          : `inset(${(k * 10).toFixed(3)}% ${(k * 5).toFixed(3)}% round ${(k * 22).toFixed(1)}px)`
    }
    const onScroll = () => {
      if (raf == null) raf = requestAnimationFrame(update)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    update()
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (raf != null) cancelAnimationFrame(raf)
    }
  }, [])

  useEffect(() => {
    const v = videoRef.current
    if (!v) return
    v.muted = true
    // Metadata and playback can start before hydration attaches the handlers,
    // so read the current state instead of waiting for events.
    if (v.readyState >= 1 && v.duration) setDur(v.duration)
    setPlaying(!v.paused)
    // Autoplay from here rather than the `autoPlay` attribute, so reduced
    // motion can leave the reel paused until the reader presses Play.
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      v.play().catch(() => {})
    }
  }, [])

  const toggle = () => {
    const v = videoRef.current
    if (!v) return
    if (v.paused) v.play().catch(() => {})
    else v.pause()
  }

  const seek = (e: React.MouseEvent<HTMLButtonElement>) => {
    const v = videoRef.current
    if (!v || !v.duration) return
    const r = e.currentTarget.getBoundingClientRect()
    v.currentTime = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)) * v.duration
  }

  const seekKey = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    const v = videoRef.current
    if (!v || !v.duration) return
    if (e.key === 'ArrowRight') v.currentTime = Math.min(v.duration, v.currentTime + 5)
    else if (e.key === 'ArrowLeft') v.currentTime = Math.max(0, v.currentTime - 5)
    else return
    e.preventDefault()
  }

  const pct = dur ? Math.min(100, (t / dur) * 100) : 0

  return (
    <section className="cw-scope relative mb-[120px] h-[200vh]" ref={trackRef}>
      <div className="sticky top-0 h-screen overflow-hidden">
        <div
          className="absolute inset-0 overflow-hidden bg-cw-pad-ink [clip-path:inset(10%_5%_round_22px)] [will-change:clip-path]"
          ref={frameRef}
        >
          <video
            aria-label={description || undefined}
            className="absolute inset-0 h-full w-full object-cover [filter:sepia(0.3)_contrast(1.05)_brightness(0.9)]"
            loop
            muted
            onLoadedMetadata={(e) => setDur(e.currentTarget.duration || 0)}
            onPause={() => setPlaying(false)}
            onPlay={() => setPlaying(true)}
            onTimeUpdate={(e) => setT(e.currentTarget.currentTime)}
            playsInline
            poster={poster || undefined}
            preload="metadata"
            ref={videoRef}
          >
            <source src={src} type={type || undefined} />
          </video>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-[1] [background:linear-gradient(to_bottom,rgba(0,0,0,.35),transparent_18%,transparent_78%,rgba(0,0,0,.5))]"
          />
          {label && <div className="cw-m absolute top-[72px] left-8 z-[2] text-cw-paper">{label}</div>}
          <div className="absolute right-7 bottom-[26px] left-7 z-[2] flex items-center gap-5 text-cw-paper max-sm:right-4 max-sm:left-4 max-sm:gap-3">
            <button
              aria-label={playing ? 'Pause reel' : 'Play reel'}
              className="cw-fc"
              onClick={toggle}
              type="button"
            >
              {playing ? (
                <svg aria-hidden="true" height="12" viewBox="0 0 11 12" width="11">
                  <path d="M0 0h3.5v12H0zM7.5 0H11v12H7.5z" fill="currentColor" />
                </svg>
              ) : (
                <svg aria-hidden="true" height="12" viewBox="0 0 11 12" width="11">
                  <path d="M0 0v12l11-6z" fill="currentColor" />
                </svg>
              )}
              <span className="cw-m">{playing ? 'Pause' : 'Play'}</span>
            </button>
            <button
              aria-label="Seek in reel (left and right arrows skip 5 seconds)"
              className="relative h-7 flex-1 border-0 bg-transparent text-cw-paper"
              onClick={seek}
              onKeyDown={seekKey}
              type="button"
            >
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-1/2 -mt-[5px] h-2.5 [background:repeating-linear-gradient(90deg,rgba(253,252,247,.45)_0_1px,transparent_1px_10%)]"
              />
              <span aria-hidden="true" className="absolute inset-x-0 top-1/2 h-px bg-[rgba(253,252,247,.45)]" />
              <span aria-hidden="true" className="absolute left-0 top-1/2 h-px bg-cw-paper" style={{ width: `${pct}%` }} />
              <span
                aria-hidden="true"
                className="absolute top-1/2 -mt-[9px] -ml-px h-[18px] w-0.5 bg-cw-accent"
                style={{ left: `${pct}%` }}
              />
            </button>
            <span className="cw-m min-w-[104px] text-right max-sm:hidden">
              {clock(t)} / {clock(dur)}
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
