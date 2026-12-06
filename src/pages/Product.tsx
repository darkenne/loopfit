import { useMemo, useState, type CSSProperties } from 'react'
import { Navigate, useNavigate, useParams } from 'react-router-dom'
import { Icon } from '../components/Icon'
import { BottomCTA, Page, TopNav, WishButton } from '../components/layout'
import { motion, Reveal } from '../components/motion'
import { PaymentLogo } from '../components/PaymentLogo'
import { Button, InlineNotice, PageIndicator, SectionGap, Tag } from '../components/ui'
import { discountRate, getProduct, type Product as ProductT } from '../data/products'
import { cx, won } from '../lib/format'
import { bestCombo, quotesByMethod, sortByTotal, USUAL_CARD_NAME, type Quote } from '../lib/pricing'
import { ProductDetail } from './ProductDetail'
import { InquirySheet, OptionSheet } from './ProductSheets'
import s from './Product.module.css'

/** 결제수단 한 줄의 설명 (상품 1개 기준) */
function describe(q: Quote): string {
  const m = q.method
  if (m.group === 'usual') return '할인 없음 · 3개월 무이자'
  if (m.earnRate) return `${won(q.earn)} 적립 · 할인은 아니에요`
  if (!m.discount) return '할인 없음'
  if (q.gap > 0) return `${won(q.gap)} 더 담으면 ${won(m.discount.amount)} 할인`
  return `${won(q.methodDiscount)} 즉시할인${m.note ? ` · ${USUAL_CARD_NAME}로 결제` : ''}`
}

/** seq를 주면 펼칠 때 그 순서대로 나타나요 */
const seqProps = (seq?: number) => (seq === undefined ? {} : { className: cx(s.method, motion.enterSeq), style: { '--i': seq } as CSSProperties })

function MethodRow({ q, tag, seq }: { q: Quote; tag?: 'usual' | 'cheapest'; seq?: number }) {
  return (
    <li className={s.method} {...seqProps(seq)}>
      <PaymentLogo brand={q.method.logo ?? 'card'} />
      <div className={s.methodV}>
        <p className={s.methodN}>
          <span className="t-subtitle-md c-text">{q.method.name}</span>
          {tag === 'usual' && <Tag>평소 결제수단</Tag>}
          {tag === 'cheapest' && <Tag variant="accentTonal">가장 저렴</Tag>}
        </p>
        <p className="t-body-xs c-sub">{describe(q)}</p>
      </div>
      <span className={cx('t-price-md', q.methodDiscount > 0 ? 'c-accent' : 'c-text')}>{won(q.total)}</span>
    </li>
  )
}

/** Figma 패턴 PriceByMethod — 결제수단별 예상 금액 (접힘: 평소 수단 + 금액이 낮은 간편결제 2개, 늘 3줄) */
function PriceByMethod({ product }: { product: ProductT }) {
  const [expanded, setExpanded] = useState(false)
  const { usual, top, rest } = useMemo(() => {
    const all = quotesByMethod(product.price, { coupon: false, points: 0 })
    const usual = all.find((q) => q.method.group === 'usual')!
    const easy = sortByTotal(all.filter((q) => q.method.group === 'easy'))
    // 할인이 붙는 수단이 모자라도 늘 2개를 채워요. 조건이 모자란 수단은 남은 금액으로 안내돼요
    const top = easy.slice(0, 2)
    return { usual, top, rest: easy.filter((q) => !top.includes(q)) }
  }, [product.price])

  return (
    <section className={s.methods} aria-label="결제수단별 예상 금액">
      <div className={s.methodsHead}>
        <h2 className="t-subtitle-md c-text">결제수단별 예상 금액</h2>
        <span className="t-body-xs c-minimal">이 상품 1개 기준</span>
      </div>
      <ul style={{ display: 'contents' }}>
        <MethodRow q={usual} tag="usual" />
        {top.map((q, i) => (
          <MethodRow key={q.method.id} q={q} tag={i === 0 && q.methodDiscount > 0 ? 'cheapest' : undefined} />
        ))}
        {expanded && (
          <>
            {rest.map((q, i) => (
              <MethodRow key={q.method.id} q={q} seq={i} />
            ))}
            <li className={s.method} {...seqProps(rest.length)}>
              <PaymentLogo brand="card" />
              <div className={s.methodV}>
                <p className="t-subtitle-md c-text">일반결제</p>
                <p className="t-body-xs c-sub">신용·체크카드, 계좌이체 등 · 할인 없음</p>
              </div>
              <span className="t-price-md c-text">{won(product.price)}</span>
            </li>
          </>
        )}
      </ul>
      <InlineNotice>페이로 결제해도 평소 카드 실적이 그대로 쌓여요</InlineNotice>
      <div className={s.divider} />
      <button type="button" className={cx(s.more, 't-body-sm-strong')} aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>
        {expanded ? '접기' : '다른 결제수단 금액 보기'}
        <Icon name="chevron-down" size={16} className={cx(s.flip, expanded && s.flipped)} />
      </button>
    </section>
  )
}

export default function Product() {
  const { id = '' } = useParams()
  const navigate = useNavigate()
  const product = getProduct(id)
  const [wish, setWish] = useState(false)
  const [sheet, setSheet] = useState<null | 'option' | 'inquiry'>(null)
  const [option, setOption] = useState({ color: product?.colors[0].name ?? '', size: (product?.sizes.find((z) => z.label === 'S') ?? product?.sizes.find((z) => !z.soldOut))?.label ?? '' })

  if (!product) return <Navigate to="/" replace />

  const rate = discountRate(product)
  const best = bestCombo(product.price)
  const bestParts = [best.quote.couponDiscount > 0 && '쿠폰', best.quote.pointsUsed > 0 && '적립금', best.quote.methodDiscount > 0 && `${best.quote.method.name} 할인`].filter(Boolean)

  return (
    <Page spacer="cta">
      <TopNav />

      <div className={s.gallery}>
        <img src={product.image} alt={product.name} style={product.imageFocus ? { objectPosition: product.imageFocus } : undefined} />
        <span className={s.galleryIndicator}>
          <PageIndicator>1 / 5</PageIndicator>
        </span>
      </div>

      <Reveal as="section" stagger className={s.info}>
        <div className={s.title}>
          <p className={cx(s.brand, 't-subtitle-sm')}>
            LOOPFIT 공식 스토어
            <Icon name="chevron-right" size={14} />
          </p>
          <h1 className="t-heading-lg c-text">{product.name}</h1>
          <p className={s.rating}>
            <span className="t-subtitle-sm c-text">★ {product.rating.toFixed(1)}</span>
            <u className="t-body-xs c-sub">리뷰 {product.reviews.toLocaleString('ko-KR')}개</u>
          </p>
        </div>

        <div className={s.priceGroup}>
          <div className={s.priceCol}>
            {product.original && <span className={cx(s.strike, 't-body-xs c-minimal')}>{won(product.original)}</span>}
            <p className={cx(s.priceRow, 't-price-lg')}>
              {rate > 0 && <span className="c-accent">{rate}%</span>}
              <span className="c-text">{won(product.price)}</span>
            </p>
          </div>
          <div className={s.tags}>
            {product.badge && <Tag variant="inverse">{product.badge}</Tag>}
            <Tag>무료배송</Tag>
            <Tag>오늘 출발</Tag>
          </div>
        </div>

        <div className={s.benefit}>
          {best.saving > 0 && (
            <button type="button" className={s.maxBenefit} onClick={() => setSheet('option')}>
              <span className={s.l}>
                <span className="t-subtitle-sm c-accent">최대 혜택가</span>
                <span className="t-body-xs c-sub">{bestParts.join(' · ')} 적용 시</span>
              </span>
              <span className={cx(s.r, 't-heading-lg')}>
                {won(best.quote.total)}
                <Icon name="chevron-right" size={18} />
              </span>
            </button>
          )}
          <PriceByMethod product={product} />
        </div>
      </Reveal>

      <SectionGap />

      <Reveal as="dl" stagger className={s.shipping}>
        <div className={s.shipRow}>
          <dt className="t-body-sm">배송</dt>
          <dd>
            <span className="t-subtitle-md c-text">무료배송</span>
            <span className="t-body-xs c-minimal">오후 2시 전 주문하면 오늘 출발해요</span>
          </dd>
        </div>
        <div className={s.shipRow}>
          <dt className="t-body-sm">적립</dt>
          <dd>
            <span className="t-subtitle-md c-text">구매 금액의 1% 적립</span>
            <span className="t-body-xs c-minimal">최대 {won(Math.floor(product.price * 0.01))}, 리뷰 작성 시 500원 추가</span>
          </dd>
        </div>
        <div className={s.shipRow}>
          <dt className="t-body-sm">교환·반품</dt>
          <dd>
            <span className="t-subtitle-md c-text">30일 안에 무료 교환·반품</span>
            <span className="t-body-xs c-minimal">사이즈가 맞지 않아도 부담 없이</span>
          </dd>
        </div>
      </Reveal>

      <SectionGap />

      <ProductDetail product={product} onInquiry={() => setSheet('inquiry')} />

      <BottomCTA>
        <WishButton on={wish} onClick={() => setWish(!wish)} />
        <Button variant="secondary" grow onClick={() => setSheet('option')}>
          장바구니
        </Button>
        <Button grow onClick={() => setSheet('option')}>
          바로 구매
        </Button>
      </BottomCTA>

      <OptionSheet
        open={sheet === 'option'}
        product={product}
        option={option}
        onChange={setOption}
        onClose={() => setSheet(null)}
        onBuy={() => navigate('/checkout')}
      />
      <InquirySheet open={sheet === 'inquiry'} product={product} option={option} onClose={() => setSheet(null)} />
    </Page>
  )
}
