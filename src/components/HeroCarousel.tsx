import { useCallback, useEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react'
import { cx } from '../lib/format'
import { prefersReducedMotion } from './motion'
import { PageIndicator, TextLink } from './ui'
import s from './HeroCarousel.module.css'

export interface HeroSlide {
  image: string
  overline: string
  headline: string
  sub: string
  link: string
  to: string
  /** 사진에서 보여줄 위치 (object-position) */
  focus?: string
}

const SWIPE_MIN = 40
const SLIDE_MS = 720

/**
 * 홈 히어로 슬라이드.
 * - 자동으로 넘어가요. 누르고 있는 동안, 탭이 가려진 동안에는 멈춰요
 * - 좌우로 밀어서 넘길 수 있어요
 * - 움직임 줄이기를 켜 둔 기기에서는 자동으로 넘어가지 않아요
 */
export function HeroCarousel({ slides, onOpen, interval = 5000 }: { slides: HeroSlide[]; onOpen: (to: string) => void; interval?: number }) {
  const n = slides.length
  const [{ index, prev, dir }, setState] = useState<{ index: number; prev: number | null; dir: -1 | 0 | 1 }>({ index: 0, prev: null, dir: 0 })
  const [held, setHeld] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [autoplay] = useState(() => !prefersReducedMotion() && n > 1)
  const start = useRef<number | null>(null)
  const swiped = useRef(false)

  const go = useCallback((d: 1 | -1) => setState((st) => ({ index: (st.index + d + n) % n, prev: st.index, dir: d })), [n])

  // 나가는 슬라이드는 전환이 끝나면 치워요
  useEffect(() => {
    if (prev === null) return
    const t = setTimeout(() => setState((st) => ({ ...st, prev: null })), SLIDE_MS + 40)
    return () => clearTimeout(t)
  }, [index, prev])

  useEffect(() => {
    const onVisibility = () => setHidden(document.hidden)
    document.addEventListener('visibilitychange', onVisibility)
    return () => document.removeEventListener('visibilitychange', onVisibility)
  }, [])

  const end = (x: number) => {
    if (start.current === null) return
    const dx = x - start.current
    start.current = null
    setHeld(false)
    if (Math.abs(dx) >= SWIPE_MIN) {
      swiped.current = true
      go(dx < 0 ? 1 : -1)
    }
  }
  const onDown = (e: PointerEvent) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return
    start.current = e.clientX
    swiped.current = false
    setHeld(true)
  }

  return (
    <section
      className={s.hero}
      aria-roledescription="carousel"
      aria-label="추천 컬렉션"
      onPointerDown={onDown}
      onPointerUp={(e) => end(e.clientX)}
      onPointerLeave={(e) => end(e.clientX)}
      onPointerCancel={() => {
        start.current = null
        setHeld(false)
      }}
      onClickCapture={(e) => {
        // 밀어서 넘긴 직후의 클릭은 링크로 넘어가지 않게 막아요
        if (!swiped.current) return
        swiped.current = false
        e.preventDefault()
        e.stopPropagation()
      }}
    >
      {slides.map((slide, i) => {
        const active = i === index
        const leaving = i === prev
        return (
          <div
            key={slide.image}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} / ${n}`}
            aria-hidden={!active}
            className={cx(s.slide, active && s.active, active && (dir === 1 ? s.inNext : dir === -1 ? s.inPrev : s.inFirst), leaving && (dir === 1 ? s.outNext : s.outPrev))}
          >
            <div className={s.media}>
              <img src={slide.image} alt="" draggable={false} style={{ objectPosition: slide.focus }} />
            </div>
            <div className={s.content}>
              <div className={s.copy}>
                <div className={s.headline}>
                  <p className={cx(s.line, 't-overline-md')} style={{ '--i': 0 } as CSSProperties}>
                    {slide.overline}
                  </p>
                  <h2 className={cx(s.line, 't-heading-2xl')} style={{ '--i': 1 } as CSSProperties}>
                    {slide.headline}
                  </h2>
                </div>
                <p className={cx(s.line, s.sub, 't-body-sm')} style={{ '--i': 2 } as CSSProperties}>
                  {slide.sub}
                </p>
              </div>
              <span className={s.line} style={{ '--i': 3 } as CSSProperties}>
                <TextLink tone="onImage" onClick={() => onOpen(slide.to)}>
                  {slide.link}
                </TextLink>
              </span>
            </div>
          </div>
        )
      })}

      <span className={s.indicator} aria-live="polite">
        <PageIndicator>
          <span key={index} className={s.count}>
            {index + 1}
          </span>
          <span>{`\u00a0/ ${n}`}</span>
        </PageIndicator>
      </span>

      {autoplay && (
        <span className={s.progress} aria-hidden="true">
          <i key={index} style={{ animationDuration: `${interval}ms`, animationPlayState: held || hidden ? 'paused' : 'running' }} onAnimationEnd={() => go(1)} />
        </span>
      )}
    </section>
  )
}
