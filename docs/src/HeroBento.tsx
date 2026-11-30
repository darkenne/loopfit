/**
 * 홈 히어로: 사진, 컴포넌트, 그래픽을 타일로 엮은 모음이에요.
 * 타일 안의 컴포넌트는 쇼핑몰 코드 그대로이고, 일정 간격으로 상태가 바뀌어요.
 * 기기에서 '동작 줄이기'를 켜면 멈춘 화면으로 보여줘요.
 */
import { createContext, useContext, useEffect, useState, type CSSProperties, type ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import { PaymentOption } from '../../src/components/commerce'
import { Icon } from '../../src/components/Icon'
import { prefersReducedMotion, useTween } from '../../src/components/motion'
import { PaymentLogo } from '../../src/components/PaymentLogo'
import { Button, Chip, PageIndicator, Swatch, Tag } from '../../src/components/ui'
import { cx, won } from '../../src/lib/format'
import { quote, type MethodId } from '../../src/lib/pricing'

/** 멈춤 버튼을 누르면 모든 타일이 멈춰요 */
const Paused = createContext(false)

/** 일정 간격으로 0 → count-1을 돌아요 */
function useCycle(count: number, ms: number, delay = 0) {
  const [i, setI] = useState(0)
  const paused = useContext(Paused)
  useEffect(() => {
    if (paused) return
    let timer = 0
    const start = window.setTimeout(() => {
      timer = window.setInterval(() => setI((v) => (v + 1) % count), ms)
    }, delay)
    return () => {
      clearTimeout(start)
      clearInterval(timer)
    }
  }, [count, ms, delay, paused])
  return i
}

function Tile({ area, to, className, order, children }: { area: string; to: string; className?: string; order: number; children: ReactNode }) {
  const navigate = useNavigate()
  return (
    <div className={cx('h-tile', className)} style={{ gridArea: area, '--i': order } as CSSProperties} onClick={() => navigate(to)}>
      {/* 타일 전체가 문서로 가는 링크라서, 안의 컴포넌트는 눌리지 않게 해요 */}
      <div className="h-in" {...{ inert: '' }}>
        {children}
      </div>
    </div>
  )
}

/* ── 사진 + 버튼, 장 표시, 찜, 혜택가 ── */
const SLIDES = [
  { image: '/images/hero.webp', over: 'NEW SEASON', title: '가볍게, 오래 입는\n일상 운동복', link: '컬렉션 보기' },
  { image: '/images/run.webp', over: 'RUN DAILY', title: '가볍게,\n매일 달리기', link: '러닝 컬렉션 보기' },
  { image: '/images/lifestyle.webp', over: 'STYLE NOTE', title: '요가부터 출근길까지,\n하루를 같이 입는 세트', link: '세트 스타일링 보기' },
]

function PhotoTile() {
  const i = useCycle(SLIDES.length, 4800)
  const slide = SLIDES[i]
  return (
    <Tile area="a" to="/components/button" className="h-photo" order={0}>
      {SLIDES.map((s, k) => (
        <img key={s.image} src={s.image} alt="" className={cx('h-photo-img', k === i && 'on')} />
      ))}
      <span className="h-shade" />
      <span key={`wish${i}`} className={cx('h-glass h-wish', i % 2 === 1 && 'on')}>
        <Icon name="heart" size={18} />
      </span>
      <div key={`float${i}`} className="h-float">
        {i === 0 && (
          <>
            <PaymentLogo brand="kakaoPay" size={28} />
            <span>
              <span className="t-body-2xs c-sub">카카오페이 혜택가</span>
              <b className="t-price-sm c-accent">103,000원</b>
            </span>
          </>
        )}
        {i === 1 && (
          <>
            <Tag variant="inverse">BEST</Tag>
            <span>
              <span className="t-body-2xs c-sub">러닝 양말 3팩</span>
              <b className="t-price-sm c-text">★ 4.9 · 리뷰 1,032</b>
            </span>
          </>
        )}
        {i === 2 && (
          <>
            <Tag variant="accentTonal">SET</Tag>
            <span>
              <span className="t-body-2xs c-sub">세트로 사면</span>
              <b className="t-price-sm c-accent">10% 더 가볍게</b>
            </span>
          </>
        )}
      </div>
      <div key={`copy${i}`} className="h-copy">
        <p className="t-overline-md">{slide.over}</p>
        <h3 className="t-heading-xl">{slide.title}</h3>
        <span>
          <Button variant="white" size="small" rounded trailing>
            {slide.link}
          </Button>
        </span>
      </div>
      <span className="h-indicator">
        <PageIndicator>
          <span key={i} className="h-count">
            {i + 1}
          </span>
          <span>{` / ${SLIDES.length}`}</span>
        </PageIndicator>
      </span>
    </Tile>
  )
}

/* ── 결제수단을 바꾸면 금액이 내려가요 ── */
const METHODS: MethodId[] = ['card', 'kakaopay']
const q = (methodId: MethodId) => quote(108000, { coupon: false, points: 0, methodId })

function PayTile() {
  const i = useCycle(METHODS.length, 3400, 600)
  const total = useTween(q(METHODS[i]).total, 700)
  return (
    <Tile area="b" to="/components/payment-option" className="h-pay" order={1}>
      <p className="h-label">결제수단을 바꾸면</p>
      <div className="h-pay-list">
        <PaymentOption q={q('card')} selected={i === 0} onSelect={() => {}} tag={<Tag size="small">평소 결제수단</Tag>} />
        <PaymentOption
          q={q('kakaopay')}
          selected={i === 1}
          onSelect={() => {}}
          tag={
            <Tag variant="accentTonal" size="small">
              가장 저렴
            </Tag>
          }
        />
      </div>
      <Button block size="medium">
        <span style={{ fontVariantNumeric: 'tabular-nums' }}>{won(total)} 결제하기</span>
      </Button>
    </Tile>
  )
}

/* ── 아낀 금액이 쌓여요 ── */
const SAVINGS = [
  { amount: 5000, parts: ['쿠폰'] },
  { amount: 7000, parts: ['쿠폰', '적립금'] },
  { amount: 12000, parts: ['쿠폰', '적립금', '카카오페이'] },
]

function SavingTile() {
  const i = useCycle(SAVINGS.length, 2600, 300)
  const amount = useTween(SAVINGS[i].amount, 900)
  return (
    <Tile area="c" to="/foundations/color" className="h-saving" order={2}>
      <span className="h-ring r1" />
      <span className="h-ring r2" />
      <span className="h-ring r3" />
      <p className="h-label">이번 주문에서</p>
      <p className="h-saving-num">{won(amount)}</p>
      <p className="t-subtitle-md">아꼈어요</p>
      <div className="h-saving-parts">
        {['쿠폰', '적립금', '카카오페이'].map((part) => (
          <span key={part} className={cx(SAVINGS[i].parts.includes(part) && 'on')}>
            {part}
          </span>
        ))}
      </div>
    </Tile>
  )
}

/* ── 색을 고르면 사진이 바뀌어요 ── */
const COLORS = [
  { name: '블랙', hex: '#1b1c1e', image: '/images/color-black.webp' },
  { name: '차콜', hex: '#4a4d52', image: '/images/color-charcoal.webp' },
  { name: '세이지', hex: '#a3b59b', image: '/images/color-sage.webp' },
  { name: '샌드', hex: '#ddd0b8', image: '/images/color-sand.webp' },
]

function SwatchTile() {
  const i = useCycle(COLORS.length, 2400, 1200)
  return (
    <Tile area="d" to="/components/swatch" className="h-swatch" order={3}>
      {COLORS.map((c, k) => (
        <img key={c.name} src={c.image} alt="" className={cx('h-photo-img top', k === i && 'on')} />
      ))}
      <div className="h-swatch-bar">
        <div>
          {COLORS.map((c, k) => (
            <Swatch key={c.name} name={c.name} color={c.hex} selected={k === i} />
          ))}
        </div>
        <span key={i} className="t-subtitle-sm c-text h-count">
          {COLORS[i].name}
        </span>
      </div>
    </Tile>
  )
}

/* ── 칩이 흘러가요 ── */
const ROW1 = ['전체', '레깅스', '브라탑', '세트', '아우터', '러닝', '요가', '소품']
const ROW2 = ['무료배송', '오늘 출발', 'BEST', 'NEW', '10% 할인', '세이지', '샌드', '재입고']

function ChipTile() {
  const row = (items: string[], on: number, reverse?: boolean) => (
    <div className={cx('h-marquee', reverse && 'rev')}>
      {[0, 1].map((dup) => (
        <div key={dup}>
          {items.map((item, k) => (
            <Chip key={item} selected={k === on}>
              {item}
            </Chip>
          ))}
        </div>
      ))}
    </div>
  )
  return (
    <Tile area="e" to="/components/chip" className="h-chips" order={4}>
      {row(ROW1, 1)}
      {row(ROW2, 4, true)}
    </Tile>
  )
}

/* ── 모서리가 변해요 ── */
function RadiusTile() {
  return (
    <Tile area="f" to="/foundations/radius" className="h-radius" order={5}>
      <span className="h-shape" />
      <p className="h-label">RADIUS</p>
    </Tile>
  )
}

/* ── 굵기가 변해요 ── */
function TypeTile() {
  return (
    <Tile area="g" to="/foundations/typography" className="h-type" order={6}>
      <span className="h-aa">Aa</span>
      <p className="h-label">TYPOGRAPHY</p>
    </Tile>
  )
}

export function HeroBento() {
  // '동작 줄이기'를 켠 기기에서는 멈춘 채로 시작해요
  const [paused, setPaused] = useState(prefersReducedMotion)
  return (
    <Paused.Provider value={paused}>
      <div className="h-wrap">
        <div className={cx('h-bento', paused && 'paused')} aria-label="LOOPFIT 컴포넌트 모음">
          <PhotoTile />
          <PayTile />
          <SavingTile />
          <SwatchTile />
          <ChipTile />
          <RadiusTile />
          <TypeTile />
        </div>
        <button type="button" className="h-toggle" aria-pressed={paused} aria-label={paused ? '모션 재생' : '모션 멈춤'} onClick={() => setPaused(!paused)}>
          <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true">
            {paused ? <path d="M3 1.6v10.8a.6.6 0 0 0 .92.5l8.4-5.4a.6.6 0 0 0 0-1L3.92 1.1A.6.6 0 0 0 3 1.6Z" /> : <path d="M2.5 1.5h3v11h-3zM8.5 1.5h3v11h-3z" />}
          </svg>
        </button>
      </div>
    </Paused.Provider>
  )
}
