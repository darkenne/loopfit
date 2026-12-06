import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent, type ReactNode } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { cx } from '../lib/format'
import { cartCount, useShop } from '../store/useShop'
import { Icon, type IconName } from './Icon'
import { prefersReducedMotion, useExit } from './motion'
import { Badge } from './ui'
import s from './layout.module.css'

/** 모든 화면 위에 보이는 데모 안내 */
export function DemoBanner({ children = '수업 프로젝트 데모예요 · 실제로 결제되지 않아요' }: { children?: ReactNode }) {
  return <p className={cx(s.demoBanner, 't-body-2xs')}>{children}</p>
}

export function Page({ children, spacer }: { children: ReactNode; spacer?: 'cta' | 'tab' }) {
  return (
    <div className={s.page}>
      <DemoBanner />
      <div className={s.pageBody}>{children}</div>
      {spacer && <div className={spacer === 'cta' ? s.ctaSpacer : s.tabSpacer} />}
    </div>
  )
}

/** 화면을 옮겨도 마지막으로 보여준 개수를 기억해서, 개수가 실제로 바뀔 때만 뱃지가 튀어요 */
let shownCount: number | null = null

function CartLink() {
  const count = useShop(cartCount)
  const [bump, setBump] = useState(false)
  useEffect(() => {
    if (shownCount !== null && shownCount !== count) setBump(true)
    shownCount = count
  }, [count])
  return (
    <Link to="/cart" className={s.cart} aria-label={`장바구니 ${count}개`}>
      <Icon name="cart" />
      {count > 0 && (
        <span key={count}>
          <Badge count={count} bump={bump} />
        </span>
      )}
    </Link>
  )
}

export function TopNav({ variant = 'back', title, showCart = true, onBack }: { variant?: 'back' | 'home'; title?: string; showCart?: boolean; onBack?: () => void }) {
  const navigate = useNavigate()
  if (variant === 'home') {
    return (
      <header className={s.topNav}>
        <Link to="/" className={cx(s.logo, 't-heading-lg')}>
          LOOPFIT®
        </Link>
        <div className={s.navRight}>
          <button type="button" className={s.navBtn} aria-label="검색">
            <Icon name="search" />
          </button>
          <CartLink />
        </div>
      </header>
    )
  }
  return (
    <header className={s.topNav}>
      <div className={s.navSide}>
        <button type="button" className={s.navBtn} aria-label="뒤로" onClick={onBack ?? (() => (window.history.length > 1 ? navigate(-1) : navigate('/')))}>
          <Icon name="arrow-left" />
        </button>
      </div>
      {title && <h1 className="t-heading-sm c-text">{title}</h1>}
      <div className={cx(s.navSide, s.navRight)}>{showCart && <CartLink />}</div>
    </header>
  )
}

const TABS: { icon: IconName; label: string; to?: string }[] = [
  { icon: 'home', label: '홈', to: '/' },
  { icon: 'menu', label: '카테고리' },
  { icon: 'search', label: '검색' },
  { icon: 'heart', label: '찜' },
  { icon: 'user', label: '마이' },
]

export function TabBar() {
  const navigate = useNavigate()
  const showToast = useShop((st) => st.showToast)
  return (
    <nav className={s.tabBar} aria-label="주요 메뉴">
      {TABS.map((t, i) => (
        <button
          key={t.label}
          type="button"
          aria-current={i === 0 ? 'page' : undefined}
          className={cx(s.tab, i === 0 && s.tabActive, i === 0 ? 't-subtitle-xs' : 't-body-2xs')}
          onClick={() => (t.to ? navigate(t.to) : showToast(`${t.label} 화면은 데모에 포함되지 않았어요`))}
        >
          <Icon name={t.icon} />
          {t.label}
        </button>
      ))}
    </nav>
  )
}

export function BottomCTA({ children }: { children: ReactNode }) {
  return <div className={s.bottomCta}>{children}</div>
}

export function WishButton({ on, onClick }: { on: boolean; onClick: () => void }) {
  return (
    <button type="button" aria-label="찜하기" aria-pressed={on} onClick={onClick} className={cx(s.wish, on && s.wishOn)}>
      <Icon name="heart" />
    </button>
  )
}

/** 이만큼 끌어내리거나(px, 시트 높이의 30%까지) 빠르게 내리면(px/ms) 닫혀요 */
const SHEET_CLOSE_DISTANCE = 140
const SHEET_CLOSE_VELOCITY = 0.6
/** 위로는 이만큼만 따라 올라왔다가 돌아가요 (px) */
const SHEET_PULL_UP_LIMIT = 24

/** 시트 머리 부분(핸들, 제목)을 잡고 끄는 동작. 아래로 끌면 닫히고, 위로 끌면 살짝 따라왔다가 제자리로 돌아가요 */
function useSheetDrag(open: boolean, onClose: () => void) {
  const sheetRef = useRef<HTMLElement>(null)
  const drag = useRef<{ id: number; startY: number; lastY: number; lastT: number; velocity: number } | null>(null)

  // 닫히는 중에 다시 열리면 끌던 흔적을 지워요
  useEffect(() => {
    const el = sheetRef.current
    if (!open || !el) return
    el.style.animation = ''
    el.style.transition = ''
    el.style.transform = ''
  }, [open])

  const settle = (el: HTMLElement, to: string, ms: number, ease: string) => {
    el.style.transition = prefersReducedMotion() ? 'none' : `transform ${ms}ms ${ease}`
    el.style.transform = to
  }

  const onPointerDown = (e: ReactPointerEvent<HTMLElement>) => {
    const el = sheetRef.current
    if (!el || (e.pointerType === 'mouse' && e.button !== 0)) return
    e.currentTarget.setPointerCapture(e.pointerId)
    drag.current = { id: e.pointerId, startY: e.clientY, lastY: e.clientY, lastT: e.timeStamp, velocity: 0 }
    // 들어올 때의 애니메이션이 transform을 붙잡고 있어서, 끄는 동안에는 꺼 둬요
    el.style.animation = 'none'
    el.style.transition = 'none'
  }

  const onPointerMove = (e: ReactPointerEvent<HTMLElement>) => {
    const el = sheetRef.current
    const d = drag.current
    if (!el || !d || d.id !== e.pointerId) return
    if (e.timeStamp > d.lastT) d.velocity = (e.clientY - d.lastY) / (e.timeStamp - d.lastT)
    d.lastY = e.clientY
    d.lastT = e.timeStamp
    const dy = e.clientY - d.startY
    const y = dy >= 0 ? dy : -Math.min(SHEET_PULL_UP_LIMIT, Math.sqrt(-dy) * 2)
    el.style.transform = `translateY(${y}px)`
  }

  const finish = (e: ReactPointerEvent<HTMLElement>, cancelled: boolean) => {
    const el = sheetRef.current
    const d = drag.current
    if (!el || !d || d.id !== e.pointerId) return
    drag.current = null
    const dy = e.clientY - d.startY
    const far = dy > Math.min(SHEET_CLOSE_DISTANCE, el.offsetHeight * 0.3)
    const fast = d.velocity > SHEET_CLOSE_VELOCITY && dy > SHEET_PULL_UP_LIMIT
    if (!cancelled && (far || fast)) {
      settle(el, 'translateY(100%)', 220, 'var(--motion-ease-in-out)')
      onClose()
    } else {
      settle(el, 'translateY(0)', 280, 'var(--motion-ease-out)')
    }
  }

  return {
    sheetRef,
    handlers: {
      onPointerDown,
      onPointerMove,
      onPointerUp: (e: ReactPointerEvent<HTMLElement>) => finish(e, false),
      onPointerCancel: (e: ReactPointerEvent<HTMLElement>) => finish(e, true),
    },
  }
}

/** Figma BottomSheet — SheetHeader + body slot + actions slot. 닫기 버튼 없이 배경을 누르거나 머리 부분을 아래로 끌어 닫아요 */
export function BottomSheet({ open, title, onClose, children, actions, actionsLayout = 'stacked' }: { open: boolean; title: string; onClose: () => void; children: ReactNode; actions?: ReactNode; actionsLayout?: 'stacked' | 'inline' }) {
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [open, onClose])

  const { sheetRef, handlers } = useSheetDrag(open, onClose)
  const { mounted, closing } = useExit(open, 260)
  if (!mounted) return null
  return (
    <div className={cx(s.sheetRoot, closing && s.sheetClosing)}>
      <div className={s.overlay} onClick={onClose} aria-hidden="true" />
      <section ref={sheetRef} className={s.sheet} role="dialog" aria-modal="true" aria-label={title}>
        <header className={s.sheetHeader} {...handlers}>
          <span className={s.handle} />
          <h2 className={cx(s.sheetTitle, 't-heading-md')}>{title}</h2>
        </header>
        <div className={cx(s.sheetBody, 'no-scrollbar')}>{children}</div>
        {actions && <div className={cx(s.sheetActions, actionsLayout === 'inline' && s.sheetActionsInline)}>{actions}</div>}
      </section>
    </div>
  )
}

export function Toast() {
  const toast = useShop((st) => st.toast)
  const clear = useShop((st) => st.clearToast)
  useEffect(() => {
    if (!toast) return
    const t = setTimeout(clear, 2200)
    return () => clearTimeout(t)
  }, [toast, clear])
  if (!toast) return null
  return (
    <div key={toast.id} role="status" className={cx(s.toast, 't-body-sm-strong')}>
      {toast.text}
    </div>
  )
}
