import { useMemo } from 'react'
import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { getProduct, type Product } from '../data/products'
import { bestCombo, quote, type MethodId, type Quote, type Selection } from '../lib/pricing'

export interface CartItem {
  key: string
  productId: string
  color: string
  size: string
  qty: number
  selected: boolean
  justAdded?: boolean
}

export interface Address {
  id: string
  name: string
  phone: string
  address: string
  label?: string
  isDefault?: boolean
}

export interface OrderLine {
  product: Product
  color: string
  size: string
  qty: number
}

export interface Order {
  summary: string
  quote: Quote
  /** 주문서에서 안내한 예상 결제 금액 */
  expectedTotal: number
  /** 결제수단 할인이 실제로 적용됐는지 */
  discountApplied: boolean
  paidTotal: number
  saving: number
}

interface CheckoutState extends Selection {
  source: 'direct' | 'cart'
  direct: CartItem | null
  cardId: string
  installment: string
  /** "한 번에 적용하기"로 적용한 상태인지, 되돌릴 때 쓸 이전 선택 */
  bestApplied: boolean
  prev: Selection | null
}

interface ShopState {
  cart: CartItem[]
  addresses: Address[]
  addressId: string
  deliveryRequest: string
  checkout: CheckoutState
  lastOrder: Order | null
  toast: { id: number; text: string } | null

  addToCart: (item: Omit<CartItem, 'key' | 'selected'>) => void
  toggleItem: (key: string) => void
  toggleAll: (selected: boolean) => void
  removeSelected: () => void
  startDirect: (item: Omit<CartItem, 'key' | 'selected'>) => void
  startCartCheckout: () => void
  setCoupon: (on: boolean) => void
  setPoints: (points: number) => void
  setMethod: (id: MethodId) => void
  setCard: (id: string) => void
  setInstallment: (v: string) => void
  applyBest: (subtotal: number) => void
  revertBest: () => void
  selectAddress: (id: string) => void
  addAddress: (a: Omit<Address, 'id'>) => void
  setDeliveryRequest: (v: string) => void
  placeOrder: (discountApplied: boolean) => void
  showToast: (text: string) => void
  clearToast: () => void
  resetDemo: () => void
}

const keyOf = (i: Pick<CartItem, 'productId' | 'color' | 'size'>) => `${i.productId}|${i.color}|${i.size}`

const seedCart = (): CartItem[] =>
  [
    { productId: 'airy-leggings', color: '블랙', size: 'S', qty: 1 },
    { productId: 'cooling-tee', color: '화이트', size: 'S', qty: 1 },
    { productId: 'run-socks', color: '혼합', size: 'FREE', qty: 1 },
  ].map((i) => ({ ...i, key: keyOf(i), selected: true }))

const seedAddresses = (): Address[] => [
  { id: 'a1', name: '김지민', phone: '010-1234-5678', address: '서울시 마포구 월드컵로 00, 101동 1001호', isDefault: true },
  { id: 'a2', name: '김지민', phone: '010-1234-5678', address: '서울시 강남구 테헤란로 00, 8층', label: '회사' },
  { id: 'a3', name: '이수진', phone: '010-9876-5432', address: '부산시 해운대구 해운대로 00, 202호', label: '부모님 댁' },
]

const freshCheckout = (source: 'direct' | 'cart', direct: CartItem | null): CheckoutState => ({
  source,
  direct,
  coupon: false,
  points: 0,
  methodId: 'card',
  cardId: 'hyundai-m',
  installment: '일시불',
  bestApplied: false,
  prev: null,
})

const initial = () => ({
  cart: seedCart(),
  addresses: seedAddresses(),
  addressId: 'a1',
  deliveryRequest: '문 앞에 놓아주세요',
  checkout: freshCheckout('cart', null),
  lastOrder: null as Order | null,
  toast: null as ShopState['toast'],
})

export const useShop = create<ShopState>()(
  persist(
    (set, get) => ({
      ...initial(),

      addToCart: (item) =>
        set((s) => {
          const key = keyOf(item)
          const exists = s.cart.find((c) => c.key === key)
          const cart = exists
            ? s.cart.map((c) => (c.key === key ? { ...c, qty: c.qty + item.qty, selected: true, justAdded: true } : c))
            : [...s.cart.map((c) => ({ ...c, justAdded: false })), { ...item, key, selected: true, justAdded: true }]
          return { cart }
        }),
      toggleItem: (key) => set((s) => ({ cart: s.cart.map((c) => (c.key === key ? { ...c, selected: !c.selected } : c)) })),
      toggleAll: (selected) => set((s) => ({ cart: s.cart.map((c) => ({ ...c, selected })) })),
      removeSelected: () => set((s) => ({ cart: s.cart.filter((c) => !c.selected) })),

      startDirect: (item) => set({ checkout: freshCheckout('direct', { ...item, key: keyOf(item), selected: true }) }),
      startCartCheckout: () => set({ checkout: freshCheckout('cart', null) }),

      // 쿠폰·적립금·결제수단을 직접 바꾸면 "한 번에 적용" 상태는 풀려요
      setCoupon: (on) => set((s) => ({ checkout: { ...s.checkout, coupon: on, bestApplied: false, prev: null } })),
      setPoints: (points) => set((s) => ({ checkout: { ...s.checkout, points, bestApplied: false, prev: null } })),
      setMethod: (methodId) => set((s) => ({ checkout: { ...s.checkout, methodId } })),
      setCard: (cardId) => set((s) => ({ checkout: { ...s.checkout, cardId } })),
      setInstallment: (installment) => set((s) => ({ checkout: { ...s.checkout, installment } })),
      applyBest: (subtotal) =>
        set((s) => {
          const { coupon, points, methodId } = s.checkout
          return { checkout: { ...s.checkout, ...bestCombo(subtotal).sel, bestApplied: true, prev: { coupon, points, methodId } } }
        }),
      revertBest: () =>
        set((s) => ({
          checkout: { ...s.checkout, ...(s.checkout.prev ?? { coupon: false, points: 0, methodId: 'card' as MethodId }), bestApplied: false, prev: null },
        })),

      selectAddress: (addressId) => set({ addressId }),
      addAddress: (a) =>
        set((s) => {
          const id = `a${Date.now()}`
          const addresses = a.isDefault ? s.addresses.map((x) => ({ ...x, isDefault: false })) : s.addresses
          return { addresses: [{ ...a, id }, ...addresses], addressId: id }
        }),
      setDeliveryRequest: (deliveryRequest) => set({ deliveryRequest }),

      placeOrder: (discountApplied) => {
        const s = get()
        const lines = selectCheckoutLines(s)
        if (lines.length === 0) return
        const subtotal = sumLines(lines)
        const q = quote(subtotal, s.checkout)
        const first = lines[0]
        const count = lines.reduce((n, l) => n + l.qty, 0)
        const summary =
          lines.length === 1
            ? `${first.product.name} · ${first.color} · ${first.size} · ${first.qty}개`
            : `${first.product.name} 외 ${count - first.qty}개`
        const paidTotal = discountApplied ? q.total : q.base
        set({
          lastOrder: { summary, quote: q, expectedTotal: q.total, discountApplied, paidTotal, saving: subtotal - paidTotal },
          cart: s.checkout.source === 'cart' ? s.cart.filter((c) => !c.selected) : s.cart,
          checkout: freshCheckout('cart', null),
        })
      },

      showToast: (text) => set({ toast: { id: Date.now(), text } }),
      clearToast: () => set({ toast: null }),
      resetDemo: () => set(initial()),
    }),
    {
      name: 'loopfit-demo-v1',
      partialize: ({ cart, addresses, addressId, deliveryRequest, checkout, lastOrder }) => ({
        cart,
        addresses,
        addressId,
        deliveryRequest,
        checkout,
        lastOrder,
      }),
    },
  ),
)

const toLine = (c: CartItem): OrderLine | null => {
  const product = getProduct(c.productId)
  return product ? { product, color: c.color, size: c.size, qty: c.qty } : null
}

export const sumLines = (lines: OrderLine[]) => lines.reduce((n, l) => n + l.product.price * l.qty, 0)

export const selectCartLines = (s: Pick<ShopState, 'cart'>) =>
  s.cart.map((c) => ({ item: c, line: toLine(c) })).filter((x): x is { item: CartItem; line: OrderLine } => !!x.line)

export const selectCheckoutLines = (s: Pick<ShopState, 'cart' | 'checkout'>): OrderLine[] => {
  const items = s.checkout.source === 'direct' && s.checkout.direct ? [s.checkout.direct] : s.cart.filter((c) => c.selected)
  return items.map(toLine).filter((l): l is OrderLine => !!l)
}

export const cartCount = (s: Pick<ShopState, 'cart'>) => s.cart.reduce((n, c) => n + c.qty, 0)

/* 파생 값은 매번 새 배열이라, 원본 상태를 구독한 뒤 useMemo로 계산해요 */
export const useCartLines = () => {
  const cart = useShop((s) => s.cart)
  return useMemo(() => selectCartLines({ cart }), [cart])
}

export const useCheckoutLines = () => {
  const cart = useShop((s) => s.cart)
  const checkout = useShop((s) => s.checkout)
  return useMemo(() => selectCheckoutLines({ cart, checkout }), [cart, checkout])
}
