import { useRef, useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { AddressCard, BenefitNotice, CardItem, OWNED_CARDS, PaymentOption } from '../components/commerce'
import { Icon } from '../components/Icon'
import { BottomCTA, BottomSheet, Page, TopNav } from '../components/layout'
import { AnimatedWon, motion, Reveal } from '../components/motion'
import { Button, ExpandToggle, SectionGap, Select, SummaryRow, Tag, TextLink } from '../components/ui'
import { cx, josa, minusWon, won } from '../lib/format'
import { bestCombo, COUPON, manwonLabel, POINTS_BALANCE, quote, quotesByMethod, sortByTotal, USUAL_CARD_NAME, type BestCombo as Best, type Quote } from '../lib/pricing'
import { sumLines, useCheckoutLines, useShop } from '../store/useShop'
import s from './Checkout.module.css'

const REQUESTS = ['문 앞에 놓아주세요', '경비실에 맡겨주세요', '택배함에 넣어주세요', '배송 전에 연락 주세요']
const INSTALLMENTS = ['일시불', '2개월 무이자', '3개월 무이자', '6개월']

/** Figma 패턴 BestCombo — 가장 저렴하게 결제하는 방법 */
function BestComboCard({ best, onApply }: { best: Best; onApply: () => void }) {
  const q = best.quote
  const m = q.method
  const keepsThreshold = q.methodDiscount > 0 && !!m.discount?.min && q.couponDiscount + q.pointsUsed > 0
  return (
    <div className={cx(s.combo, motion.enter)}>
      <div className={s.head}>
        <h3 className={s.comboTitle}>
          <span className={cx(s.pct, 't-subtitle-xs')}>%</span>
          <span className="t-heading-sm c-text">가장 저렴하게 결제하는 방법</span>
        </h3>
        <span className={cx(s.saving, 't-subtitle-xs')}>
          <AnimatedWon value={best.saving} /> 절약
        </span>
      </div>
      {q.couponDiscount > 0 && <SummaryRow label="쿠폰" value={minusWon(q.couponDiscount)} />}
      {q.pointsUsed > 0 && <SummaryRow label="적립금" value={minusWon(q.pointsUsed)} />}
      {q.methodDiscount > 0 && <SummaryRow label={`${m.name}${m.note ? ` (${USUAL_CARD_NAME})` : ''}`} value={`${minusWon(q.methodDiscount)} 예정`} />}
      <div className={s.comboTotal}>
        <div className={s.comboLine} />
        <SummaryRow variant="total" label="예상 결제 금액" value={<AnimatedWon value={q.total} />} />
      </div>
      <p className={cx(s.condition, 't-body-xs')}>
        <Icon name="check" size={14} strokeWidth={2.4} />
        <span>
          {keepsThreshold
            ? `쿠폰·적립금을 써도 ${manwonLabel(m.discount!.min!)} 이상이라 ${m.name} 할인이 유지돼요`
            : '쿠폰, 적립금, 결제수단 할인을 모두 비교해서 가장 싼 조합을 골랐어요'}
        </span>
      </p>
      <Button variant="accent" size="medium" block onClick={onApply}>
        한 번에 적용하기
      </Button>
    </div>
  )
}

export default function Checkout() {
  const navigate = useNavigate()
  const lines = useCheckoutLines()
  const checkout = useShop((st) => st.checkout)
  const addresses = useShop((st) => st.addresses)
  const addressId = useShop((st) => st.addressId)
  const deliveryRequest = useShop((st) => st.deliveryRequest)
  const a = useShop.getState()

  const [expanded, setExpanded] = useState(false)
  const [addressSheet, setAddressSheet] = useState(false)
  const [pendingAddress, setPendingAddress] = useState(addressId)
  const leaving = useRef(false)

  if (leaving.current) return null
  if (lines.length === 0) return <Navigate to="/cart" replace />

  const subtotal = sumLines(lines)
  const count = lines.reduce((n, l) => n + l.qty, 0)
  const sel = { coupon: checkout.coupon, points: checkout.points }
  const q = quote(subtotal, checkout)
  const address = addresses.find((x) => x.id === addressId) ?? addresses[0]

  const best = bestCombo(subtotal)
  const showBest = !checkout.bestApplied && best.quote.total < q.total
  const directSaving = q.couponDiscount + q.pointsUsed
  const couponUsable = subtotal >= COUPON.min

  const all = quotesByMethod(subtotal, sel)
  const usual = all.find((x) => x.method.group === 'usual')!
  const easy = sortByTotal(all.filter((x) => x.method.group === 'easy'))
  const general = all.filter((x) => x.method.group === 'general')
  const cheapestQ: Quote | undefined = sortByTotal([usual, ...easy]).find((x) => x.methodDiscount > 0)
  const showGeneral = expanded || q.method.group === 'general'
  const suggest = cheapestQ && cheapestQ.total < q.total ? cheapestQ : null

  const pay = () => {
    if (q.method.id === 'kakaopay') {
      navigate('/pay/kakao')
      return
    }
    leaving.current = true
    a.placeOrder(true)
    navigate('/order/complete', { replace: true })
  }

  return (
    <Page spacer="cta">
      <TopNav title="주문서" showCart={false} />

      <Reveal as="section" stagger className={s.section}>
        <h2 className="t-heading-sm c-text">주문 상품 {count}개</h2>
        {lines.map((l) => (
          <div key={`${l.product.id}${l.color}${l.size}`} className={s.item}>
            <img src={l.product.image} alt="" />
            <div>
              <p className="t-body-md-strong c-text">{l.product.name}</p>
              <p className="t-body-xs c-minimal">
                {l.color} · {l.size} · {l.qty}개
              </p>
              <p className="t-price-sm c-text">{won(l.product.price * l.qty)}</p>
            </div>
          </div>
        ))}
      </Reveal>

      <SectionGap />

      <Reveal as="section" className={cx(s.section, s.sectionLoose)} delay={80}>
        <div className={s.head}>
          <h2 className="t-heading-sm c-text">배송지</h2>
          <TextLink
            onClick={() => {
              setPendingAddress(addressId)
              setAddressSheet(true)
            }}
          >
            배송지 관리
          </TextLink>
        </div>
        <AddressCard address={address} />
        <div className={s.request}>
          <p className="t-subtitle-sm c-sub">배송 요청사항</p>
          <Select label="배송 요청사항" value={deliveryRequest} options={REQUESTS} onChange={a.setDeliveryRequest} />
        </div>
      </Reveal>

      <SectionGap />

      <Reveal as="section" className={s.section} delay={160}>
        <div className={s.head}>
          <h2 className="t-heading-sm c-text">할인 · 적립</h2>
          <span className="t-subtitle-sm c-sub">
            {directSaving > 0 ? `${won(directSaving)} 할인 적용` : best.saving > 0 ? `최대 ${won(best.saving)} 할인` : couponUsable ? '쿠폰 1장 사용 가능' : ''}
          </span>
        </div>

        {checkout.bestApplied && (
          <BenefitNotice
            variant="applied"
            title="가장 저렴한 조합을 적용했어요"
            description={`${[q.couponDiscount > 0 && '쿠폰', q.pointsUsed > 0 && '적립금', q.methodDiscount > 0 && q.method.name].filter(Boolean).join(', ')}로 ${won(subtotal - q.total)} 절약`}
            action={
              <button type="button" className={cx(s.undo, 't-subtitle-sm c-sub')} onClick={a.revertBest}>
                되돌리기
              </button>
            }
          />
        )}
        {showBest && (
          <>
            <BestComboCard best={best} onApply={() => a.applyBest(subtotal)} />
            <p className="t-subtitle-sm c-minimal">직접 고르기</p>
          </>
        )}

        <div className={s.direct}>
          <div className={s.directRow}>
            <span>
              <span className="t-subtitle-md c-text">쿠폰</span>
              <span className="t-body-xs c-sub">{q.couponDiscount > 0 ? `${COUPON.name} 적용` : couponUsable ? '사용 가능 1장' : `${won(COUPON.min)} 이상 주문에 쓸 수 있어요`}</span>
            </span>
            <Button variant="secondary" size="small" disabled={!couponUsable} onClick={() => a.setCoupon(!checkout.coupon)}>
              {checkout.coupon ? '취소' : '선택'}
            </Button>
          </div>
          <div className={s.directRow}>
            <span>
              <span className="t-subtitle-md c-text">적립금</span>
              <span className="t-body-xs c-sub">{q.pointsUsed > 0 ? `${won(q.pointsUsed)} 사용` : `보유 ${won(POINTS_BALANCE)}`}</span>
            </span>
            <Button variant="secondary" size="small" onClick={() => a.setPoints(checkout.points > 0 ? 0 : POINTS_BALANCE)}>
              {checkout.points > 0 ? '취소' : '모두 사용'}
            </Button>
          </div>
        </div>
      </Reveal>

      <SectionGap />

      <Reveal as="section" className={cx(s.section, s.sectionPay)}>
        <div className={s.top}>
          <div className={s.head}>
            <h2 className="t-heading-sm c-text">결제수단</h2>
            <span className="t-body-xs c-minimal">할인 적용 예상 금액</span>
          </div>
          {suggest ? (
            <BenefitNotice
              key={`suggest-${suggest.method.id}`}
              variant="suggestion"
              title={`${josa(suggest.method.name, '으로/로')} 바꾸면 ${won(q.total - suggest.total)} 더 싸요`}
              description={
                suggest.method.note
                  ? `평소 쓰는 ${josa(USUAL_CARD_NAME, '으로/로')} 결제돼서 카드 실적도 그대로 쌓여요`
                  : `${won(suggest.total)} 예상이에요. 할인은 ${suggest.method.name}에서 최종 적용돼요`
              }
              action={
                <Button variant="accent" size="small" onClick={() => a.setMethod(suggest.method.id)}>
                  바꾸기
                </Button>
              }
            />
          ) : (
            q.methodDiscount > 0 && <BenefitNotice key={`applied-${q.method.id}`} variant="applied" title={`${josa(q.method.name, '으로/로')} 결제해요. ${won(q.methodDiscount)} 할인 예정이에요`} />
          )}
        </div>

        <div className={s.group} role="radiogroup" aria-label="평소 결제수단">
          <p className="t-subtitle-sm c-sub">평소 결제수단</p>
          <div className={s.list}>
            <PaymentOption
              q={usual}
              selected={q.method.id === usual.method.id}
              onSelect={() => a.setMethod(usual.method.id)}
              tag={
                <Tag size="small">
                  평소 결제수단
                </Tag>
              }
            />
            {q.method.id === usual.method.id && (
              <div className={cx(s.picker, motion.enter)}>
                <p className="t-subtitle-sm c-sub">결제할 카드</p>
                <div className={cx(s.cards, 'no-scrollbar')} role="radiogroup" aria-label="결제할 카드">
                  {OWNED_CARDS.map((c) => (
                    <CardItem key={c.id} card={c} selected={checkout.cardId === c.id} onSelect={() => a.setCard(c.id)} />
                  ))}
                </div>
                <Select label="할부" value={checkout.installment} options={INSTALLMENTS} onChange={a.setInstallment} hint="3개월까지 무이자" />
              </div>
            )}
          </div>
        </div>

        <div className={s.group} role="radiogroup" aria-label="간편결제">
          <p className="t-subtitle-sm c-sub">간편결제</p>
          <div className={s.list}>
            {easy.map((x) => (
              <PaymentOption
                key={x.method.id}
                q={x}
                selected={q.method.id === x.method.id}
                onSelect={() => a.setMethod(x.method.id)}
                tag={
                  cheapestQ?.method.id === x.method.id ? (
                    <Tag variant="accentTonal" size="small">
                      가장 저렴
                    </Tag>
                  ) : undefined
                }
              />
            ))}
          </div>
        </div>

        {showGeneral && (
          <div className={cx(s.group, motion.enter)} role="radiogroup" aria-label="일반결제">
            <p className="t-subtitle-sm c-sub">일반결제</p>
            <div className={s.list}>
              {general.map((x) => (
                <PaymentOption key={x.method.id} q={x} selected={q.method.id === x.method.id} onSelect={() => a.setMethod(x.method.id)} />
              ))}
            </div>
          </div>
        )}

        <ExpandToggle expanded={showGeneral} label={showGeneral ? '결제수단 접기' : '다른 결제수단 보기'} onClick={() => setExpanded(!showGeneral)} />
      </Reveal>

      <SectionGap />

      <Reveal as="section" className={s.section}>
        <h2 className="t-heading-sm c-text">결제 금액</h2>
        <SummaryRow label="상품 금액" value={won(subtotal)} />
        <SummaryRow label="쿠폰 할인" value={<AnimatedWon minus value={q.couponDiscount} />} />
        <SummaryRow label="적립금 사용" value={<AnimatedWon minus value={q.pointsUsed} />} />
        <SummaryRow label={q.methodDiscount > 0 ? `결제수단 할인 예정 (${q.method.name})` : '결제수단 할인'} value={<AnimatedWon minus value={q.methodDiscount} />} />
        <SummaryRow label="배송비" value="무료" />
        <SummaryRow variant="total" label={q.methodDiscount > 0 ? '예상 결제 금액' : '최종 결제 금액'} value={<AnimatedWon value={q.total} />} />
        <p className={cx(s.note, 't-body-xs')}>
          {q.methodDiscount > 0
            ? `할인은 ${q.method.name}에서 최종 확인돼요. 조건에 맞지 않으면 ${won(q.base)}으로 결제돼요`
            : `${q.method.group === 'easy' ? q.method.name : '카드'} 결제창에서도 ${won(q.total)}으로 보여요`}
        </p>
      </Reveal>

      <BottomCTA>
        <Button block onClick={pay}>
          <span>
            <AnimatedWon value={q.total} /> 결제하기
          </span>
        </Button>
      </BottomCTA>

      <BottomSheet
        open={addressSheet}
        title="배송지 선택"
        onClose={() => setAddressSheet(false)}
        actions={
          <>
            <Button
              block
              onClick={() => {
                a.selectAddress(pendingAddress)
                setAddressSheet(false)
              }}
            >
              이 배송지로 받기
            </Button>
            <Button variant="secondary" block onClick={() => navigate('/checkout/address/new')}>
              새 배송지 추가
            </Button>
          </>
        }
      >
        <div className={s.sheetList} role="radiogroup" aria-label="배송지">
          {addresses.map((x) => (
            <AddressCard key={x.id} address={x} showRadio showEdit selected={x.id === pendingAddress} onSelect={() => setPendingAddress(x.id)} onEdit={() => a.showToast('데모에서는 배송지를 수정할 수 없어요')} />
          ))}
        </div>
      </BottomSheet>
    </Page>
  )
}
