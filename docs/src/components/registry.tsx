/**
 * 컴포넌트 문서 데이터.
 * 설명, 속성, 사용 규칙은 Figma "0. Design System" 페이지의 Guide 내용을 옮겼고,
 * 미리보기는 쇼핑몰 코드(src/components)의 실제 컴포넌트를 그대로 그려요.
 */
import { useState, type ReactNode } from 'react'
import { AddressCard, BenefitNotice, CardItem, OWNED_CARDS, PaymentOption, ProductCard, ProductRow, PromoCard } from '../../../src/components/commerce'
import { BottomCTA, BottomSheet, TabBar, TopNav, WishButton } from '../../../src/components/layout'
import { PaymentLogo } from '../../../src/components/PaymentLogo'
import {
  Badge,
  Button,
  CheckboxField,
  CheckboxMark,
  Chip,
  ExpandToggle,
  InlineNotice,
  PageIndicator,
  QuantityStepper,
  RadioMark,
  SectionGap,
  SectionHeader,
  Select,
  SizeOption,
  SummaryRow,
  Swatch,
  Tag,
  Textarea,
  TextField,
  TextLink,
  type TagVariant,
} from '../../../src/components/ui'
import { Icon } from '../../../src/components/Icon'
import { CATEGORIES as SHOP_CATEGORIES, getProduct } from '../../../src/data/products'
import { quote, type LogoBrand, type MethodId } from '../../../src/lib/pricing'
import type { StageProps } from '../kit'
import type { Category } from '../nav'
import { CategoryItem, DocCheckbox, DocPrice, RadioList, RadioListItem, ScaleOption, SegmentedControl, SheetHeader, StatusBar, Tabs, ThresholdProgress } from './extras'

export interface ExampleDoc extends StageProps {
  label: string
  node: ReactNode
}
export interface PropDoc {
  name: string
  type: string
  def: string
  desc: string
  examples?: ExampleDoc[]
  cols?: 1 | 2
}
export interface ComponentDoc {
  id: string
  name: string
  category: Category
  lead: string
  /** Figma Guide 프레임 */
  figma: string
  /** 쇼핑몰 코드의 위치. 없으면 공용 컴포넌트가 없다는 뜻이에요 */
  code?: string
  codeNote?: string
  hero: ReactNode
  heroStage?: StageProps
  props: PropDoc[]
  usage: string[]
  /** 이 컴포넌트 전용 토큰 */
  tokens?: string[]
  /** 전용 토큰이 없을 때 바로 쓰는 Semantic 토큰 */
  semantic?: string[]
  sample?: string
  related?: string[]
}

/* ── 속성 표기 도우미 ── */
const variant = (name: string, options: string[], def: string, desc: string, examples?: ExampleDoc[], cols?: 1 | 2): PropDoc => ({ name, type: options.map((o) => `"${o}"`).join(' | '), def: `"${def}"`, desc, examples, cols })
const bool = (name: string, def: boolean, desc: string, examples?: ExampleDoc[], cols?: 1 | 2): PropDoc => ({ name, type: 'boolean', def: String(def), desc, examples, cols })
const text = (name: string, def: string, desc: string): PropDoc => ({ name, type: 'text', def: `"${def}"`, desc })
const ex = (label: string, node: ReactNode, stage?: StageProps): ExampleDoc => ({ label, node, ...stage })
const W = ({ children }: { children: ReactNode }) => <div className="d-w">{children}</div>
/** 사이즈 옵션 한 칸 (5개가 한 줄에 놓일 때의 너비) */
const Size1 = ({ children }: { children: ReactNode }) => <div style={{ display: 'flex', width: 64 }}>{children}</div>
/** 2열 목록의 상품 카드 한 칸 너비 */
const Card1 = ({ children }: { children: ReactNode }) => <div style={{ width: 169, textAlign: 'left' }}>{children}</div>

/* ── 상태가 있는 미리보기 ── */
function ChipDemo() {
  const [on, setOn] = useState('전체')
  return (
    <div className="d-row">
      {['전체', '레깅스', '브라탑', '아우터'].map((c) => (
        <Chip key={c} selected={on === c} onClick={() => setOn(c)}>
          {c}
        </Chip>
      ))}
    </div>
  )
}
function ExpandDemo() {
  const [open, setOpen] = useState(false)
  return (
    <W>
      <ExpandToggle expanded={open} label={open ? '결제수단 접기' : '다른 결제수단 보기'} onClick={() => setOpen(!open)} />
    </W>
  )
}
function CheckboxDemo() {
  const [a, setA] = useState(true)
  return (
    <button type="button" role="checkbox" aria-checked={a} className="d-row" onClick={() => setA(!a)}>
      <CheckboxMark checked={a} />
      <span className="t-body-md c-text">전체 선택</span>
    </button>
  )
}
function CheckboxFieldDemo() {
  const [a, setA] = useState(true)
  return (
    <W>
      <CheckboxField checked={a} onChange={setA} label="받는 사람이 주문자와 같아요" description="김지민, 010-1234-5678" />
    </W>
  )
}
function RadioDemo() {
  const [v, setV] = useState(0)
  return (
    <div className="d-row" role="radiogroup">
      {['일시불', '3개월 무이자'].map((l, i) => (
        <button key={l} type="button" role="radio" aria-checked={v === i} className="d-row" onClick={() => setV(i)}>
          <RadioMark selected={v === i} />
          <span className="t-body-md c-text">{l}</span>
        </button>
      ))}
    </div>
  )
}
function SegDemo() {
  const [v, setV] = useState<0 | 1>(0)
  return (
    <W>
      <SegmentedControl labels={['최근 배송지', '새로 입력']} selected={v} onChange={setV} />
    </W>
  )
}
const REQUESTS = ['문 앞에 놓아주세요', '경비실에 맡겨주세요', '택배함에 넣어주세요']
function SelectDemo({ hint }: { hint?: string }) {
  const [v, setV] = useState(REQUESTS[0])
  return (
    <W>
      <Select label="배송 요청사항" value={v} options={REQUESTS} onChange={setV} hint={hint} />
    </W>
  )
}
function TextareaDemo() {
  const [v, setV] = useState('')
  return (
    <W>
      <Textarea label="문의 내용" value={v} onChange={setV} placeholder="궁금한 점을 적어주세요" />
    </W>
  )
}
function SizeDemo() {
  const [v, setV] = useState('S')
  return (
    <W>
      <div style={{ display: 'flex', gap: 8 }}>
        {['XS', 'S', 'M', 'L', 'XL'].map((s) => (
          <SizeOption key={s} selected={v === s} disabled={s === 'XL'} onClick={() => setV(s)}>
            {s}
          </SizeOption>
        ))}
      </div>
    </W>
  )
}
const COLORS = [
  { name: '블랙', hex: '#1b1c1e' },
  { name: '차콜', hex: '#4a4d52' },
  { name: '세이지', hex: '#a3b59b' },
  { name: '샌드', hex: '#ddd0b8' },
]
function SwatchDemo() {
  const [v, setV] = useState('블랙')
  return (
    <div className="d-col" style={{ alignItems: 'center' }}>
      <div className="d-row">
        {COLORS.map((c) => (
          <Swatch key={c.name} name={c.name} color={c.hex} selected={v === c.name} onClick={() => setV(c.name)} />
        ))}
      </div>
      <span className="t-body-md c-sub">색상 {v}</span>
    </div>
  )
}
function StepperDemo({ start = 1 }: { start?: number }) {
  const [v, setV] = useState(start)
  return <QuantityStepper value={v} onChange={setV} />
}
function TextFieldDemo() {
  const [v, setV] = useState('')
  return (
    <W>
      <div className="d-col" style={{ gap: 8 }}>
        <span className="t-subtitle-sm c-sub">받는 분</span>
        <TextField aria-label="받는 분" placeholder="이름을 입력해 주세요" value={v} onChange={(e) => setV(e.target.value)} />
      </div>
    </W>
  )
}
const GENERAL = [
  ['신용·체크카드', '할인 없음'],
  ['계좌이체', '할인 없음'],
  ['무통장입금', '할인 없음'],
]
function RadioListDemo() {
  const [v, setV] = useState(0)
  return (
    <W>
      <RadioList>
        {GENERAL.map(([label, description], i) => (
          <RadioListItem key={label} label={label} description={description} value="108,000원" selected={v === i} divider={i < GENERAL.length - 1} onSelect={() => setV(i)} />
        ))}
      </RadioList>
    </W>
  )
}
const TAB_ITEMS = ['상세정보', '사이즈', '리뷰 1,204', '문의']
function TabsDemo() {
  const [v, setV] = useState(0)
  return (
    <>
      <Tabs items={TAB_ITEMS} active={v} onChange={setV} />
      {/* 탭 아래에 내용이 이어진다는 걸 보여줘요 */}
      <p className="t-body-sm c-minimal" style={{ padding: '20px 20px 24px' }}>
        {TAB_ITEMS[v]} 내용이 여기에 이어져요
      </p>
    </>
  )
}
const q = (methodId: MethodId, subtotal = 108000) => quote(subtotal, { coupon: false, points: 0, methodId })
function PaymentDemo() {
  const [v, setV] = useState<MethodId>('kakaopay')
  return (
    <W>
      <div className="d-col" role="radiogroup">
        <PaymentOption q={q('card')} selected={v === 'card'} onSelect={() => setV('card')} tag={<Tag size="small">평소 결제수단</Tag>} />
        <PaymentOption
          q={q('kakaopay')}
          selected={v === 'kakaopay'}
          onSelect={() => setV('kakaopay')}
          tag={
            <Tag variant="accentTonal" size="small">
              가장 저렴
            </Tag>
          }
        />
      </div>
    </W>
  )
}
const ADDRESSES = [
  { id: 'a1', name: '김지민', phone: '010-1234-5678', address: '서울시 마포구 월드컵로 00, 101동 1001호', isDefault: true },
  { id: 'a2', name: '김지민', phone: '010-1234-5678', address: '서울시 강남구 테헤란로 00, 8층', label: '회사' },
]
function AddressDemo() {
  const [v, setV] = useState('a1')
  return (
    <W>
      <div className="d-col" role="radiogroup">
        {ADDRESSES.map((a) => (
          <AddressCard key={a.id} address={a} showRadio showEdit selected={v === a.id} onSelect={() => setV(a.id)} />
        ))}
      </div>
    </W>
  )
}
function CardItemDemo() {
  const [v, setV] = useState(OWNED_CARDS[0].id)
  return (
    <W>
      <div className="x-scroll no-scrollbar" role="radiogroup">
        {OWNED_CARDS.map((c) => (
          <CardItem key={c.id} card={c} selected={v === c.id} onSelect={() => setV(c.id)} />
        ))}
      </div>
    </W>
  )
}
function WishDemo() {
  const [on, setOn] = useState(false)
  return <WishButton on={on} onClick={() => setOn(!on)} />
}
function ThresholdDemo() {
  const [met, setMet] = useState(false)
  return (
    <W>
      <div className="d-col" style={{ gap: 16 }}>
        <div style={{ padding: 16, borderRadius: 12, background: 'var(--surface-highlight-secondary)' }}>
          {met ? (
            <ThresholdProgress title="토스페이 8,000원 할인 조건을 채웠어요" current="121,700원 / 120,000원" remain="조건 충족" percent={100} />
          ) : (
            <ThresholdProgress title="3,200원 더 담으면 토스페이 8,000원 할인" current="116,800원 / 120,000원" remain="3,200원 남음" percent={97} />
          )}
        </div>
        <Button variant="secondary" size="small" style={{ alignSelf: 'center' }} onClick={() => setMet(!met)}>
          {met ? '처음으로' : '헤어밴드 담기'}
        </Button>
      </div>
    </W>
  )
}
/** 시트 구성을 고정된 그림으로 보여줘요 */
function SheetMock({ actions }: { actions: 'single' | 'inline' | 'stacked' | 'none' }) {
  return (
    <div style={{ width: '100%', background: 'var(--sheet-surface)', borderRadius: 'var(--sheet-radius) var(--sheet-radius) 0 0' }}>
      <SheetHeader title="배송지 선택" />
      <div className="d-col" style={{ gap: 24, padding: '8px 20px 20px' }}>
        <AddressCard address={ADDRESSES[0]} showRadio selected />
        {actions !== 'none' && (
          <div className={actions === 'inline' ? 'd-row' : 'd-col'} style={{ gap: 8, flexWrap: 'nowrap' }}>
            {actions === 'inline' && (
              <Button variant="secondary" grow>
                장바구니
              </Button>
            )}
            <Button block={actions !== 'inline'} grow={actions === 'inline'}>
              {actions === 'inline' ? '구매하기' : '이 배송지로 받기'}
            </Button>
            {actions === 'stacked' && (
              <Button variant="secondary" block>
                새 배송지 추가
              </Button>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
function SheetDemo() {
  const [open, setOpen] = useState(false)
  return (
    <>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
        <Button variant="secondary" size="medium" onClick={() => setOpen(true)}>
          시트 열기
        </Button>
      </div>
      <BottomSheet
        open={open}
        title="배송지 선택"
        onClose={() => setOpen(false)}
        actions={
          <Button block onClick={() => setOpen(false)}>
            이 배송지로 받기
          </Button>
        }
      >
        <AddressCard address={ADDRESSES[0]} showRadio selected />
      </BottomSheet>
    </>
  )
}

const SET = getProduct('airy-set')!
const LEGGINGS = getProduct('airy-leggings')!
const TAGS: TagVariant[] = ['neutral', 'inverse', 'accentTonal', 'accent', 'outline', 'successTonal', 'warningTonal', 'criticalTonal']
const BRANDS: LogoBrand[] = ['hyundaiCard', 'kakaoPay', 'naverPay', 'tossPay', 'payco', 'card']
const INPUT_TOKENS = ['input-surface', 'input-border', 'input-border-focus', 'input-text-placeholder', 'input-radius']

export const COMPONENTS: ComponentDoc[] = [
  /* ───────── Actions ───────── */
  {
    id: 'button',
    name: 'Button',
    category: 'Actions',
    lead: '페이지의 주요 행동과 보조 행동에 쓰는 버튼이에요. 사진 위 버튼(white)과 알약 형태(rounded)까지 하나의 컴포넌트로 다뤄요.',
    figma: '806:932',
    code: 'src/components/ui.tsx › Button',
    hero: (
      <div className="d-row">
        <Button>구매하기</Button>
        <Button variant="secondary">장바구니</Button>
        <Button variant="accent">한 번에 적용하기</Button>
      </div>
    ),
    props: [
      variant('variant', ['primary', 'secondary', 'accent', 'ghost', 'tonal', 'white'], 'primary', 'white는 사진이나 어두운 배경 위에만 써요. tonal은 그레이 면 버튼으로 펼치기, 더보기 같은 보조 동작에 써요.', [
        ex('variant=primary', <Button size="medium">버튼</Button>),
        ex('variant=secondary', <Button size="medium" variant="secondary">버튼</Button>),
        ex('variant=accent', <Button size="medium" variant="accent">버튼</Button>),
        ex('variant=ghost', <Button size="medium" variant="ghost">버튼</Button>),
        ex('variant=tonal', <Button size="medium" variant="tonal">버튼</Button>),
        ex('variant=white', <Button size="medium" variant="white">버튼</Button>, { tone: 'image' }),
      ]),
      variant('size', ['large', 'medium', 'small'], 'large', '높이 52, 44, 32px이에요. 하단 고정 버튼은 large, 카드 안은 medium, 줄 안의 보조 행동은 small을 써요.', [
        ex('size=large', <Button>버튼</Button>),
        ex('size=medium', <Button size="medium">버튼</Button>),
        ex('size=small', <Button size="small">버튼</Button>),
      ]),
      bool('rounded', false, 'true면 알약 형태예요. 배너, 사진 위 버튼, 짧은 행동 버튼에 써요.', [
        ex('rounded=false', <Button size="medium">버튼</Button>),
        ex('rounded=true', <Button size="medium" rounded>버튼</Button>),
        ex('white + rounded + trailing', <Button size="small" variant="white" rounded trailing>컬렉션 보기</Button>, { tone: 'image' }),
      ]),
      bool('trailing', false, '오른쪽 화살표 아이콘을 켜요. 다른 화면으로 이동하는 버튼에만 써요.', [
        ex('trailing=false', <Button size="medium" variant="secondary">전체보기</Button>),
        ex('trailing=true', <Button size="medium" variant="secondary" trailing>전체보기</Button>),
      ]),
      bool('disabled', false, '누를 수 없는 상태예요. 이유를 버튼 글자로 알려줘요 (예: 상품을 선택해 주세요).', [
        ex('disabled=false', <Button size="medium">주문하기</Button>),
        ex('disabled=true', <Button size="medium" disabled>상품을 선택해 주세요</Button>),
      ]),
      text('text', '버튼', '버튼 글자예요. 행동을 동사로 써요.'),
    ],
    usage: [
      '한 화면에서 primary는 하나만 써요.',
      '혜택을 바로 적용하는 행동에는 variant=accent를 써요. text-accent와 같은 코발트예요.',
      '사진, 배너 위에서는 variant=white와 rounded=true를 함께 써요.',
      '다른 화면으로 이동하는 버튼만 trailing=true로 화살표를 붙여요.',
      '하단 고정 버튼은 BottomCTA를 써요.',
    ],
    tokens: ['button-primary-surface', 'button-primary-text', 'button-secondary-surface', 'button-secondary-border', 'button-secondary-text', 'button-accent-surface', 'button-accent-text', 'button-tonal-surface', 'button-tonal-text', 'button-white-surface', 'button-white-text', 'button-surface-disabled', 'button-text-disabled', 'button-radius', 'button-radius-rounded', 'button-gap', 'button-height-large', 'button-height-medium', 'button-height-small', 'button-padding-x-large', 'button-padding-x-medium', 'button-padding-x-small'],
    sample: `<Button onClick={buy}>구매하기</Button>\n<Button variant="secondary" size="medium">장바구니</Button>\n<Button variant="white" size="small" rounded trailing>컬렉션 보기</Button>`,
    related: ['bottom-cta', 'text-link', 'expand-toggle'],
  },
  {
    id: 'text-link',
    name: 'TextLink',
    category: 'Actions',
    lead: '텍스트와 화살표로 된 가벼운 이동 링크예요.',
    figma: '757:436',
    code: 'src/components/ui.tsx › TextLink',
    hero: <TextLink>배송지 관리</TextLink>,
    props: [
      variant('tone', ['default', 'onImage'], 'default', '사진 위에서는 onImage로 흰 글자를 써요.', [ex('tone=default', <TextLink>배송지 관리</TextLink>), ex('tone=onImage', <TextLink tone="onImage">컬렉션 보기</TextLink>, { tone: 'image' })]),
      text('text', '배송지 관리', '어디로 가는지 알 수 있게 써요.'),
    ],
    usage: ['섹션 제목 오른쪽, 카드 안의 보조 이동에 써요.', '이미지 위에서는 tone=onImage를 사용해요.'],
    semantic: ['text-sub', 'text-on'],
    sample: `<TextLink onClick={openAddressSheet}>배송지 관리</TextLink>`,
    related: ['button', 'section-header'],
  },
  {
    id: 'chip',
    name: 'Chip',
    category: 'Actions',
    lead: '필터나 카테고리를 고르는 칩이에요.',
    figma: '757:476',
    code: 'src/components/ui.tsx › Chip',
    hero: <ChipDemo />,
    props: [
      bool('selected', false, '고른 칩은 검정 면으로 바뀌어요.', [ex('selected=false', <Chip>칩</Chip>), ex('selected=true', <Chip selected>칩</Chip>)]),
      text('text', '칩', '두 글자에서 네 글자로 짧게 써요.'),
    ],
    usage: ['여러 개 중 하나를 고를 때 selected=true로 표시해요.'],
    tokens: ['chip-surface', 'chip-border', 'chip-text', 'chip-surface-selected', 'chip-text-selected', 'chip-radius'],
    sample: `<Chip selected={type === '사이즈'} onClick={() => setType('사이즈')}>사이즈</Chip>`,
    related: ['size-option', 'segmented-control'],
  },
  {
    id: 'expand-toggle',
    name: 'ExpandToggle',
    category: 'Actions',
    lead: '잘 쓰지 않는 선택지를 접어 두었다가 펼쳐 보여주는 줄이에요.',
    figma: '872:1063',
    code: 'src/components/ui.tsx › ExpandToggle',
    hero: <ExpandDemo />,
    props: [
      bool('expanded', false, '펼치면 화살표가 뒤집히고 글자가 "접기"로 바뀌어요.', [
        ex('expanded=false', <W><ExpandToggle expanded={false} label="다른 결제수단 보기" onClick={() => {}} /></W>),
        ex('expanded=true', <W><ExpandToggle expanded label="결제수단 접기" onClick={() => {}} /></W>),
      ], 2),
      text('label', '다른 결제수단 보기', '펼치면 무엇이 나오는지 써요.'),
      bool('showHint', false, 'Figma에서 라벨 옆에 포함된 선택지를 보조 글자로 보여줘요.'),
    ],
    usage: ['자주 쓰지 않는 선택지를 접어 둘 때, 목록 바로 아래에 둬요.', '그레이 tonal(button-tonal-surface) 면이라 테두리 있는 Select와 구분돼요.', '펼치면 같은 목록 스타일로 이어 붙이고, 버튼은 맨 아래로 내려 "접기"로 바꿔요.'],
    tokens: ['button-tonal-surface', 'button-tonal-text', 'button-radius'],
    sample: `<ExpandToggle expanded={open} label={open ? '결제수단 접기' : '다른 결제수단 보기'} onClick={() => setOpen(!open)} />`,
    related: ['button', 'select'],
  },

  /* ───────── Selection & Input ───────── */
  {
    id: 'checkbox',
    name: 'Checkbox',
    category: 'Selection & Input',
    lead: '여러 항목을 고를 수 있는 체크박스예요.',
    figma: '757:555',
    code: 'src/components/ui.tsx › Checkbox, CheckboxMark',
    codeNote: 'indeterminate와 disabled는 Figma에만 있어요. 쇼핑몰 코드는 checked만 써요.',
    hero: <CheckboxDemo />,
    props: [
      bool('checked', false, '선택 여부예요.', [ex('checked=false', <DocCheckbox />), ex('checked=true', <DocCheckbox checked />)]),
      bool('indeterminate', false, '하위 항목 중 일부만 선택됐을 때 켜요. 켜면 checked 값과 상관없이 가로 막대로 보여요.', [ex('indeterminate=false', <DocCheckbox checked />), ex('indeterminate=true', <DocCheckbox indeterminate />)]),
      bool('disabled', false, '고를 수 없는 상태예요. 세 가지 선택 상태 모두에 있어요.', [ex('checked=false', <DocCheckbox disabled />), ex('checked=true', <DocCheckbox checked disabled />), ex('indeterminate=true', <DocCheckbox indeterminate disabled />)]),
    ],
    usage: ['라벨이 함께 필요하면 CheckboxField를 써요.', '전체 선택처럼 하위 항목을 묶는 체크박스는 일부만 선택됐을 때 indeterminate=true로 표시해요.'],
    tokens: ['checkbox-surface', 'checkbox-border', 'checkbox-surface-checked', 'checkbox-mark', 'checkbox-surface-disabled', 'checkbox-border-disabled', 'checkbox-surface-checked-disabled', 'checkbox-mark-disabled'],
    sample: `<Checkbox label="전체 선택" checked={all} onChange={toggleAll} />`,
    related: ['checkbox-field', 'radio'],
  },
  {
    id: 'checkbox-field',
    name: 'CheckboxField',
    category: 'Selection & Input',
    lead: '체크박스와 라벨, 설명을 묶은 필드예요.',
    figma: '757:604',
    code: 'src/components/ui.tsx › CheckboxField',
    hero: <CheckboxFieldDemo />,
    heroStage: { tone: 'white' },
    props: [
      text('label', '받는 사람이 주문자와 같아요', '고르면 어떻게 되는지 한 문장으로 써요.'),
      text('description', '김지민, 010-1234-5678', '라벨을 보충하는 값이나 설명이에요.'),
      bool('showDescription', true, '설명 줄을 켜고 꺼요.', [
        ex('showDescription=true', <W><CheckboxField checked onChange={() => {}} label="주문자 정보와 같아요" description="김지민, 010-1234-5678" /></W>, { tone: 'white' }),
        ex('showDescription=false', <W><CheckboxField checked={false} onChange={() => {}} label="기본 배송지로 저장" /></W>, { tone: 'white' }),
      ], 2),
    ],
    usage: ['설명이 필요 없으면 showDescription=false로 꺼요.'],
    semantic: ['surface-sub', 'text', 'text-sub', 'radius-card'],
    sample: `<CheckboxField label="기본 배송지로 저장" checked={isDefault} onChange={setIsDefault} />`,
    related: ['checkbox'],
  },
  {
    id: 'radio',
    name: 'Radio',
    category: 'Selection & Input',
    lead: '여러 항목 중 하나만 고르는 라디오예요.',
    figma: '757:658',
    code: 'src/components/ui.tsx › RadioMark',
    hero: <RadioDemo />,
    props: [bool('selected', false, '고른 항목은 두꺼운 검정 고리로 바뀌어요.', [ex('selected=false', <RadioMark selected={false} />), ex('selected=true', <RadioMark selected />)])],
    usage: ['카드 형태로 고를 때는 AddressCard, PaymentOption 안에서 써요.'],
    semantic: ['surface', 'border-field', 'border-selected'],
    sample: `<RadioMark selected={method === 'kakaopay'} />`,
    related: ['radio-list-item', 'payment-option', 'address-card'],
  },
  {
    id: 'segmented-control',
    name: 'SegmentedControl',
    category: 'Selection & Input',
    lead: '2개의 보기를 전환하는 컨트롤이에요.',
    figma: '757:697',
    codeNote: 'Figma에만 있어요. 배송지 흐름을 바텀시트로 바꾸면서 쇼핑몰 화면에서는 쓰지 않게 됐어요.',
    hero: <SegDemo />,
    props: [
      variant('selected', ['first', 'second'], 'first', '지금 보고 있는 쪽이에요.', [
        ex('selected=first', <W><SegmentedControl labels={['최근 배송지', '새로 입력']} selected={0} /></W>),
        ex('selected=second', <W><SegmentedControl labels={['최근 배송지', '새로 입력']} selected={1} /></W>),
      ], 2),
      text('label1', '최근 배송지', '첫 번째 보기 이름'),
      text('label2', '새로 입력', '두 번째 보기 이름'),
    ],
    usage: ['보기 전환에만 쓰고, 값 선택에는 Radio를 써요.'],
    semantic: ['surface-container', 'surface', 'text', 'text-minimal', 'radius-control', 'radius-inner'],
    related: ['tabs', 'chip'],
  },
  {
    id: 'select',
    name: 'Select',
    category: 'Selection & Input',
    lead: '목록에서 값을 고르는 선택 필드예요.',
    figma: '757:761',
    code: 'src/components/ui.tsx › Select',
    codeNote: '웹에서는 기기 기본 선택 목록을 띄워요. Figma 시안은 BottomSheet로 목록을 보여줘요.',
    hero: <SelectDemo />,
    props: [
      text('value', '문 앞에 놓아주세요', '지금 고른 값이에요.'),
      bool('showHint', false, '값 옆에 보조 설명을 붙여요.', [ex('showHint=false', <SelectDemo />), ex('showHint=true', <SelectDemo hint="3개월까지 무이자" />)], 2),
      text('hint', '보조 설명', 'showHint가 켜졌을 때 보이는 글자예요.'),
    ],
    usage: ['배송 요청사항처럼 정해진 옵션이 있을 때 써요.', '선택지가 많아 화면에 다 펼치기 어려울 때 써요. 누르면 BottomSheet로 목록을 보여줘요.', 'showHint로 값 옆에 보조 설명(예: 포함된 선택지)을 붙일 수 있어요.'],
    tokens: [...INPUT_TOKENS, 'select-icon'],
    sample: `<Select label="배송 요청사항" value={request} options={REQUESTS} onChange={setRequest} />`,
    related: ['text-field', 'expand-toggle', 'bottom-sheet'],
  },
  {
    id: 'textarea',
    name: 'Textarea',
    category: 'Selection & Input',
    lead: '여러 줄 글을 쓰는 입력 필드예요.',
    figma: '757:826',
    code: 'src/components/ui.tsx › Textarea',
    hero: <TextareaDemo />,
    props: [],
    usage: ['글자 수 제한이 있으면 카운터를 함께 보여줘요.'],
    tokens: INPUT_TOKENS,
    sample: `<Textarea label="문의 내용" value={text} onChange={setText} placeholder="궁금한 점을 적어주세요" max={500} />`,
    related: ['text-field'],
  },
  {
    id: 'size-option',
    name: 'SizeOption',
    category: 'Selection & Input',
    lead: '상품 사이즈를 고르는 옵션이에요.',
    figma: '757:880',
    code: 'src/components/ui.tsx › SizeOption',
    hero: <SizeDemo />,
    props: [
      bool('selected', false, '고른 사이즈예요.', [ex('selected=false', <Size1><SizeOption>S</SizeOption></Size1>), ex('selected=true', <Size1><SizeOption selected>S</SizeOption></Size1>)]),
      bool('disabled', false, '품절된 사이즈예요.', [ex('disabled=false', <Size1><SizeOption>XL</SizeOption></Size1>), ex('disabled=true', <Size1><SizeOption disabled>XL</SizeOption></Size1>)]),
      text('text', 'S', '사이즈 이름'),
    ],
    usage: ['품절 사이즈는 disabled=true로 보여주고 숨기지 않아요.'],
    semantic: ['surface', 'border', 'text', 'text-disabled', 'radius-inner'],
    tokens: ['chip-surface-selected', 'chip-text-selected'],
    sample: `<SizeOption selected={size === 'S'} disabled={soldOut} onClick={() => setSize('S')}>S</SizeOption>`,
    related: ['swatch', 'chip'],
  },
  {
    id: 'swatch',
    name: 'Swatch',
    category: 'Selection & Input',
    lead: '상품 색상을 고르는 원형 견본이에요.',
    figma: '757:940',
    code: 'src/components/ui.tsx › Swatch',
    hero: <SwatchDemo />,
    props: [bool('selected', false, '고른 색은 바깥에 검정 고리가 생겨요.', [ex('selected=false', <Swatch name="세이지" color="#a3b59b" />), ex('selected=true', <Swatch name="세이지" color="#a3b59b" selected />)])],
    usage: ['선택된 색상 이름을 옆에 글자로 함께 보여줘요.'],
    semantic: ['border-selected', 'radius-chip'],
    sample: `<Swatch name="세이지" color="#a3b59b" selected={color === '세이지'} onClick={() => setColor('세이지')} />`,
    related: ['size-option'],
  },
  {
    id: 'scale-option',
    name: 'ScaleOption',
    category: 'Selection & Input',
    lead: '원단 두께, 신축성처럼 정도를 표시하는 칸이에요.',
    figma: '757:982',
    codeNote: '쇼핑몰에서는 상품 상세(ProductDetail.tsx) 안에 바로 그렸어요. 공용 컴포넌트는 아직 없어요.',
    hero: (
      <W>
        <div className="d-col" style={{ padding: 16, borderRadius: 12, background: 'var(--surface-sub)' }}>
          {[
            ['두께', ['얇음', '보통', '도톰'], 1],
            ['신축성', ['적음', '보통', '좋음'], 2],
            ['비침', ['없음', '약간', '있음'], 0],
          ].map(([label, options, on]) => (
            <div key={label as string} className="d-row" style={{ flexWrap: 'nowrap' }}>
              <span className="t-body-sm-strong c-text" style={{ width: 52, flexShrink: 0 }}>
                {label as string}
              </span>
              <ScaleOption options={options as string[]} selected={on as number} />
            </div>
          ))}
        </div>
      </W>
    ),
    heroStage: { tone: 'white' },
    props: [
      bool('selected', false, '해당하는 정도예요.', [ex('selected=false', <div style={{ width: 90, padding: 8, borderRadius: 8, background: 'var(--surface-sub)' }}><ScaleOption options={['보통']} selected={-1} /></div>, { tone: 'white' }), ex('selected=true', <div style={{ width: 90, padding: 8, borderRadius: 8, background: 'var(--surface-sub)' }}><ScaleOption options={['보통']} selected={0} /></div>, { tone: 'white' })]),
      text('text', '보통', '정도를 나타내는 낱말'),
    ],
    usage: ['선택은 사용자가 아니라 상품 정보를 보여줄 때 써요.'],
    semantic: ['surface', 'surface-inverse', 'text-minimal', 'text-on', 'radius-image'],
    related: ['size-option'],
  },
  {
    id: 'quantity-stepper',
    name: 'QuantityStepper',
    category: 'Selection & Input',
    lead: '구매 수량을 하나씩 늘리거나 줄이는 스테퍼예요.',
    figma: '823:1005',
    code: 'src/components/ui.tsx › QuantityStepper',
    hero: <StepperDemo />,
    props: [{ name: 'value', type: 'text', def: '"1"', desc: '지금 수량이에요. 최소 수량이면 − 가 비활성 색으로 바뀌어요.', examples: [ex('value=1', <StepperDemo />), ex('value=3', <StepperDemo start={3} />)] }],
    usage: ['최소 수량(1)에서는 − 버튼을 비활성 처리해요.', '재고보다 많이 담을 수 없도록 최대값을 함께 안내해요.', '옵션 선택 바텀시트의 선택한 옵션 카드 안에서 사용해요.'],
    semantic: ['surface', 'border-field', 'icon', 'text-disabled', 'radius-control'],
    sample: `<QuantityStepper value={qty} onChange={setQty} min={1} max={9} />`,
    related: ['bottom-sheet'],
  },
  {
    id: 'text-field',
    name: 'TextField',
    category: 'Selection & Input',
    lead: '이름, 연락처, 주소처럼 짧은 글자를 입력받는 한 줄 입력창이에요.',
    figma: '862:1983',
    code: 'src/components/ui.tsx › TextField',
    hero: <TextFieldDemo />,
    props: [
      bool('filled', false, '입력 전에는 placeholder, 입력 후에는 본문 색으로 보여요.', [
        ex('filled=false', <W><TextField aria-label="받는 분" placeholder="이름을 입력해 주세요" readOnly /></W>),
        ex('filled=true', <W><TextField aria-label="받는 분" value="김지민" readOnly /></W>),
      ], 2),
      text('text', '김지민', '입력한 값 또는 placeholder'),
    ],
    usage: ['입력 전에는 placeholder(text-minimal), 입력 후에는 filled=true로 바꿔요.', '위에 subtitle-sm 라벨을 붙이고, 라벨과 입력창 사이는 space-stack-sm이에요.', '높이는 Select와 같은 48px이에요.'],
    tokens: INPUT_TOKENS,
    sample: `<TextField aria-label="받는 분" placeholder="이름을 입력해 주세요" value={name} onChange={(e) => setName(e.target.value)} />`,
    related: ['select', 'textarea'],
  },
  {
    id: 'radio-list-item',
    name: 'RadioListItem',
    category: 'Selection & Input',
    lead: '목록 안에서 하나를 고르는 라디오 한 줄이에요. 이름, 설명, 오른쪽 값을 보여줘요.',
    figma: '872:1143',
    codeNote: 'Figma에만 있어요. 쇼핑몰은 일반결제 목록도 PaymentOption 카드로 따로따로 보여줘요.',
    hero: <RadioListDemo />,
    heroStage: { tone: 'white' },
    props: [
      bool('selected', false, '고른 줄이에요.', [
        ex('selected=false', <W><RadioList><RadioListItem label="무통장입금" description="할인 없음" value="108,000원" divider={false} /></RadioList></W>),
        ex('selected=true', <W><RadioList><RadioListItem label="무통장입금" description="할인 없음" value="108,000원" divider={false} selected /></RadioList></W>),
      ], 2),
      text('label', '무통장입금', '항목 이름'),
      bool('showDescription', true, '이름 아래 설명 줄'),
      bool('showValue', true, '오른쪽 금액. 비교가 필요 없으면 꺼요.'),
      bool('showDivider', true, '아래 구분선. 마지막 줄은 꺼요.'),
    ],
    usage: ['카드 하나로 묶은 목록 안에서 써요. 카드 좌우 여백은 space-200이에요.', '마지막 줄은 showDivider=false로 구분선을 숨겨요.', '금액 비교가 필요 없으면 showValue=false로 숨겨요.'],
    semantic: ['surface', 'border', 'border-sub', 'text', 'text-sub', 'text-minimal', 'radius-card'],
    related: ['radio', 'payment-option'],
  },

  /* ───────── Display ───────── */
  {
    id: 'tag',
    name: 'Tag',
    category: 'Display',
    lead: '상태나 속성을 짧게 표시하는 태그예요.',
    figma: '758:286',
    code: 'src/components/ui.tsx › Tag',
    hero: (
      <div className="d-row">
        <Tag variant="inverse">BEST</Tag>
        <Tag>무료배송</Tag>
        <Tag variant="accentTonal">가장 저렴</Tag>
        <Tag variant="successTonal">적용됨</Tag>
      </div>
    ),
    props: [
      variant('variant', TAGS, 'neutral', '의미에 따라 골라요. Tonal은 옅은 바탕에 진한 글자예요.', TAGS.map((v) => ex(`variant=${v}`, <Tag variant={v}>태그</Tag>))),
      variant('size', ['medium', 'small'], 'medium', '높이 20, 16px이에요.', [ex('size=medium', <Tag>태그</Tag>), ex('size=small', <Tag size="small">태그</Tag>)]),
      text('text', '태그', '한 낱말로 짧게 써요.'),
    ],
    usage: ['할인, 혜택 관련은 variant=accentTonal, 상태 표시는 neutral과 inverse를 써요.', '상품 카드처럼 좁은 곳에서는 size=small을 써요.', '답변 완료, 적용됨 같은 상태는 successTonal, 대기와 미적용은 warningTonal, 오류는 criticalTonal을 써요.'],
    tokens: ['tag-neutral-surface', 'tag-neutral-text', 'tag-inverse-surface', 'tag-inverse-text', 'tag-accentTonal-surface', 'tag-accentTonal-text', 'tag-accent-surface', 'tag-accent-text', 'tag-successTonal-surface', 'tag-successTonal-text', 'tag-warningTonal-surface', 'tag-warningTonal-text', 'tag-criticalTonal-surface', 'tag-criticalTonal-text', 'tag-radius'],
    sample: `<Tag variant="accentTonal">가장 저렴</Tag>\n<Tag variant="successTonal">적용됨</Tag>`,
    related: ['badge', 'payment-option'],
  },
  {
    id: 'price',
    name: 'Price',
    category: 'Display',
    lead: '할인율, 판매가, 정가를 함께 보여주는 가격 표시예요.',
    figma: '758:400',
    code: 'src/components/ui.tsx › Price',
    codeNote: '코드의 Price는 할인율과 판매가만 그려요. 쇼핑몰 상품 화면에서는 정가를 취소선으로 가격 위에 따로 붙여요.',
    hero: <DocPrice rate="10%" amount="108,000원" original="120,000원" size="large" />,
    heroStage: { tone: 'white' },
    props: [
      variant('variant', ['default', 'sale'], 'default', '할인 중이면 sale로 할인율을 코발트로 보여줘요.', [ex('variant=default', <DocPrice amount="108,000원" />), ex('variant=sale', <DocPrice rate="10%" amount="108,000원" />)]),
      variant('size', ['large', 'medium', 'small'], 'large', 'price-lg, price-md, price-sm 텍스트 스타일을 써요.', [
        ex('size=large', <DocPrice rate="10%" amount="108,000원" size="large" />),
        ex('size=medium', <DocPrice rate="10%" amount="108,000원" />),
        ex('size=small', <DocPrice rate="10%" amount="108,000원" size="small" />),
      ], 2),
      bool('showOriginal', true, '판매가 옆에 정가를 옅은 색으로 함께 보여줘요.', [ex('showOriginal=true', <DocPrice rate="10%" amount="108,000원" original="120,000원" />), ex('showOriginal=false', <DocPrice rate="10%" amount="108,000원" />)]),
      text('rate', '10%', '할인율'),
      text('amount', '108,000원', '판매가'),
      text('original', '120,000원', '정가'),
    ],
    usage: ['할인 중이면 variant=sale, 정가는 showOriginal로 켜요.'],
    tokens: ['price-text', 'price-sale-text', 'price-original-text'],
    sample: `<Price amount={product.price} rate={discountRate(product)} size="md" />`,
    related: ['product-card', 'summary-row'],
  },
  {
    id: 'payment-logo',
    name: 'PaymentLogo',
    category: 'Display',
    lead: '결제수단 공식 심볼이에요. 24px 원형으로 통일해요.',
    figma: '758:501',
    code: 'src/components/PaymentLogo.tsx › PaymentLogo',
    hero: (
      <div className="d-row" style={{ gap: 12, flexWrap: 'nowrap' }}>
        {BRANDS.map((b) => (
          <PaymentLogo key={b} brand={b} size={36} />
        ))}
      </div>
    ),
    props: [variant('brand', BRANDS, 'hyundaiCard', '결제수단이에요. card는 브랜드가 없는 일반 카드 표시예요.', BRANDS.map((b) => ex(`brand=${b}`, <PaymentLogo brand={b} size={32} />)))],
    usage: ['PaymentOption, 결제 관련 카드의 마크 자리에만 써요.', '새 결제수단은 brand 값을 추가해서 넣어요.'],
    sample: `<PaymentLogo brand="kakaoPay" />`,
    related: ['payment-option', 'promo-card'],
  },
  {
    id: 'page-indicator',
    name: 'PageIndicator',
    category: 'Display',
    lead: '사진 위에 현재 위치를 보여주는 glass 표시예요.',
    figma: '758:564',
    code: 'src/components/ui.tsx › PageIndicator',
    hero: <PageIndicator>1 / 5</PageIndicator>,
    heroStage: { tone: 'image' },
    props: [text('text', '1 / 5', '현재 장 / 전체 장')],
    usage: ['사진 오른쪽 아래에 16px 여백을 두고 놓아요.'],
    tokens: ['page-indicator-border'],
    semantic: ['surface-transparent', 'text', 'radius-chip'],
    sample: `<PageIndicator>1 / 5</PageIndicator>`,
    related: ['product-card'],
  },
  {
    id: 'inline-notice',
    name: 'InlineNotice',
    category: 'Display',
    lead: '한두 줄의 짧은 안내 박스예요.',
    figma: '758:602',
    code: 'src/components/ui.tsx › InlineNotice',
    hero: (
      <W>
        <InlineNotice>페이로 결제해도 평소 카드 실적이 그대로 쌓여요</InlineNotice>
      </W>
    ),
    heroStage: { tone: 'white' },
    props: [
      bool('showIcon', true, '앞의 체크 아이콘을 켜고 꺼요.', [
        ex('showIcon=true', <W><InlineNotice>페이로 결제해도 평소 카드 실적이 그대로 쌓여요</InlineNotice></W>, { tone: 'white' }),
        ex('showIcon=false', <W><InlineNotice icon={false}>모델 168cm · 상의 S, 하의 S 착용</InlineNotice></W>, { tone: 'white' }),
      ], 2),
      text('text', '페이로 결제해도 평소 카드 실적이 그대로 쌓여요', '한두 줄로 써요.'),
    ],
    usage: ['혜택을 제안하거나 적용을 알려야 하면 BenefitNotice를 써요.'],
    semantic: ['surface-sub', 'text-sub', 'text', 'radius-inner'],
    sample: `<InlineNotice>페이로 결제해도 평소 카드 실적이 그대로 쌓여요</InlineNotice>`,
    related: ['benefit-notice'],
  },
  {
    id: 'section-header',
    name: 'SectionHeader',
    category: 'Display',
    lead: '섹션 제목과 전체보기 링크예요.',
    figma: '758:647',
    code: 'src/components/ui.tsx › SectionHeader',
    hero: (
      <W>
        <SectionHeader variant="overline" title="RANKING" subtitle="이번 주 가장 많이 산 상품" link="VIEW ALL →" />
      </W>
    ),
    heroStage: { tone: 'white' },
    props: [
      variant('variant', ['default', 'overline'], 'default', 'overline은 영문 대문자 머리말 스타일이에요.', [
        ex('variant=default', <W><SectionHeader title="지금 많이 찾는" subtitle="이번 주 가장 많이 산 상품" link="전체보기" /></W>, { tone: 'white' }),
        ex('variant=overline', <W><SectionHeader variant="overline" title="THIS WEEK'S DROP" link="VIEW ALL →" /></W>, { tone: 'white' }),
      ], 2),
      text('title', '지금 많이 찾는', '섹션 제목'),
      bool('showSubtitle', true, '제목 아래 설명 줄'),
      bool('showLink', true, '오른쪽 전체보기 링크'),
    ],
    usage: ['홈처럼 편집형 화면은 variant=overline, 일반 목록은 default를 써요.'],
    semantic: ['text', 'text-sub'],
    sample: `<SectionHeader variant="overline" title="RANKING" subtitle="이번 주 가장 많이 산 상품" link="VIEW ALL →" />`,
    related: ['text-link', 'section-gap'],
  },
  {
    id: 'section-gap',
    name: 'SectionGap',
    category: 'Display',
    lead: '섹션 사이를 나누는 12px 회색 띠예요.',
    figma: '758:727',
    code: 'src/components/ui.tsx › SectionGap',
    hero: (
      <>
        <div style={{ padding: 20 }}>
          <p className="t-heading-sm c-text">배송지</p>
        </div>
        <SectionGap />
        <div style={{ padding: 20 }}>
          <p className="t-heading-sm c-text">할인 · 적립</p>
        </div>
      </>
    ),
    heroStage: { phone: true },
    props: [],
    usage: ['화면 안 큰 묶음 사이에만 쓰고, 묶음 안에서는 구분선을 써요.'],
    tokens: ['section-gap-surface', 'section-gap-height'],
    sample: `<SectionGap />`,
    related: ['section-header'],
  },
  {
    id: 'badge',
    name: 'Badge',
    category: 'Display',
    lead: '아이콘 위에 개수를 알려주는 작은 배지예요.',
    figma: '860:1030',
    code: 'src/components/ui.tsx › Badge',
    hero: (
      <span style={{ position: 'relative', display: 'inline-flex', transform: 'scale(1.6)' }}>
        <Icon name="cart" />
        <span style={{ position: 'absolute', left: 13, top: -5 }}>
          <Badge count={3} />
        </span>
      </span>
    ),
    props: [{ name: 'count', type: 'text', def: '"3"', desc: '개수예요. 100개 이상은 99+로 줄여요.', examples: [ex('count=3', <Badge count={3} />), ex('count=12', <Badge count={12} />), ex('count=99+', <Badge count={120} />)] }],
    usage: ['TopNav 장바구니 아이콘 우상단에 겹쳐 사용해요.', '100개 이상은 99+로 줄여 표시해요.', '0개일 때는 배지를 숨겨요 (TopNav cartBadge=false).'],
    semantic: ['surface-accent-primary', 'text-on-accent', 'surface', 'radius-chip'],
    sample: `<Badge count={cartCount} />`,
    related: ['top-nav', 'tag'],
  },

  /* ───────── Commerce ───────── */
  {
    id: 'product-card',
    name: 'ProductCard',
    category: 'Commerce',
    lead: '상품 이미지, 이름, 가격, 혜택을 보여주는 카드예요.',
    figma: '758:767',
    code: 'src/components/commerce.tsx › ProductCard',
    hero: (
      <div style={{ width: 350, maxWidth: '100%', textAlign: 'left' }} className="x-grid2">
        <ProductCard product={SET} showBenefit />
        <ProductCard product={LEGGINGS} showBenefit />
      </div>
    ),
    heroStage: { tone: 'white' },
    props: [
      variant('layout', ['grid', 'scroll'], 'grid', 'grid는 2열 목록, scroll은 가로 스크롤 목록(너비 150px)이에요.', [
        ex('layout=grid', <Card1><ProductCard product={SET} /></Card1>, { tone: 'white' }),
        ex('layout=scroll', <ProductCard product={SET} layout="scroll" />, { tone: 'white' }),
      ], 2),
      bool('showBenefit', true, '가장 저렴한 결제수단의 혜택가를 한 줄로 보여줘요.', [
        ex('showBenefit=true', <Card1><ProductCard product={SET} showBenefit /></Card1>, { tone: 'white' }),
        ex('showBenefit=false', <Card1><ProductCard product={SET} /></Card1>, { tone: 'white' }),
      ], 2),
      bool('showBadge', true, 'BEST, NEW 태그'),
      bool('showRating', true, '별점과 리뷰 수'),
      bool('showWish', true, '찜 버튼'),
      text('name', '에어리 레깅스 + 브라탑 세트', '상품 이름. 한 줄로 줄여요.'),
    ],
    usage: ['2열 목록은 layout=grid, 가로 스크롤은 scroll을 써요.', '결제수단 혜택가는 showBenefit으로 한 줄만 보여줘요.'],
    tokens: ['product-card-image-radius', 'product-card-image-surface', 'product-card-wish-surface', 'product-card-wish-border', 'product-card-wish-size', 'rating-icon'],
    sample: `<ProductCard product={product} showBenefit />\n<ProductCard product={product} layout="scroll" />`,
    related: ['product-row', 'price', 'tag'],
  },
  {
    id: 'product-row',
    name: 'ProductRow',
    category: 'Commerce',
    lead: '랭킹 목록의 한 줄이에요.',
    figma: '758:920',
    code: 'src/components/commerce.tsx › ProductRow',
    hero: (
      <W>
        <ProductRow product={SET} rank={1} trend={{ dir: 'up', value: 2 }} />
        <ProductRow product={LEGGINGS} rank={2} trend={{ dir: 'down', value: 1 }} />
      </W>
    ),
    heroStage: { tone: 'white' },
    props: [
      text('rank', '1', '순위'),
      text('name', '에어리 레깅스 + 브라탑 세트', '상품 이름'),
      bool('showTrend', true, '순위 변동 표시', [
        ex('showTrend=true', <W><ProductRow product={SET} rank={1} trend={{ dir: 'up', value: 2 }} /></W>, { tone: 'white' }),
        ex('showTrend=false', <W><ProductRow product={SET} rank={1} /></W>, { tone: 'white' }),
      ], 2),
      { name: '_trendIcon', type: 'instance swap', def: 'icon/caret-up', desc: '오르면 caret-up, 내리면 caret-down으로 바꿔 끼워요.' },
    ],
    usage: ['순위, 썸네일, 이름, 가격, 순위 변동 순서로 놓아요.'],
    semantic: ['text', 'text-minimal', 'icon-sub', 'radius-image'],
    sample: `<ProductRow product={product} rank={1} trend={{ dir: 'up', value: 2 }} />`,
    related: ['product-card'],
  },
  {
    id: 'category-item',
    name: 'CategoryItem',
    category: 'Commerce',
    lead: '원형 이미지와 라벨로 된 카테고리예요.',
    figma: '758:985',
    codeNote: '쇼핑몰에서는 홈(Home.tsx) 안에 바로 그렸어요. 공용 컴포넌트는 아직 없어요.',
    hero: (
      <div style={{ display: 'flex', justifyContent: 'space-between', width: 350, maxWidth: '100%' }}>
        {SHOP_CATEGORIES.map((c) => (
          <CategoryItem key={c.label} label={c.label} image={c.image} />
        ))}
      </div>
    ),
    heroStage: { tone: 'white' },
    props: [text('label', '세트', '두 글자에서 네 글자')],
    usage: ['한 줄에 6개까지 놓고, 라벨은 두 글자에서 네 글자로 써요.'],
    semantic: ['text', 'surface-placeholder', 'radius-chip'],
    related: ['chip'],
  },
  {
    id: 'promo-card',
    name: 'PromoCard',
    category: 'Commerce',
    lead: '이벤트와 혜택을 알리는 카드예요.',
    figma: '758:1024',
    code: 'src/components/commerce.tsx › PromoCard',
    hero: <PromoCard logo="kakaoPay" overline="결제 혜택" title="카카오페이 5,000원 할인" description="10만 원 이상, 11월 30일까지" />,
    heroStage: { tone: 'white' },
    props: [
      variant('media', ['logo', 'image'], 'logo', '결제 혜택은 결제수단 로고, 상품 혜택은 상품 사진을 써요.', [
        ex('media=logo', <PromoCard logo="kakaoPay" overline="결제 혜택" title="카카오페이 5,000원 할인" description="10만 원 이상, 11월 30일까지" />, { tone: 'white' }),
        ex('media=image', <PromoCard image="/images/set.webp" overline="SET OFFER" title="세트로 사면 10% 더" description="레깅스 + 브라탑" />, { tone: 'white' }),
      ], 2),
      text('overline', '결제 혜택', '혜택 종류'),
      text('title', '카카오페이 5,000원 할인', '혜택 내용'),
      text('description', '10만 원 이상, 11월 30일까지', '조건과 기간'),
    ],
    usage: ['결제 혜택은 media=logo, 상품 혜택은 image를 써요.'],
    semantic: ['surface-sub', 'text', 'text-sub', 'text-minimal', 'icon-sub', 'radius-card'],
    sample: `<PromoCard logo="kakaoPay" overline="결제 혜택" title="카카오페이 5,000원 할인" description="10만 원 이상, 11월 30일까지" />`,
    related: ['payment-logo', 'benefit-notice'],
  },
  {
    id: 'payment-option',
    name: 'PaymentOption',
    category: 'Commerce',
    lead: '결제수단을 고르고 예상 결제 금액을 보여주는 카드예요.',
    figma: '758:1107',
    code: 'src/components/commerce.tsx › PaymentOption',
    hero: <PaymentDemo />,
    heroStage: { tone: 'white' },
    props: [
      bool('selected', false, '고른 결제수단은 테두리가 검정으로 바뀌어요.', [
        ex('selected=false', <W><PaymentOption q={q('payco')} selected={false} onSelect={() => {}} /></W>, { tone: 'white' }),
        ex('selected=true', <W><PaymentOption q={q('payco')} selected onSelect={() => {}} /></W>, { tone: 'white' }),
      ], 2),
      bool('highlight', false, '할인이 들어간 금액을 코발트로 강조해요.', [
        ex('highlight=false', <W><PaymentOption q={q('card')} selected={false} onSelect={() => {}} /></W>, { tone: 'white' }),
        ex('highlight=true', <W><PaymentOption q={q('kakaopay')} selected={false} onSelect={() => {}} /></W>, { tone: 'white' }),
      ], 2),
      bool('showTag', true, '이름 옆 태그 (평소 결제수단, 가장 저렴)'),
      bool('showNote', true, '실제 결제 카드 안내 줄 (현대카드로 결제, 실적 인정)'),
      bool('showLogo', true, '결제수단 로고. 일반결제는 꺼요.'),
      text('method', '카카오페이', '결제수단 이름'),
      text('condition', '10만 원 이상 5,000원 할인', '할인 조건'),
      text('amount', '103,000원', '이 수단으로 결제했을 때 예상 금액'),
    ],
    usage: ['평소 결제수단을 맨 위에 두고, 가장 저렴한 수단은 highlight=true로 금액을 강조해요.', '조건 문구는 모노톤으로, 강조는 금액에만 써요.'],
    tokens: ['payment-option-surface', 'payment-option-border', 'payment-option-border-selected', 'payment-option-amount-text-accent', 'payment-option-radius'],
    sample: `<PaymentOption\n  q={quote(subtotal, { coupon, points, methodId: 'kakaopay' })}\n  selected={methodId === 'kakaopay'}\n  onSelect={() => setMethod('kakaopay')}\n  tag={<Tag variant="accentTonal" size="small">가장 저렴</Tag>}\n/>`,
    related: ['payment-logo', 'card-item', 'benefit-notice', 'radio'],
  },
  {
    id: 'address-card',
    name: 'AddressCard',
    category: 'Commerce',
    lead: '저장된 배송지를 고르는 카드예요.',
    figma: '758:1283',
    code: 'src/components/commerce.tsx › AddressCard',
    hero: <AddressDemo />,
    heroStage: { tone: 'white' },
    props: [
      bool('selected', true, '고른 배송지예요.', [
        ex('selected=true', <W><AddressCard address={ADDRESSES[0]} showRadio selected onSelect={() => {}} /></W>, { tone: 'white' }),
        ex('selected=false', <W><AddressCard address={ADDRESSES[0]} showRadio onSelect={() => {}} /></W>, { tone: 'white' }),
      ], 2),
      bool('showRadio', true, '고르는 목록에서는 켜고, 주문서에 한 장만 보여줄 때는 꺼요.', [
        ex('showRadio=true', <W><AddressCard address={ADDRESSES[1]} showRadio /></W>, { tone: 'white' }),
        ex('showRadio=false', <W><AddressCard address={ADDRESSES[1]} /></W>, { tone: 'white' }),
      ], 2),
      bool('showTag', true, '기본 배송지 태그'),
      bool('showEdit', true, '오른쪽 수정 링크'),
      text('name', '김지민', '받는 분'),
      text('address', '서울시 마포구 월드컵로 00, 101동 1001호', '주소'),
      text('meta', '010-1234-5678', '연락처와 별칭'),
    ],
    usage: ['기본 배송지에는 태그를 붙이고, 선택된 카드에만 수정 링크를 보여줘요.'],
    semantic: ['surface', 'border', 'border-selected', 'text', 'text-sub', 'radius-card'],
    sample: `<AddressCard address={address} showRadio showEdit selected={id === address.id} onSelect={() => setId(address.id)} />`,
    related: ['radio', 'bottom-sheet'],
  },
  {
    id: 'benefit-notice',
    name: 'BenefitNotice',
    category: 'Commerce',
    lead: '혜택을 제안하거나 적용됐음을 알리는 안내예요.',
    figma: '758:1374',
    code: 'src/components/commerce.tsx › BenefitNotice',
    hero: (
      <W>
        <BenefitNotice
          variant="suggestion"
          title="카카오페이로 바꾸면 5,000원 더 싸요"
          description="평소 쓰는 현대카드로 결제돼서 카드 실적도 그대로 쌓여요"
          action={
            <Button variant="accent" size="small">
              바꾸기
            </Button>
          }
        />
      </W>
    ),
    heroStage: { tone: 'white' },
    props: [
      variant('variant', ['suggestion', 'applied'], 'suggestion', '제안할 때는 % 아이콘과 행동 버튼, 적용한 뒤에는 체크 아이콘이에요.', [
        ex('variant=suggestion', <W><BenefitNotice variant="suggestion" title="카카오페이로 바꾸면 5,000원 더 싸요" description="카드 실적도 그대로 쌓여요" action={<Button variant="accent" size="small">바꾸기</Button>} /></W>, { tone: 'white' }),
        ex('variant=applied', <W><BenefitNotice variant="applied" title="가장 저렴한 조합을 적용했어요" description="쿠폰, 적립금, 카카오페이로 12,000원 절약" /></W>, { tone: 'white' }),
      ], 2),
      text('title', '카카오페이로 바꾸면 5,000원 더 저렴해요', '무엇을 하면 얼마나 좋아지는지'),
      text('description', '평소 쓰는 현대카드로 결제돼서 카드 실적도 그대로 쌓여요', '걱정을 덜어주는 한 줄'),
    ],
    usage: ['바꾸면 더 저렴해질 때 suggestion, 적용 후에는 applied를 써요.'],
    tokens: ['benefit-notice-highlight-surface', 'benefit-notice-highlight-icon', 'benefit-notice-neutral-surface'],
    sample: `<BenefitNotice\n  variant="suggestion"\n  title="카카오페이로 바꾸면 5,000원 더 싸요"\n  action={<Button variant="accent" size="small">바꾸기</Button>}\n/>`,
    related: ['inline-notice', 'payment-option'],
  },
  {
    id: 'threshold-progress',
    name: 'ThresholdProgress',
    category: 'Commerce',
    lead: '할인 조건까지 남은 금액을 보여주는 진행 표시예요.',
    figma: '758:1463',
    codeNote: '쇼핑몰에서는 장바구니(Cart.tsx) 안에 바로 그렸어요. 공용 컴포넌트는 아직 없어요.',
    hero: <ThresholdDemo />,
    heroStage: { tone: 'white' },
    props: [text('title', '3,200원 더 담으면 토스페이 8,000원 할인', '남은 금액과 받을 혜택'), text('current', '116,800원 / 120,000원', '지금 금액 / 조건 금액'), text('remain', '3,200원 남음', '남은 금액')],
    usage: ['남은 금액과 받을 혜택을 한 문장으로 함께 보여줘요.'],
    tokens: ['threshold-progress-track-surface', 'threshold-progress-fill-surface'],
    semantic: ['text', 'text-sub', 'text-accent'],
    related: ['benefit-notice', 'summary-row'],
  },
  {
    id: 'summary-row',
    name: 'SummaryRow',
    category: 'Commerce',
    lead: '결제 금액 요약의 한 줄이에요.',
    figma: '758:1531',
    code: 'src/components/ui.tsx › SummaryRow',
    codeNote: '코드에서는 discount를 따로 두지 않고 값 색(valueClass)으로 표시해요.',
    hero: (
      <W>
        <div className="d-col">
          <SummaryRow label="상품 금액" value="108,000원" />
          <SummaryRow label="쿠폰 할인" value="−5,000원" />
          <SummaryRow label="배송비" value="무료" />
          <SummaryRow variant="total" label="최종 결제 금액" value="103,000원" />
        </div>
      </W>
    ),
    heroStage: { tone: 'white' },
    props: [
      variant('variant', ['default', 'discount', 'total'], 'default', '할인 줄과 최종 금액 줄을 구분해요.', [
        ex('variant=default', <W><SummaryRow label="상품 금액" value="108,000원" /></W>, { tone: 'white' }),
        ex('variant=discount', <W><SummaryRow label="쿠폰 할인" value="−5,000원" valueClass="c-accent" /></W>, { tone: 'white' }),
        ex('variant=total', <W><SummaryRow variant="total" label="최종 결제 금액" value="103,000원" /></W>, { tone: 'white' }),
      ], 1),
      text('label', '상품 금액', '항목 이름'),
      text('value', '108,000원', '금액'),
    ],
    usage: ['할인 줄은 variant=discount, 최종 금액은 total을 써요.'],
    semantic: ['text', 'text-sub', 'text-accent'],
    sample: `<SummaryRow label="상품 금액" value={won(subtotal)} />\n<SummaryRow variant="total" label="최종 결제 금액" value={won(total)} />`,
    related: ['price', 'threshold-progress'],
  },
  {
    id: 'card-item',
    name: 'CardItem',
    category: 'Commerce',
    lead: '결제할 카드를 고르는 카드 한 장이에요. 가로로 넘겨 등록한 카드 중 하나를 골라요.',
    figma: '876:1091',
    code: 'src/components/commerce.tsx › CardItem',
    hero: <CardItemDemo />,
    heroStage: { tone: 'white' },
    props: [
      bool('selected', false, '고른 카드예요.', [ex('selected=false', <CardItem card={OWNED_CARDS[1]} selected={false} onSelect={() => {}} />, { tone: 'white' }), ex('selected=true', <CardItem card={OWNED_CARDS[1]} selected onSelect={() => {}} />, { tone: 'white' })], 2),
      text('name', '현대카드 M', '카드 이름'),
      text('meta', '신용 · 1234', '종류와 끝 네 자리'),
    ],
    usage: ['카드 결제수단을 골랐을 때만 그 아래에 펼쳐 보여줘요.', '다음 카드가 살짝 보이도록 너비를 잡아 넘길 수 있다는 걸 알려줘요.', '할부는 카드 목록 바로 아래 Select로 골라요.'],
    semantic: ['surface', 'border', 'border-selected', 'text', 'text-sub', 'radius-card'],
    sample: `{OWNED_CARDS.map((card) => (\n  <CardItem key={card.id} card={card} selected={cardId === card.id} onSelect={() => setCard(card.id)} />\n))}`,
    related: ['payment-option', 'select'],
  },

  /* ───────── Navigation ───────── */
  {
    id: 'status-bar',
    name: 'StatusBar',
    category: 'Navigation',
    lead: '기기 상태 표시줄이에요.',
    figma: '758:1595',
    codeNote: 'Figma 시안에만 있어요. 웹에서는 기기가 직접 그리기 때문에 만들지 않았어요.',
    hero: <StatusBar />,
    heroStage: { phone: true },
    props: [],
    usage: ['화면 맨 위에만 놓아요.', '좌우 여백은 화면 좌우 여백(space-gutter)과 맞춰요.'],
    semantic: ['bg', 'text', 'space-gutter'],
    related: ['top-nav'],
  },
  {
    id: 'top-nav',
    name: 'TopNav',
    category: 'Navigation',
    lead: '화면 상단 내비게이션이에요.',
    figma: '758:1623',
    code: 'src/components/layout.tsx › TopNav',
    hero: <TopNav title="주문서" onBack={() => {}} />,
    heroStage: { phone: true },
    props: [
      variant('variant', ['back', 'home'], 'back', '홈은 로고와 검색, 하위 화면은 뒤로 가기와 제목이에요. 두 형태의 높이는 같아요.', [
        ex('variant=back', <TopNav title="주문서" onBack={() => {}} />, { phone: true }),
        ex('variant=home', <TopNav variant="home" />, { phone: true }),
      ], 2),
      bool('cartBadge', true, '장바구니에 담긴 개수를 배지로 보여줘요. 0개면 꺼요.'),
      text('title', '주문서', '화면 이름'),
    ],
    usage: ['홈은 variant=home, 하위 화면은 back을 써요.', '장바구니 화면처럼 장바구니로 갈 필요가 없는 곳에서는 장바구니 아이콘을 숨겨요.'],
    tokens: ['top-nav-surface'],
    sample: `<TopNav variant="home" />\n<TopNav title="주문서" showCart={false} />`,
    related: ['badge', 'tab-bar', 'status-bar'],
  },
  {
    id: 'tab-bar',
    name: 'TabBar',
    category: 'Navigation',
    lead: '앱 하단 주요 메뉴예요.',
    figma: '758:1698',
    code: 'src/components/layout.tsx › TabBar',
    hero: <TabBar />,
    heroStage: { phone: true, phoneHeight: 65, inert: true },
    props: [{ name: 'active', type: '"home" | "category" | "search" | "wish" | "my"', def: '"home"', desc: '지금 화면에 해당하는 메뉴예요. 데모에는 홈만 있어서 코드는 홈으로 고정돼 있어요.' }],
    usage: ['현재 화면에 맞는 active 값을 지정해요.', '주문서, 결제처럼 흐름에 집중해야 하는 화면에서는 숨기고 BottomCTA를 써요.'],
    tokens: ['tab-bar-surface', 'tab-bar-text-active', 'tab-bar-text-inactive', 'tab-bar-border'],
    sample: `<TabBar />`,
    related: ['bottom-cta', 'top-nav'],
  },
  {
    id: 'tabs',
    name: 'Tabs',
    category: 'Navigation',
    lead: '한 화면 안에서 내용을 나누는 탭이에요.',
    figma: '758:1887',
    codeNote: '쇼핑몰에서는 상품 상세(ProductDetail.tsx) 안에 바로 그렸어요. 스크롤 위치에 따라 선택 표시가 따라가요.',
    hero: <TabsDemo />,
    heroStage: { phone: true },
    props: [],
    usage: ['탭은 4개 이하로 써요.', '화면을 내려도 보이도록 TopNav 바로 아래에 붙여요.'],
    tokens: ['tabs-text-active', 'tabs-text-inactive', 'tabs-indicator'],
    related: ['segmented-control', 'top-nav'],
  },
  {
    id: 'bottom-cta',
    name: 'BottomCTA',
    category: 'Navigation',
    lead: '화면 하단에 고정되는 행동 영역이에요.',
    figma: '758:1938',
    code: 'src/components/layout.tsx › BottomCTA',
    hero: (
      <BottomCTA>
        <WishDemo />
        <Button variant="secondary" grow>
          장바구니
        </Button>
        <Button grow>바로 구매</Button>
      </BottomCTA>
    ),
    heroStage: { phone: true, phoneHeight: 76 },
    props: [
      variant('variant', ['single', 'double', 'product'], 'single', '버튼 구성이에요. 코드에서는 안에 넣는 버튼으로 정해져요.', [
        ex('variant=single', <BottomCTA><Button block>108,000원 결제하기</Button></BottomCTA>, { phone: true, phoneHeight: 76 }),
        ex('variant=double', <BottomCTA><Button variant="secondary" grow>취소</Button><Button grow>확인</Button></BottomCTA>, { phone: true, phoneHeight: 76 }),
        ex('variant=product', <BottomCTA><WishButton on={false} onClick={() => {}} /><Button variant="secondary" grow>장바구니</Button><Button grow>바로 구매</Button></BottomCTA>, { phone: true, phoneHeight: 76 }),
      ], 1),
    ],
    usage: ['구매 화면은 variant=product, 확인 화면은 single을 써요.', '결제 버튼에는 금액을 함께 써요 (예: 108,000원 결제하기).'],
    tokens: ['bottom-cta-surface', 'bottom-cta-border'],
    sample: `<BottomCTA>\n  <Button block onClick={pay}>{won(total)} 결제하기</Button>\n</BottomCTA>`,
    related: ['button', 'tab-bar'],
  },

  /* ───────── Overlay ───────── */
  {
    id: 'sheet-header',
    name: 'SheetHeader',
    category: 'Overlay',
    lead: '바텀시트 제목 영역이에요. 핸들과 제목으로 이루어져요.',
    figma: '758:2008',
    code: 'src/components/layout.tsx › BottomSheet (헤더 부분)',
    hero: <SheetHeader title="상품 문의" />,
    heroStage: { phone: true },
    props: [text('title', '상품 문의', '시트 제목')],
    usage: ['닫기 버튼은 두지 않아요. 배경을 누르거나 아래로 끌어서 닫아요.', '제목은 시트에서 하는 일을 이름으로 써요 (옵션 선택, 배송지 선택).'],
    tokens: ['sheet-surface', 'sheet-radius', 'sheet-overlay-surface'],
    related: ['bottom-sheet'],
  },
  {
    id: 'bottom-sheet',
    name: 'BottomSheet',
    category: 'Overlay',
    lead: '화면 아래에서 올라오는 시트예요. 헤더는 고정이고, 내용(body)과 버튼(actions)은 슬롯에 직접 채워요.',
    figma: '867:1040',
    code: 'src/components/layout.tsx › BottomSheet',
    hero: <SheetMock actions="stacked" />,
    heroStage: { phone: true },
    props: [
      { name: 'body', type: 'slot', def: '—', desc: '화면별 내용을 바로 넣어요. 따로 컴포넌트를 만들 필요가 없어요.' },
      { name: 'actions', type: 'slot', def: '—', desc: 'SheetActions를 권장해요. single, inline, stacked 중에 골라요.', examples: [ex('type=single', <SheetMock actions="single" />, { phone: true }), ex('type=inline', <SheetMock actions="inline" />, { phone: true }), ex('type=stacked', <SheetMock actions="stacked" />, { phone: true })], cols: 1 },
      bool('showActions', true, '버튼이 필요 없으면 꺼요.'),
      { name: '직접 열어보기', type: '—', def: '—', desc: '올라올 때와 내려갈 때 모션이 있어요. 배경을 누르거나 Esc로 닫아요.', examples: [ex('open / close', <SheetDemo />, { phone: true, phoneHeight: 460 })], cols: 1 },
    ],
    usage: ['body 슬롯: 인스턴스 안에 화면별 내용을 바로 넣어요.', 'actions 슬롯: SheetActions의 single, inline, stacked 중에 골라 넣어요. 필요 없으면 showActions를 꺼요.', '닫기 버튼은 두지 않아요. 배경 탭이나 아래로 끌어서 닫아요.', '버튼이 두 개면 주요 행동을 위에, 보조 행동을 아래에 둬요 (stacked).'],
    tokens: ['sheet-surface', 'sheet-radius', 'sheet-overlay-surface'],
    sample: `<BottomSheet\n  open={open}\n  title="배송지 선택"\n  onClose={() => setOpen(false)}\n  actions={<Button block>이 배송지로 받기</Button>}\n>\n  {addresses.map((a) => <AddressCard key={a.id} address={a} showRadio />)}\n</BottomSheet>`,
    related: ['sheet-header', 'select', 'address-card'],
  },
]

export const getComponent = (id: string) => COMPONENTS.find((c) => c.id === id)
