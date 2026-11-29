import { useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { discountRate, type Product } from '../data/products'
import { cx, won } from '../lib/format'
import { cheapest, conditionText, type LogoBrand, type Quote } from '../lib/pricing'
import type { Address } from '../store/useShop'
import { Icon } from './Icon'
import { AnimatedWon } from './motion'
import { PaymentLogo } from './PaymentLogo'
import { Price, RadioMark, Tag } from './ui'
import s from './commerce.module.css'

/* ── PaymentOption ── */
export function PaymentOption({ q, selected, tag, onSelect }: { q: Quote; selected: boolean; tag?: ReactNode; onSelect: () => void }) {
  const highlight = q.methodDiscount > 0
  return (
    <button type="button" role="radio" aria-checked={selected} onClick={onSelect} className={cx(s.paymentOption, selected && s.paymentSelected)}>
      <RadioMark selected={selected} />
      {q.method.logo && <PaymentLogo brand={q.method.logo} />}
      <span className={s.paymentInfo}>
        <span className={s.paymentName}>
          <span className="t-subtitle-md c-text">{q.method.name}</span>
          {tag}
        </span>
        <span className="t-body-xs c-sub">{conditionText(q)}</span>
        {q.method.note && highlight && <span className="t-body-xs c-sub">{q.method.note}</span>}
      </span>
      <AnimatedWon value={q.total} className={cx(s.paymentAmount, highlight && s.paymentAmountAccent, 't-price-md')} />
    </button>
  )
}

/* ── CardItem ── */
export interface OwnedCard {
  id: string
  name: string
  meta: string
  color: string
}
export const OWNED_CARDS: OwnedCard[] = [
  { id: 'hyundai-m', name: '현대카드 M', meta: '신용 · 1234', color: 'var(--gray-900)' },
  { id: 'shinhan', name: '신한카드', meta: '체크 · 5678', color: 'var(--cobalt-600)' },
  { id: 'kb', name: 'KB국민카드', meta: '신용 · 9012', color: 'var(--amber-200)' },
]

export function CardItem({ card, selected, onSelect }: { card: OwnedCard; selected: boolean; onSelect: () => void }) {
  return (
    <button type="button" role="radio" aria-checked={selected} onClick={onSelect} className={cx(s.cardItem, selected && s.cardItemSelected)}>
      <span className={s.cardArt} style={{ background: card.color }} />
      <span className={s.cardText}>
        <span className="t-subtitle-sm c-text">{card.name}</span>
        <span className="t-body-xs c-sub">{card.meta}</span>
      </span>
    </button>
  )
}

/* ── BenefitNotice ── */
export function BenefitNotice({ variant, title, description, action }: { variant: 'suggestion' | 'applied'; title: string; description?: string; action?: ReactNode }) {
  return (
    <div className={s.benefitNotice}>
      <span className={cx(s.benefitIcon, 't-subtitle-md')}>{variant === 'applied' ? <Icon name="check" size={16} strokeWidth={2.4} /> : '%'}</span>
      <div className={s.benefitText}>
        <p className="t-subtitle-md c-text">{title}</p>
        {description && <p className={cx('t-body-xs', variant === 'applied' ? 'c-accent' : 'c-sub')}>{description}</p>}
      </div>
      {action}
    </div>
  )
}

/* ── AddressCard ── */
export function AddressCard({ address, selected, showRadio, showEdit, onSelect, onEdit }: { address: Address; selected?: boolean; showRadio?: boolean; showEdit?: boolean; onSelect?: () => void; onEdit?: () => void }) {
  const meta = [address.phone, address.label].filter(Boolean).join(' · ')
  const body = (
    <>
      {showRadio && <RadioMark selected={!!selected} />}
      <span className={s.addressInfo}>
        <span className={s.addressName}>
          <span className="t-subtitle-md c-text">{address.name}</span>
          {address.isDefault && <Tag>기본 배송지</Tag>}
        </span>
        <span className="t-body-sm c-text">{address.address}</span>
        <span className="t-body-xs c-sub">{meta}</span>
      </span>
      {showEdit && (
        <span
          role="button"
          tabIndex={0}
          className="t-subtitle-sm c-sub"
          onClick={(e) => {
            e.stopPropagation()
            onEdit?.()
          }}
        >
          수정
        </span>
      )}
    </>
  )
  return onSelect ? (
    <button type="button" role="radio" aria-checked={!!selected} onClick={onSelect} className={cx(s.addressCard, selected && s.addressSelected)}>
      {body}
    </button>
  ) : (
    <div className={s.addressCard}>{body}</div>
  )
}

/* ── ProductCard ── */
/** 상품 1개 기준으로 가장 싼 결제수단 혜택가 (할인이 없으면 null) */
function payBenefit(price: number) {
  const best = cheapest(price, { coupon: false, points: 0 })
  return best ? `${best.method.name} 혜택가 ${won(best.total)}` : null
}

export function ProductCard({ product, layout = 'grid', showBenefit }: { product: Product; layout?: 'grid' | 'scroll'; showBenefit?: boolean }) {
  const [wish, setWish] = useState(false)
  const benefit = showBenefit ? payBenefit(product.price) : null
  return (
    <Link to={`/products/${product.id}`} className={cx(s.productCard, layout === 'scroll' && s.productCardScroll)}>
      <div className={s.productImage}>
        <img src={product.image} alt="" loading="lazy" />
        {product.badge && layout === 'grid' && (
          <span className={s.productBadge}>
            <Tag variant="inverse">{product.badge}</Tag>
          </span>
        )}
        <button
          type="button"
          aria-label="찜하기"
          aria-pressed={wish}
          className={cx(s.productWish, wish && s.productWishOn)}
          onClick={(e) => {
            e.preventDefault()
            setWish(!wish)
          }}
        >
          <Icon name="heart" size={16} />
        </button>
      </div>
      <div className={s.productInfo}>
        <p className={cx(s.productName, 't-body-sm')}>{product.name}</p>
        <Price amount={product.price} rate={discountRate(product)} />
      </div>
      {benefit && (
        <p className={cx(s.productBenefit, 't-subtitle-xs')}>
          <Tag variant="accentTonal" size="small">
            PAY
          </Tag>
          {benefit}
        </p>
      )}
      <p className={cx(s.productRating, 't-body-2xs')}>
        <span className={s.star}>★</span>
        {product.rating.toFixed(1)} ({product.reviews.toLocaleString('ko-KR')})
      </p>
    </Link>
  )
}

/* ── ProductRow ── */
export function ProductRow({ product, rank, trend }: { product: Product; rank: number; trend?: { dir: 'up' | 'down'; value: number } }) {
  return (
    <Link to={`/products/${product.id}`} className={s.productRow}>
      <span className={cx(s.rank, 't-heading-sm')}>{rank}</span>
      <img className={s.rowThumb} src={product.image} alt="" loading="lazy" />
      <span className={s.rowInfo}>
        <span className={cx(s.productName, 't-body-sm')}>{product.name}</span>
        <Price amount={product.price} rate={discountRate(product)} />
      </span>
      {trend && (
        <span className={cx(s.trend, 't-body-2xs')} aria-label={`순위 ${trend.value}단계 ${trend.dir === 'up' ? '상승' : '하락'}`}>
          <Icon name={trend.dir === 'up' ? 'caret-up' : 'caret-down'} size={12} />
          {trend.value}
        </span>
      )}
    </Link>
  )
}

/* ── PromoCard ── */
export function PromoCard({ overline, title, description, logo, image, onClick }: { overline: string; title: string; description: string; logo?: LogoBrand; image?: string; onClick?: () => void }) {
  return (
    <button type="button" className={s.promoCard} onClick={onClick}>
      {logo ? <PaymentLogo brand={logo} /> : <img className={s.promoThumb} src={image} alt="" loading="lazy" />}
      <span className={s.promoText}>
        <span className={cx(logo ? 't-subtitle-xs' : 't-overline-sm', 'c-minimal')}>{overline}</span>
        <span className="t-subtitle-md c-text">{title}</span>
        <span className="t-body-xs c-sub">{description}</span>
      </span>
      <Icon name="chevron-right" size={18} className={s.promoChevron} />
    </button>
  )
}
