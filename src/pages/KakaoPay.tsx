import { useRef } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { Icon } from '../components/Icon'
import { KakaoPayWordmark } from '../components/PaymentLogo'
import { cx, won } from '../lib/format'
import { quote } from '../lib/pricing'
import { sumLines, useCheckoutLines, useShop } from '../store/useShop'
import s from './KakaoPay.module.css'

/**
 * 외부 결제 앱으로 넘어간 단계를 보여주는 데모 화면이에요.
 * 실제 카카오페이가 아니고, 카드 정보나 비밀번호를 받지 않아요.
 */
export default function KakaoPay() {
  const navigate = useNavigate()
  const lines = useCheckoutLines()
  const checkout = useShop((st) => st.checkout)
  const placeOrder = useShop((st) => st.placeOrder)
  const leaving = useRef(false)

  if (leaving.current) return null
  if (lines.length === 0 || checkout.methodId !== 'kakaopay') return <Navigate to="/checkout" replace />

  const q = quote(sumLines(lines), checkout)
  const count = lines.reduce((n, l) => n + l.qty, 0)
  const finish = (discountApplied: boolean) => {
    leaving.current = true
    placeOrder(discountApplied)
    navigate('/order/complete', { replace: true })
  }

  return (
    <div className={s.screen}>
      <p className={cx(s.demo, 't-subtitle-sm')}>데모 화면이에요 · 실제 카카오페이가 아니고 결제되지 않아요</p>

      <header className={s.header}>
        <KakaoPayWordmark height={20} />
        <button type="button" className={s.close} aria-label="닫고 주문서로 돌아가기" onClick={() => navigate(-1)}>
          <Icon name="close" strokeWidth={1.6} />
        </button>
      </header>

      <div className={s.summary}>
        <p className="t-body-md c-text">
          {lines[0].product.name}
          {count > 1 && ` 외 ${count - 1}건`}
        </p>
        <p className="t-heading-3xl c-text">{won(q.total)}</p>
        {q.methodDiscount > 0 && <p className="t-body-xs c-sub">카카오페이 즉시할인 {won(q.methodDiscount)} 적용</p>}
      </div>

      <div className={s.stage}>
        <div className={s.cards} aria-hidden="true">
          <span className={cx(s.card, s.peek)} />
          <span className={cx(s.card, s.stack2)} />
          <span className={cx(s.card, s.stack1)} />
          <div className={cx(s.card, s.main)}>
            <span className="t-heading-2xl">M</span>
            <span className={s.chip} />
            <div className={s.panel}>
              <div className={s.pointRow}>
                <span>
                  <span className="t-subtitle-sm c-text">페이포인트</span>
                  <span className="t-body-xs c-accent">보유 0원</span>
                </span>
                <span className={s.toggle} />
              </div>
              <div className={cx(s.installment, 't-body-sm')}>
                일시불
                <Icon name="chevron-down" size={16} />
              </div>
            </div>
          </div>
        </div>
        <p className="t-body-sm c-sub">현대카드 M &nbsp;|&nbsp; 1234*</p>
      </div>

      <div className={s.bottom}>
        <button type="button" className={cx(s.payBtn, 't-subtitle-lg')} onClick={() => finish(true)}>
          <Icon name="check" size={18} strokeWidth={2.2} />
          {won(q.total)} 결제하기
        </button>
        <p className="t-body-xs c-sub">데모라서 실제 결제나 개인정보 제공은 일어나지 않아요</p>
        <button type="button" className={cx(s.alt, 't-body-xs c-minimal')} onClick={() => finish(false)}>
          할인이 적용되지 않는 경우 보기
        </button>
      </div>
    </div>
  )
}
