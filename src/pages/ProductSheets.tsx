import { useState } from 'react'
import { BottomSheet } from '../components/layout'
import { AnimatedWon } from '../components/motion'
import { Button, CheckboxMark, Chip, QuantityStepper, SizeOption, Swatch, Textarea } from '../components/ui'
import type { Product } from '../data/products'
import { cx } from '../lib/format'
import { useShop } from '../store/useShop'
import s from './Product.module.css'

interface Option {
  color: string
  size: string
}

export function OptionSheet({ open, product, option, onChange, onClose, onBuy }: { open: boolean; product: Product; option: Option; onChange: (o: Option) => void; onClose: () => void; onBuy: () => void }) {
  const [qty, setQty] = useState(1)
  const addToCart = useShop((st) => st.addToCart)
  const startDirect = useShop((st) => st.startDirect)
  const showToast = useShop((st) => st.showToast)
  const item = { productId: product.id, color: option.color, size: option.size, qty }
  const soldOut = product.sizes.filter((z) => z.soldOut).map((z) => z.label)

  return (
    <BottomSheet
      open={open}
      title="옵션 선택"
      onClose={onClose}
      actionsLayout="inline"
      actions={
        <>
          <Button
            variant="secondary"
            grow
            onClick={() => {
              addToCart(item)
              onClose()
              showToast('장바구니에 담았어요')
            }}
          >
            장바구니
          </Button>
          <Button
            grow
            onClick={() => {
              startDirect(item)
              onBuy()
            }}
          >
            구매하기
          </Button>
        </>
      }
    >
      <div className={s.optGroup}>
        <p className={s.optHead}>
          <span>
            <span className="t-subtitle-md c-text">색상</span>
            <span className="t-body-md c-sub">{option.color}</span>
          </span>
        </p>
        <div className={s.swatches}>
          {product.colors.map((c) => (
            <Swatch key={c.name} name={c.name} color={c.hex} selected={c.name === option.color} onClick={() => onChange({ ...option, color: c.name })} />
          ))}
        </div>
      </div>

      <div className={s.optGroup}>
        <p className={s.optHead}>
          <span>
            <span className="t-subtitle-md c-text">사이즈</span>
            <span className="t-body-md c-sub">{option.size}</span>
          </span>
          <span className="t-body-xs c-sub">사이즈 가이드</span>
        </p>
        <div className={s.sizes}>
          {product.sizes.map((z) => (
            <SizeOption key={z.label} selected={z.label === option.size} disabled={z.soldOut} onClick={() => onChange({ ...option, size: z.label })}>
              {z.label}
            </SizeOption>
          ))}
        </div>
        {soldOut.length > 0 && <p className="t-body-xs c-minimal">{soldOut.join(', ')}은 품절이에요. 재입고 알림을 받을 수 있어요</p>}
      </div>

      <div className={s.selected}>
        <div className={s.selectedRow}>
          <span>
            <span className="t-body-sm c-sub">{product.name}</span>
            <span className="t-subtitle-md c-text">
              {option.color} / {option.size}
            </span>
          </span>
          <QuantityStepper value={qty} onChange={setQty} />
        </div>
        <p className={cx(s.right, 't-price-md c-text')}>
          <AnimatedWon value={product.price * qty} />
        </p>
      </div>

      <p className={s.total}>
        <span className="t-body-md c-sub">총 상품 금액 ({qty}개)</span>
        <AnimatedWon value={product.price * qty} className="t-price-lg c-text" />
      </p>
    </BottomSheet>
  )
}

const INQUIRY_TYPES = ['사이즈', '상품', '재입고', '기타']

export function InquirySheet({ open, product, option, onClose }: { open: boolean; product: Product; option: Option; onClose: () => void }) {
  const [type, setType] = useState(INQUIRY_TYPES[0])
  const [text, setText] = useState('')
  const [secret, setSecret] = useState(true)
  const showToast = useShop((st) => st.showToast)

  return (
    <BottomSheet
      open={open}
      title="상품 문의"
      onClose={onClose}
      actions={
        <Button
          block
          disabled={text.trim().length === 0}
          onClick={() => {
            setText('')
            onClose()
            showToast('문의를 등록했어요 (데모라 저장되지 않아요)')
          }}
        >
          문의 등록하기
        </Button>
      }
    >
      <div className={s.sheetProduct}>
        <img src={product.image} alt="" />
        <span>
          <span className="t-body-md-strong c-text">{product.name}</span>
          <span className="t-body-xs c-minimal">
            {option.color} · {option.size}
          </span>
        </span>
      </div>

      <div className={s.optGroup}>
        <p className="t-subtitle-md c-text">문의 유형</p>
        <div className={s.chips}>
          {INQUIRY_TYPES.map((t) => (
            <Chip key={t} selected={t === type} onClick={() => setType(t)}>
              {t}
            </Chip>
          ))}
        </div>
      </div>

      <div className={s.optGroup}>
        <p className="t-subtitle-md c-text">문의 내용</p>
        <Textarea label="문의 내용" value={text} onChange={setText} placeholder="궁금한 점을 적어주세요" />
      </div>

      <button type="button" role="checkbox" aria-checked={secret} className={s.secret} onClick={() => setSecret(!secret)}>
        <CheckboxMark checked={secret} />
        <span className="t-body-md c-text">비밀글로 문의하기</span>
      </button>

      <p className="t-body-xs c-minimal">답변이 등록되면 알림으로 알려드려요. 평일 기준 하루 안에 답변드려요</p>
    </BottomSheet>
  )
}
