import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { BottomCTA, Page, TopNav } from '../components/layout'
import { motion } from '../components/motion'
import { Button, CheckboxField, TextField } from '../components/ui'
import { cx } from '../lib/format'
import { useShop } from '../store/useShop'
import s from './Checkout.module.css'

const ORDERER = { name: '김지민', phone: '010-1234-5678' }

export default function AddressNew() {
  const navigate = useNavigate()
  const addAddress = useShop((st) => st.addAddress)
  const showToast = useShop((st) => st.showToast)
  const [same, setSame] = useState(true)
  const [name, setName] = useState(ORDERER.name)
  const [phone, setPhone] = useState(ORDERER.phone)
  const [zip, setZip] = useState('')
  const [road, setRoad] = useState('')
  const [detail, setDetail] = useState('')
  const [isDefault, setIsDefault] = useState(false)

  const valid = name.trim() && phone.trim() && road.trim()

  return (
    <Page spacer="cta">
      <TopNav title="배송지 추가" showCart={false} />
      <form className={cx(s.form, motion.stagger, motion.in)} onSubmit={(e) => e.preventDefault()}>
        <CheckboxField
          label="주문자 정보와 같아요"
          description={`${ORDERER.name}, ${ORDERER.phone}`}
          checked={same}
          onChange={(v) => {
            setSame(v)
            setName(v ? ORDERER.name : '')
            setPhone(v ? ORDERER.phone : '')
          }}
        />
        <div className={s.fieldGroup}>
          <p className="t-subtitle-sm c-sub">받는 분</p>
          <TextField aria-label="받는 분" placeholder="이름을 입력해 주세요" value={name} onChange={(e) => setName(e.target.value)} autoComplete="off" />
        </div>
        <div className={s.fieldGroup}>
          <p className="t-subtitle-sm c-sub">연락처</p>
          <TextField aria-label="연락처" placeholder="숫자만 입력해 주세요" inputMode="tel" value={phone} onChange={(e) => setPhone(e.target.value)} autoComplete="off" />
        </div>
        <div className={s.fieldGroup}>
          <p className="t-subtitle-sm c-sub">주소</p>
          <div className={s.zip}>
            <TextField aria-label="우편번호" placeholder="우편번호" value={zip} readOnly />
            <Button
              variant="secondary"
              onClick={() => {
                setZip('04001')
                setRoad('서울시 마포구 양화로 00')
                showToast('데모용 주소를 넣었어요')
              }}
            >
              주소 검색
            </Button>
          </div>
          <TextField aria-label="주소" placeholder="주소 검색으로 입력돼요" value={road} readOnly />
          <TextField aria-label="상세 주소" placeholder="상세 주소를 입력해 주세요" value={detail} onChange={(e) => setDetail(e.target.value)} autoComplete="off" />
        </div>
        <CheckboxField label="기본 배송지로 저장" checked={isDefault} onChange={setIsDefault} />
      </form>
      <BottomCTA>
        <Button
          block
          disabled={!valid}
          onClick={() => {
            addAddress({ name: name.trim(), phone: phone.trim(), address: [road, detail.trim()].filter(Boolean).join(', '), isDefault })
            navigate(-1)
          }}
        >
          저장하고 사용하기
        </Button>
      </BottomCTA>
    </Page>
  )
}
