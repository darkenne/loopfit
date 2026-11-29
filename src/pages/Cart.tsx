import { useNavigate } from 'react-router-dom'
import { BottomCTA, Page, TopNav } from '../components/layout'
import { AnimatedWon, motion, Reveal } from '../components/motion'
import { Button, Checkbox, SectionGap, SummaryRow, Tag } from '../components/ui'
import { PRODUCTS } from '../data/products'
import { cx, josa, won } from '../lib/format'
import { metThreshold, nextThreshold, quote, quotesByMethod, sortByTotal, USUAL_CARD_NAME } from '../lib/pricing'
import { sumLines, useCartLines, useShop } from '../store/useShop'
import s from './Cart.module.css'

const NONE = { coupon: false, points: 0 }

export default function Cart() {
  const navigate = useNavigate()
  const lines = useCartLines()
  const { toggleItem, toggleAll, removeSelected, addToCart, startCartCheckout } = useShop.getState()

  const selected = lines.filter((l) => l.item.selected)
  const subtotal = sumLines(selected.map((l) => l.line))
  const allSelected = lines.length > 0 && selected.length === lines.length

  if (lines.length === 0) {
    return (
      <Page>
        <TopNav title="장바구니" showCart={false} />
        <div className={cx(s.empty, motion.stagger, motion.in)}>
          <p className="t-heading-sm c-text">장바구니가 비어 있어요</p>
          <p className="t-body-md c-sub">마음에 드는 상품을 담아 보세요</p>
          <Button variant="secondary" size="medium" onClick={() => navigate('/')}>
            쇼핑하러 가기
          </Button>
        </div>
      </Page>
    )
  }

  // 결제수단별 예상 금액: 평소 수단 + 금액 조건을 채운 수단 (없으면 가장 싼 수단 하나)
  const all = quotesByMethod(subtotal, NONE)
  const usual = all.find((q) => q.method.group === 'usual')!
  const discounted = sortByTotal(all.filter((q) => q.methodDiscount > 0))
  const byThreshold = discounted.filter((q) => q.method.discount?.min)
  const rows = byThreshold.length > 0 ? byThreshold : discounted.slice(0, 1)

  // 조건 안내
  const next = subtotal > 0 ? nextThreshold(subtotal) : null
  const met = subtotal > 0 ? metThreshold(subtotal) : null
  const inCart = new Set(lines.map((l) => l.line.product.id))
  const addon = next ? PRODUCTS.filter((p) => !inCart.has(p.id) && p.price >= next.gap).sort((a, b) => a.price - b.price)[0] : undefined
  const withAddon = next && addon ? quote(subtotal + addon.price, { ...NONE, methodId: next.method.id }).total : 0

  return (
    <Page spacer="cta">
      <TopNav title="장바구니" showCart={false} />

      <div className={s.selectAll}>
        <Checkbox label="전체 선택" checked={allSelected} onChange={(v) => toggleAll(v)} />
        <span className="t-body-md-strong c-text">
          전체 선택 ({selected.length}/{lines.length})
        </span>
        <button type="button" className="t-body-xs c-minimal" onClick={removeSelected}>
          선택 삭제
        </button>
      </div>
      <div className={s.line} />

      <Reveal as="ul" stagger className={s.items}>
        {lines.map(({ item, line }) => (
          <li key={item.key} className={s.item}>
            <Checkbox label={`${line.product.name} 선택`} checked={item.selected} onChange={() => toggleItem(item.key)} />
            <img src={line.product.image} alt="" />
            <div className={s.itemInfo}>
              <p className="t-body-md-strong c-text">{line.product.name}</p>
              <p className="t-body-xs c-minimal">
                {line.color} · {line.size} · {line.qty}개
              </p>
              <p className="t-price-md c-text">{won(line.product.price * line.qty)}</p>
              {item.justAdded && (
                <span className={motion.pop}>
                  <Tag>방금 담음</Tag>
                </span>
              )}
            </div>
          </li>
        ))}
      </Reveal>

      {subtotal > 0 && (
        <>
          <SectionGap />
          <Reveal as="section" className={s.section}>
            <div className={s.head}>
              <h2 className="t-heading-sm c-text">결제수단별 예상 금액</h2>
              <p className="t-body-xs c-minimal">장바구니 합계 기준이에요. 결제수단은 주문서에서 골라요</p>
            </div>

            <div className={s.rows}>
              <div className={s.row}>
                <span className={s.rowLabel}>
                  <span className="t-body-md c-sub">{usual.method.name}</span>
                  <Tag>평소 결제수단</Tag>
                </span>
                <AnimatedWon value={usual.total} className="t-subtitle-md c-text" />
              </div>
              {rows.map((q, i) => (
                <div key={q.method.id} className={cx(s.row, motion.enter)}>
                  <span className={s.rowLabel}>
                    <span className={i === 0 ? 't-subtitle-md c-text' : 't-body-md c-sub'}>{q.method.name}</span>
                    {i === 0 && <Tag variant="accentTonal">가장 저렴</Tag>}
                  </span>
                  <span className={s.rowValue}>
                    <AnimatedWon value={q.total} className={i === 0 ? 't-price-sm c-accent' : 't-subtitle-md c-text'} />
                    <span className="t-body-xs c-sub">{won(q.methodDiscount)} 할인</span>
                  </span>
                </div>
              ))}
            </div>

            {next ? (
              <div key={next.method.id} className={cx(s.nudge, motion.enter)}>
                <h3 className="t-heading-sm c-text">
                  {won(next.gap)} 더 담으면 {next.method.name} {won(next.amount)} 할인
                </h3>
                <div className={s.progress} role="progressbar" aria-valuemin={0} aria-valuemax={next.min} aria-valuenow={subtotal}>
                  <i style={{ width: `${Math.min(100, (subtotal / next.min) * 100)}%` }} />
                </div>
                <p className={cx(s.progressLabel, 't-body-xs')}>
                  <span className="c-sub">
                    {won(subtotal)} / {won(next.min)}
                  </span>
                  <span className="c-minimal">{won(next.gap)} 남음</span>
                </p>
                {addon && (
                  <>
                    <div className={s.addon}>
                      <img src={addon.image} alt="" />
                      <span>
                        <span className="t-body-md-strong c-text">{addon.name}</span>
                        <span className="t-price-sm c-text">{won(addon.price)}</span>
                      </span>
                      <Button size="small" onClick={() => addToCart({ productId: addon.id, color: addon.colors[0].name, size: addon.sizes[0].label, qty: 1 })}>
                        담기
                      </Button>
                    </div>
                    <p className="t-body-xs c-sub">
                      {josa(addon.short, '을/를')} 담고 {josa(next.method.name, '으로/로')} 결제하면 {won(withAddon)}이에요.
                      {subtotal > withAddon && ` 지금 ${USUAL_CARD_NAME} 금액보다 ${won(subtotal - withAddon)} 적어요`}
                    </p>
                  </>
                )}
              </div>
            ) : (
              met && (
                <div key={`met-${met.method.id}`} className={cx(s.nudge, s.nudgeMet, motion.enter)}>
                  <h3 className="t-heading-sm c-text">
                    {met.method.name} {won(met.amount)} 할인 조건을 채웠어요
                  </h3>
                  <div className={s.progress}>
                    <i style={{ width: '100%' }} />
                  </div>
                  <p className={cx(s.progressLabel, 't-body-xs')}>
                    <span className="c-sub">
                      {won(subtotal)} / {won(met.min)}
                    </span>
                    <span className="c-minimal">조건 충족</span>
                  </p>
                  <p className="t-body-xs c-sub">
                    주문서에서 {josa(met.method.name, '을/를')} 고르면 예상 금액 {won(quote(subtotal, { ...NONE, methodId: met.method.id }).total)}으로 바뀌어요
                  </p>
                </div>
              )
            )}
          </Reveal>

          <SectionGap />
          <Reveal as="section" className={s.summary}>
            <SummaryRow label="상품 금액" value={<AnimatedWon value={subtotal} />} />
            <SummaryRow label="배송비" value="무료" />
            <div className={s.line} />
            <p className={s.totalRow}>
              <span className="t-heading-sm c-text">결제 예정 금액</span>
              <AnimatedWon value={subtotal} className="t-heading-lg c-text" />
            </p>
            <p className="t-body-xs c-minimal">평소 결제수단({USUAL_CARD_NAME}) 기준이에요. 더 싼 결제수단은 주문서에서 바로 바꿀 수 있어요</p>
          </Reveal>
        </>
      )}

      <BottomCTA>
        <Button
          block
          disabled={selected.length === 0}
          onClick={() => {
            startCartCheckout()
            navigate('/checkout')
          }}
        >
          {selected.length === 0 ? (
            '상품을 선택해 주세요'
          ) : (
            <span>
              <AnimatedWon value={subtotal} /> 주문하기
            </span>
          )}
        </Button>
      </BottomCTA>
    </Page>
  )
}
