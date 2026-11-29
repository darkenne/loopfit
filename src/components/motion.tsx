import { createElement, useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { cx, minusWon, won } from '../lib/format'
import m from './motion.module.css'

export const prefersReducedMotion = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** 화면에 들어오면 한 번 나타나는 래퍼. stagger를 켜면 자식이 차례로 나타나요 */
export function Reveal({
  as = 'div',
  stagger,
  delay = 0,
  className,
  children,
  ...rest
}: {
  as?: 'div' | 'section' | 'ul' | 'ol' | 'dl' | 'nav' | 'p'
  stagger?: boolean
  delay?: number
  className?: string
  children: ReactNode
  id?: string
  'aria-label'?: string
  role?: string
}) {
  const ref = useRef<HTMLElement>(null)
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (!('IntersectionObserver' in window)) {
      setShown(true)
      return
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true)
          io.disconnect()
        }
      },
      { rootMargin: '0px 0px -6% 0px', threshold: 0.05 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return createElement(
    as,
    { ref, className: cx(stagger ? m.stagger : m.reveal, shown && m.in, className), 'data-revealed': shown ? '' : undefined, style: delay ? ({ '--reveal-delay': `${delay}ms` } as CSSProperties) : undefined, ...rest },
    children,
  )
}

/** 값이 바뀌면 이전 값에서 새 값으로 부드럽게 넘어가는 숫자 */
export function useTween(value: number, duration = 480) {
  const [display, setDisplay] = useState(value)
  const from = useRef(value)

  useEffect(() => {
    const start = from.current
    if (start === value) return
    if (prefersReducedMotion()) {
      from.current = value
      setDisplay(value)
      return
    }
    let raf = 0
    const t0 = performance.now()
    const tick = (now: number) => {
      const p = Math.min(1, (now - t0) / duration)
      const eased = 1 - Math.pow(1 - p, 3)
      const current = start + (value - start) * eased
      from.current = current
      setDisplay(current)
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [value, duration])

  return Math.round(display)
}

/** 금액이 바뀔 때 숫자가 굴러가듯 바뀌어요 */
export function AnimatedWon({ value, minus, className }: { value: number; minus?: boolean; className?: string }) {
  const display = useTween(value)
  return <span className={cx(m.num, className)}>{minus ? minusWon(display) : won(display)}</span>
}

/** 닫히는 모션이 끝날 때까지 화면에 남겨 둬요. closing이 true인 동안 나가는 모션을 재생해요 */
export function useExit(open: boolean, duration = 240) {
  const [mounted, setMounted] = useState(open)
  useEffect(() => {
    if (open) {
      setMounted(true)
      return
    }
    const t = setTimeout(() => setMounted(false), prefersReducedMotion() ? 0 : duration)
    return () => clearTimeout(t)
  }, [open, duration])
  return { mounted: open || mounted, closing: !open && mounted }
}

export const motion = m
