import { Navigate, useNavigate } from 'react-router-dom'
import { Icon } from '../components/Icon'
import { BottomCTA, Page, TopNav } from '../components/layout'
import { Reveal } from '../components/motion'
import { Button, SectionGap, SummaryRow, Tag } from '../components/ui'
import { cx, minusWon, won } from '../lib/format'
import { useShop } from '../store/useShop'
import s from './OrderComplete.module.css'

export default function OrderComplete() {
  const navigate = useNavigate()
  const order = useShop((st) => st.lastOrder)
  if (!order) return <Navigate to="/" replace />

  const q = order.quote
  const planned = q.methodDiscount
  const applied = order.discountApplied

  let message: string
  if (planned > 0 && !applied) {
    message = `${q.method.name} 할인 조건(1인 1회 등)에 맞지 않아 이번엔 적용되지 않았어요. 주문서에서 안내한 대로 ${won(order.paidTotal)}으로 결제됐어요`
  } else {
    message = planned > 0 ? `주문서에서 본 예상 금액 ${won(order.expectedTotal)}과 같아요.` : `주문서에서 본 금액 ${won(order.paidTotal)} 그대로 결제됐어요.`
    if (order.saving > 0) message += `\n이번 주문에서 ${won(order.saving)} 아꼈어요`
  }

  return (
    <Page spacer="cta">
      <TopNav title="주문 완료" showCart={false} onBack={() => navigate('/')} />

      <section className={s.hero}>
        <span className={s.statusIcon}>
          <Icon name="check" size={28} strokeWidth={2.5} />
        </span>
        <div className={s.text}>
          <h2 className="t-heading-lg c-text">주문이 완료됐어요</h2>
          <p className="t-body-md c-sub">{order.summary}</p>
        </div>
      </section>

      <SectionGap />

      <Reveal as="section" stagger delay={420} className={s.result}>
        <h2 className="t-heading-sm c-text">결제 결과</h2>
        <SummaryRow label="상품 금액" value={won(q.subtotal)} />
        <SummaryRow label="쿠폰 할인" value={minusWon(q.couponDiscount)} />
        <SummaryRow label="적립금 사용" value={minusWon(q.pointsUsed)} />
        {planned > 0 && (
          <SummaryRow
            label={`${q.method.name} 즉시할인`}
            tag={<Tag variant={applied ? 'successTonal' : 'warningTonal'}>{applied ? '적용됨' : '미적용'}</Tag>}
            value={applied ? minusWon(planned) : won(0)}
            valueClass={applied ? undefined : 'c-sub'}
          />
        )}
        <SummaryRow label="배송비" value="무료" />
        <div className={s.line} />
        <p className={s.totalRow}>
          <span className="t-heading-sm c-text">실제 결제 금액</span>
          <span className="t-heading-lg c-text">{won(order.paidTotal)}</span>
        </p>
        <p className={cx(s.confirm, planned > 0 && !applied ? s.warn : s.ok, 't-body-xs')}>{message}</p>
      </Reveal>

      <BottomCTA>
        <Button block onClick={() => navigate('/')}>
          쇼핑 계속하기
        </Button>
      </BottomCTA>
    </Page>
  )
}
