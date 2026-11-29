/**
 * 할인 계산 — 이 파일 하나가 모든 화면의 금액을 만들어요.
 * 상품 페이지의 결제수단별 금액, 장바구니의 조건 안내, 주문서의 가장 저렴한 조합,
 * 결제 금액과 주문 완료 금액이 모두 같은 함수에서 나와서 "주문서에서 본 금액 = 실제 결제 금액"이 지켜져요.
 */
import { manwon, won } from './format'

export const manwonLabel = manwon

export type MethodId =
  | 'card'
  | 'kakaopay'
  | 'payco'
  | 'tosspay'
  | 'naverpay'
  | 'general-card'
  | 'bank-transfer'
  | 'virtual-account'
  | 'phone'

export type LogoBrand = 'hyundaiCard' | 'kakaoPay' | 'naverPay' | 'tossPay' | 'payco' | 'card'

export interface PayMethod {
  id: MethodId
  name: string
  group: 'usual' | 'easy' | 'general'
  logo?: LogoBrand
  /** 즉시할인. min이 있으면 (쿠폰·적립금 적용 뒤) 결제 금액이 min 이상일 때만 적용 */
  discount?: { amount: number; min?: number }
  /** 적립률 (할인이 아님) */
  earnRate?: number
  /** 실제 결제에 쓰이는 카드 안내 */
  note?: string
}

export const USUAL_CARD_NAME = '현대카드'

export const METHODS: PayMethod[] = [
  { id: 'card', name: USUAL_CARD_NAME, group: 'usual', logo: 'hyundaiCard' },
  {
    id: 'kakaopay',
    name: '카카오페이',
    group: 'easy',
    logo: 'kakaoPay',
    discount: { amount: 5000, min: 100000 },
    note: `${USUAL_CARD_NAME}로 결제, 실적 인정`,
  },
  { id: 'payco', name: '페이코', group: 'easy', logo: 'payco', discount: { amount: 2000 } },
  { id: 'tosspay', name: '토스페이', group: 'easy', logo: 'tossPay', discount: { amount: 8000, min: 120000 } },
  { id: 'naverpay', name: '네이버페이', group: 'easy', logo: 'naverPay', earnRate: 0.01 },
  { id: 'general-card', name: '신용·체크카드', group: 'general' },
  { id: 'bank-transfer', name: '계좌이체', group: 'general' },
  { id: 'virtual-account', name: '무통장입금', group: 'general' },
  { id: 'phone', name: '휴대폰 결제', group: 'general' },
]

export const getMethod = (id: MethodId) => METHODS.find((m) => m.id === id)!

export const COUPON = { name: '5,000원 할인 쿠폰', amount: 5000, min: 30000 }
export const POINTS_BALANCE = 2000

export interface Selection {
  coupon: boolean
  points: number
  methodId: MethodId
}

export interface Quote {
  method: PayMethod
  subtotal: number
  couponDiscount: number
  pointsUsed: number
  /** 쿠폰·적립금 적용 뒤 금액. 결제수단 할인 조건은 이 금액으로 판단해요 */
  base: number
  methodDiscount: number
  total: number
  /** 적립 예정 금액 */
  earn: number
  /** 금액 조건까지 남은 금액 (조건이 없거나 채웠으면 0) */
  gap: number
}

export function quote(subtotal: number, sel: Selection): Quote {
  const method = getMethod(sel.methodId)
  const couponDiscount = sel.coupon && subtotal >= COUPON.min ? COUPON.amount : 0
  const pointsUsed = Math.max(0, Math.min(sel.points, POINTS_BALANCE, subtotal - couponDiscount))
  const base = subtotal - couponDiscount - pointsUsed
  const min = method.discount?.min ?? 0
  const met = !!method.discount && base >= min
  const methodDiscount = met ? Math.min(method.discount!.amount, base) : 0
  return {
    method,
    subtotal,
    couponDiscount,
    pointsUsed,
    base,
    methodDiscount,
    total: base - methodDiscount,
    earn: method.earnRate ? Math.floor(base * method.earnRate) : 0,
    gap: method.discount && !met ? min - base : 0,
  }
}

/** 현재 쿠폰·적립금 상태에서 결제수단별 금액 */
export function quotesByMethod(subtotal: number, sel: Omit<Selection, 'methodId'>, group?: PayMethod['group']): Quote[] {
  return METHODS.filter((m) => !group || m.group === group).map((m) => quote(subtotal, { ...sel, methodId: m.id }))
}

/** 금액이 낮은 순. 금액이 같으면 원래 순서를 지켜요 */
export function sortByTotal(quotes: Quote[]): Quote[] {
  return quotes.map((q, i) => ({ q, i })).sort((a, b) => a.q.total - b.q.total || a.i - b.i).map((x) => x.q)
}

/** 할인이 실제로 들어간 것 중 가장 싼 결제수단 (없으면 null) */
export function cheapest(subtotal: number, sel: Omit<Selection, 'methodId'>): Quote | null {
  const best = sortByTotal(quotesByMethod(subtotal, sel).filter((q) => q.method.group !== 'general'))[0]
  return best && best.methodDiscount > 0 ? best : null
}

export interface BestCombo {
  sel: Selection
  quote: Quote
  saving: number
}

/**
 * 쿠폰 사용 여부 × 적립금 사용 여부 × 결제수단을 모두 비교해서 가장 싼 조합을 찾아요.
 * 쿠폰을 쓰면 결제수단 할인의 금액 조건이 깨질 수 있어서 단순히 "전부 적용"으로는 구할 수 없어요.
 */
export function bestCombo(subtotal: number): BestCombo {
  let best: BestCombo | null = null
  for (const coupon of [true, false]) {
    for (const points of [POINTS_BALANCE, 0]) {
      for (const m of METHODS) {
        if (m.group === 'general') continue
        const sel: Selection = { coupon, points, methodId: m.id }
        const q = quote(subtotal, sel)
        if (!best || q.total < best.quote.total) best = { sel, quote: q, saving: subtotal - q.total }
      }
    }
  }
  return best!
}

/** 결제수단 카드의 조건 문구 */
export function conditionText(q: Quote): string {
  const m = q.method
  if (m.group === 'usual') return '평소 결제수단 · 3개월 무이자'
  if (m.group === 'general') return '할인 없음'
  if (m.earnRate) return `${won(q.earn)} 적립 (할인은 아니에요)`
  if (!m.discount) return '할인 없음'
  if (!m.discount.min) return `${won(m.discount.amount)} 할인`
  return q.gap > 0
    ? `${won(q.gap)} 더 담으면 ${won(m.discount.amount)} 할인`
    : `${manwon(m.discount.min)} 이상 ${won(m.discount.amount)} 할인`
}

/** 장바구니: 조금만 더 담으면 채워지는 금액 조건 (가장 가까운 것 하나) */
export function nextThreshold(subtotal: number): { method: PayMethod; gap: number; min: number; amount: number } | null {
  const open = METHODS.filter((m) => m.discount?.min && subtotal < m.discount.min)
    .map((m) => ({ method: m, gap: m.discount!.min! - subtotal, min: m.discount!.min!, amount: m.discount!.amount }))
    .sort((a, b) => a.gap - b.gap)
  return open[0] ?? null
}

/** 장바구니: 가장 최근에 채운 금액 조건 (금액 조건이 가장 큰 것) */
export function metThreshold(subtotal: number): { method: PayMethod; min: number; amount: number } | null {
  const met = METHODS.filter((m) => m.discount?.min && subtotal >= m.discount.min)
    .map((m) => ({ method: m, min: m.discount!.min!, amount: m.discount!.amount }))
    .sort((a, b) => b.min - a.min)
  return met[0] ?? null
}
