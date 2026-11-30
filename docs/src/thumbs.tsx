/**
 * 문서 목록에 쓰는 썸네일이에요. 모두 같은 규칙으로 그려요.
 * - 320×200 캔버스, 옅은 회색 바탕
 * - 형태는 흰 면 + 회색 선, 글자는 둥근 막대로 표시
 * - 강조는 검정 하나, 포인트 색은 코발트 하나만
 */
import type { ReactNode } from 'react'

const K = '#222222'
const G4 = '#949494'
const G3 = '#bebebe'
const G2 = '#d8d8d8'
const G1 = '#ececec'
const W = '#ffffff'
const A = '#246aff'
const AS = '#dbe7ff'

/** 글자를 대신하는 둥근 막대 */
const L = ({ x, y, w, h = 8, c = G2 }: { x: number; y: number; w: number; h?: number; c?: string }) => <rect x={x} y={y} width={w} height={h} rx={h / 2} fill={c} />
/** 면 */
const B = ({ x, y, w, h, r = 12, c = W, s, sw = 1.5 }: { x: number; y: number; w: number; h: number; r?: number; c?: string; s?: string; sw?: number }) => (
  <rect x={x} y={y} width={w} height={h} rx={r} fill={c} stroke={s} strokeWidth={s ? sw : undefined} />
)
const C = ({ x, y, r, c = W, s, sw = 1.5 }: { x: number; y: number; r: number; c?: string; s?: string; sw?: number }) => <circle cx={x} cy={y} r={r} fill={c} stroke={s} strokeWidth={s ? sw : undefined} />
/** 선으로 된 표시 (체크, 화살표 등) */
const S = ({ d, c = K, w = 2, t }: { d: string; c?: string; w?: number; t?: string }) => <path d={d} transform={t} stroke={c} strokeWidth={w} fill="none" strokeLinecap="round" strokeLinejoin="round" />

const CHECK = 'M5 12.5L10 17.5L19 7'
const HEART = 'M12 5.1C10 2.8 6.7 2.2 4.2 4.3C1.6 6.5 1.3 10 3.3 12.6C4.9 14.7 9.8 19.1 11.5 20.5C11.8 20.8 12.2 20.8 12.5 20.5C14.1 19.1 19.1 14.7 20.7 12.6C22.7 10 22.4 6.4 19.8 4.3C17.3 2.2 14 2.8 12 5.1Z'
const SEARCH = 'M21 21L16.65 16.65M19 11C19 15.4 15.4 19 11 19C6.6 19 3 15.4 3 11C3 6.6 6.6 3 11 3C15.4 3 19 6.6 19 11Z'
const CART = 'M6.5 17H17.3C18.3 17 18.8 17 19.1 16.8C19.5 16.7 19.8 16.4 20 16.1C20.2 15.8 20.3 15.3 20.5 14.4L21.8 6.9C21.9 6.6 21.9 6.5 21.9 6.3C21.8 6.2 21.8 6.1 21.7 6.1C21.5 6 21.4 6 21 6H5M2 2H3.3C3.6 2 3.7 2 3.8 2C3.9 2.1 3.9 2.1 4 2.2C4 2.3 4.1 2.4 4.1 2.7L6.9 20.3C6.9 20.6 7 20.7 7 20.8C7.1 20.9 7.1 20.9 7.2 21C7.3 21 7.4 21 7.7 21H19'
const CHEV_R = 'M9 18L15 12L9 6'
const CHEV_D = 'M6 9L12 15L18 9'
const ARROW_L = 'M19 12H5M12 5L5 12L12 19'

const THUMBS: Record<string, ReactNode> = {
  /* ── Foundations ── */
  'design-token': (
    <>
      <B x={34} y={62} w={76} h={76} r={16} />
      <C x={72} y={100} r={18} c={K} />
      <S d="M118 100H132M128 96L132 100L128 104" c={G3} />
      <B x={140} y={62} w={76} h={76} r={16} />
      <C x={164} y={92} r={8} c={K} />
      <L x={156} y={110} w={44} c={G3} />
      <L x={156} y={124} w={28} h={6} />
      <S d="M224 100H238M234 96L238 100L234 104" c={G3} />
      <B x={246} y={62} w={76 - 36} h={76} r={16} c="none" />
      <B x={246} y={84} w={44} h={32} r={10} c={K} />
      <L x={256} y={96} w={24} c={W} />
    </>
  ),
  color: (
    <>
      {[W, G1, G2, G3, G4, K].map((c, i) => (
        <B key={c} x={34 + i * 43} y={56} w={37} h={37} r={10} c={c} s={i === 0 ? G2 : undefined} sw={1} />
      ))}
      {['#eff6ff', '#c9dcff', '#8fb5ff', '#5791ff', '#246aff', '#0f4ee7'].map((c, i) => (
        <B key={c} x={34 + i * 43} y={107} w={37} h={37} r={10} c={c} />
      ))}
    </>
  ),
  typography: (
    <>
      <text x={48} y={132} fontSize={88} fontWeight={600} letterSpacing={-3} fill={K} fontFamily="'Pretendard Variable', Pretendard, sans-serif">
        Aa
      </text>
      <L x={196} y={76} w={82} h={12} c={K} />
      <L x={196} y={100} w={64} c={G3} />
      <L x={196} y={118} w={76} c={G2} />
      <L x={196} y={136} w={48} c={G2} />
    </>
  ),
  spacing: (
    <>
      <B x={44} y={68} w={56} h={64} />
      <B x={100} y={68} w={32} h={64} r={0} c={AS} />
      <S d="M106 100H126M106 94V106M126 94V106" c={A} w={1.5} />
      <B x={132} y={68} w={56} h={64} />
      <B x={188} y={68} w={32} h={64} r={0} c={AS} />
      <S d="M194 100H214M194 94V106M214 94V106" c={A} w={1.5} />
      <B x={220} y={68} w={56} h={64} />
    </>
  ),
  size: (
    <>
      <B x={50} y={118} w={24} h={24} r={6} s={G3} />
      <B x={88} y={106} w={36} h={36} r={9} s={G3} />
      <B x={138} y={90} w={52} h={52} r={12} s={G3} />
      <B x={204} y={70} w={72} h={72} r={16} c={K} />
    </>
  ),
  radius: (
    <>
      <B x={38} y={74} w={52} h={52} r={0} s={G3} />
      <B x={102} y={74} w={52} h={52} r={8} s={G3} />
      <B x={166} y={74} w={52} h={52} r={18} s={G3} />
      <B x={230} y={74} w={52} h={52} r={26} c={K} />
    </>
  ),
  elevation: (
    <>
      <B x={62} y={92} w={124} h={72} r={14} c={G1} />
      <g filter="url(#th-sh1)">
        <B x={98} y={66} w={124} h={72} r={14} />
      </g>
      <g filter="url(#th-sh2)">
        <B x={134} y={38} w={124} h={72} r={14} />
      </g>
      <L x={150} y={58} w={56} c={K} />
      <L x={150} y={76} w={84} h={6} />
    </>
  ),
  iconography: (
    <>
      {[HEART, SEARCH, CART].map((d, i) => (
        <g key={i}>
          <B x={52 + i * 76} y={68} w={64} h={64} r={16} />
          <S d={d} w={1.4} t={`translate(${52 + i * 76 + 20} 88)`} />
        </g>
      ))}
    </>
  ),
  motion: (
    <>
      <S d="M56 144C128 144 132 56 264 56" c={G3} w={2} />
      <C x={56} y={144} r={7} c={AS} />
      <C x={118} y={128} r={8} c="#a9c6ff" />
      <C x={182} y={78} r={9} c="#6e9fff" />
      <C x={264} y={56} r={12} c={A} />
    </>
  ),

  /* ── Actions ── */
  button: (
    <>
      <B x={84} y={76} w={152} h={48} c={K} />
      <L x={126} y={96} w={68} c={W} />
    </>
  ),
  'text-link': (
    <>
      <L x={104} y={96} w={84} c={K} />
      <S d={CHEV_R} w={1.8} t="translate(190 88)" />
    </>
  ),
  chip: (
    <>
      <B x={48} y={82} w={68} h={36} r={18} c={K} />
      <L x={66} y={96} w={32} c={W} />
      <B x={126} y={82} w={68} h={36} r={18} s={G2} />
      <L x={144} y={96} w={32} c={G4} />
      <B x={204} y={82} w={68} h={36} r={18} s={G2} />
      <L x={222} y={96} w={32} c={G4} />
    </>
  ),
  'expand-toggle': (
    <>
      <B x={48} y={77} w={224} h={46} c={G1} />
      <L x={108} y={96} w={84} c={K} />
      <S d={CHEV_D} w={1.8} t="translate(196 88)" />
    </>
  ),

  /* ── Selection & Input ── */
  checkbox: (
    <>
      <B x={100} y={76} w={48} h={48} r={11} c={K} />
      <S d={CHECK} c={W} w={2.4} t="translate(109 85) scale(1.25)" />
      <B x={172} y={76} w={48} h={48} r={11} s={G3} sw={2} />
    </>
  ),
  'checkbox-field': (
    <>
      <B x={40} y={66} w={240} h={68} c={G1} />
      <B x={56} y={82} w={24} h={24} r={6} c={K} />
      <S d={CHECK} c={W} w={2.6} t="translate(60 86) scale(0.66)" />
      <L x={92} y={84} w={120} c={K} />
      <L x={92} y={102} w={84} h={7} c={G3} />
    </>
  ),
  radio: (
    <>
      <C x={124} y={100} r={24} c={W} s={K} sw={14} />
      <C x={196} y={100} r={30} c={W} s={G3} sw={2} />
    </>
  ),
  'segmented-control': (
    <>
      <B x={48} y={76} w={224} h={48} c={G1} />
      <g filter="url(#th-sh1)">
        <B x={52} y={80} w={108} h={40} r={9} />
      </g>
      <L x={80} y={96} w={52} c={K} />
      <L x={190} y={96} w={52} c={G3} />
    </>
  ),
  select: (
    <>
      <B x={44} y={76} w={232} h={48} s={G3} />
      <L x={60} y={96} w={108} c={K} />
      <S d={CHEV_D} c={G4} w={1.8} t="translate(240 88)" />
    </>
  ),
  textarea: (
    <>
      <B x={44} y={44} w={232} h={112} s={G3} />
      <L x={60} y={62} w={150} c={K} />
      <L x={60} y={80} w={110} c={K} />
      <L x={232} y={136} w={28} h={6} c={G3} />
    </>
  ),
  'size-option': (
    <>
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <B x={44 + i * 60} y={78} w={52} h={44} r={8} c={i === 1 ? K : W} s={i === 1 ? undefined : G2} />
          <L x={44 + i * 60 + 18} y={96} w={16} c={i === 1 ? W : i === 3 ? G2 : G4} />
        </g>
      ))}
    </>
  ),
  swatch: (
    <>
      <C x={76} y={100} r={24} c="none" s={K} sw={2} />
      {[K, '#4a4d52', '#a3b59b', '#ddd0b8'].map((c, i) => (
        <C key={c} x={76 + i * 56} y={100} r={i === 0 ? 17 : 20} c={c} />
      ))}
    </>
  ),
  'scale-option': (
    <>
      <B x={40} y={70} w={240} h={60} c={G1} />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <B x={54 + i * 72} y={84} w={68} h={32} r={8} c={i === 1 ? K : W} />
          <L x={54 + i * 72 + 20} y={96} w={28} c={i === 1 ? W : G3} />
        </g>
      ))}
    </>
  ),
  'quantity-stepper': (
    <>
      <B x={88} y={76} w={144} h={48} s={G3} />
      <S d="M106 100H120" c={G3} />
      <L x={150} y={94} w={20} h={12} c={K} />
      <S d="M200 100H214M207 93V107" />
    </>
  ),
  'text-field': (
    <>
      <L x={44} y={58} w={44} h={7} c={G3} />
      <B x={44} y={76} w={232} h={48} s={K} />
      <L x={60} y={96} w={64} c={K} />
      <B x={130} y={89} w={2} h={22} r={1} c={A} />
    </>
  ),
  'radio-list-item': (
    <>
      <B x={36} y={52} w={248} h={96} s={G2} />
      <C x={62} y={78} r={7} c={W} s={K} sw={6} />
      <L x={82} y={74} w={84} c={K} />
      <L x={226} y={74} w={40} c={K} />
      <S d="M52 100H268" c={G1} w={1.5} />
      <C x={62} y={122} r={9} c={W} s={G3} sw={2} />
      <L x={82} y={118} w={64} c={G3} />
      <L x={226} y={118} w={40} c={G3} />
    </>
  ),

  /* ── Display ── */
  tag: (
    <>
      <B x={56} y={86} w={60} h={28} r={6} c={K} />
      <L x={70} y={96} w={32} c={W} />
      <B x={128} y={86} w={64} h={28} r={6} c={G1} />
      <L x={142} y={96} w={36} c={G4} />
      <B x={204} y={86} w={60} h={28} r={6} c={AS} />
      <L x={218} y={96} w={32} c={A} />
    </>
  ),
  price: (
    <>
      <L x={64} y={70} w={76} h={7} c={G3} />
      <S d="M60 73.5H144" c={G4} w={1.5} />
      <L x={64} y={92} w={44} h={18} c={A} />
      <L x={118} y={92} w={138} h={18} c={K} />
    </>
  ),
  'payment-logo': (
    <>
      <C x={82} y={100} r={22} c={K} />
      <S d="M72 104V98C72 97 73 96 74 96H90C91 96 92 97 92 98V104" c={W} w={2} />
      <C x={134} y={100} r={22} c="#ffde00" />
      <C x={134} y={99} r={9} c={K} />
      <C x={186} y={100} r={22} c="#03c75a" />
      <S d="M180 107V93L192 107V93" c={W} w={3} />
      <C x={238} y={100} r={22} c={W} s={G2} />
      <B x={228} y={93} w={20} h={14} r={3} c="none" s={K} sw={1.6} />
    </>
  ),
  'page-indicator': (
    <>
      <B x={60} y={40} w={200} h={120} c={G2} />
      <S d="M60 132L112 92L150 122L196 84L260 136" c={G1} w={3} />
      <B x={184} y={122} w={62} h={26} r={13} c="rgba(255,255,255,0.86)" />
      <L x={198} y={131} w={34} c={K} />
    </>
  ),
  'inline-notice': (
    <>
      <B x={40} y={79} w={240} h={42} r={8} c={G1} />
      <S d={CHECK} w={2.4} t="translate(52 91) scale(0.75)" />
      <L x={78} y={96} w={170} c={G4} />
    </>
  ),
  'section-header': (
    <>
      <L x={40} y={80} w={116} h={13} c={K} />
      <L x={40} y={104} w={84} h={7} c={G3} />
      <L x={222} y={88} w={58} h={7} c={G3} />
    </>
  ),
  'section-gap': (
    <>
      <B x={60} y={30} w={200} h={58} r={0} />
      <L x={76} y={50} w={70} c={K} />
      <L x={76} y={66} w={110} h={6} />
      <B x={60} y={88} w={200} h={14} r={0} c={G1} />
      <S d="M270 88V102M266 88H274M266 102H274" c={A} w={1.5} />
      <B x={60} y={102} w={200} h={68} r={0} />
      <L x={76} y={122} w={70} c={K} />
      <L x={76} y={138} w={130} h={6} />
    </>
  ),
  badge: (
    <>
      <S d={CART} w={1.1} t="translate(112 58) scale(3.2)" />
      <C x={186} y={66} r={19} c={A} s="#f5f5f5" sw={4} />
      <L x={179} y={60} w={14} h={12} c={W} />
    </>
  ),

  /* ── Commerce ── */
  'product-card': (
    <>
      <B x={110} y={22} w={100} h={116} r={10} c={G2} />
      <C x={194} y={38} r={10} c="rgba(255,255,255,0.86)" />
      <S d={HEART} w={1.6} t="translate(188 32) scale(0.5)" />
      <L x={110} y={148} w={84} h={7} c={G3} />
      <L x={110} y={163} w={26} h={10} c={A} />
      <L x={142} y={163} w={52} h={10} c={K} />
    </>
  ),
  'product-row': (
    <>
      <L x={42} y={92} w={9} h={16} c={K} />
      <B x={66} y={70} w={48} h={60} r={8} c={G2} />
      <L x={128} y={86} w={112} c={G3} />
      <L x={128} y={104} w={70} h={10} c={K} />
      <path d="M266 95L272 105H260Z" fill={G4} />
    </>
  ),
  'category-item': (
    <>
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <C x={96 + i * 64} y={88} r={24} c={G2} />
          <L x={81 + i * 64} y={124} w={30} h={7} c={i === 0 ? K : G3} />
        </g>
      ))}
    </>
  ),
  'promo-card': (
    <>
      <B x={34} y={64} w={252} h={72} c={G1} />
      <C x={66} y={100} r={18} c="#ffde00" />
      <C x={66} y={99} r={7} c={K} />
      <L x={98} y={80} w={40} h={6} c={G3} />
      <L x={98} y={94} w={124} h={9} c={K} />
      <L x={98} y={112} w={96} h={6} c={G3} />
      <S d={CHEV_R} c={G4} w={1.8} t="translate(254 88)" />
    </>
  ),
  'payment-option': (
    <>
      <B x={30} y={64} w={260} h={72} s={K} />
      <C x={54} y={100} r={7} c={W} s={K} sw={6} />
      <C x={86} y={100} r={12} c="#ffde00" />
      <L x={108} y={88} w={64} h={9} c={K} />
      <L x={108} y={106} w={92} h={6} c={G3} />
      <L x={226} y={94} w={50} h={11} c={A} />
    </>
  ),
  'address-card': (
    <>
      <B x={34} y={50} w={252} h={100} s={K} />
      <C x={58} y={74} r={7} c={W} s={K} sw={6} />
      <L x={80} y={70} w={44} h={9} c={K} />
      <B x={132} y={66} w={54} h={18} r={4} c={G1} />
      <L x={80} y={96} w={170} c={G4} />
      <L x={80} y={116} w={96} h={6} c={G3} />
    </>
  ),
  'benefit-notice': (
    <>
      <B x={30} y={68} w={260} h={64} c={G1} />
      <C x={60} y={100} r={15} c={K} />
      <S d="M54 106L66 94" c={W} w={2} />
      <L x={86} y={88} w={104} h={9} c={K} />
      <L x={86} y={106} w={82} h={6} c={G3} />
      <B x={226} y={86} w={50} h={28} r={8} c={A} />
      <L x={238} y={96} w={26} c={W} />
    </>
  ),
  'threshold-progress': (
    <>
      <B x={30} y={52} w={260} h={96} c={G1} />
      <L x={48} y={72} w={160} h={10} c={K} />
      <L x={48} y={98} w={224} c={G2} />
      <L x={48} y={98} w={176} c={K} />
      <L x={48} y={120} w={76} h={6} c={G4} />
      <L x={226} y={120} w={46} h={6} c={G3} />
    </>
  ),
  'summary-row': (
    <>
      <L x={48} y={62} w={56} c={G3} />
      <L x={212} y={62} w={60} c={K} />
      <L x={48} y={86} w={72} c={G3} />
      <L x={222} y={86} w={50} c={A} />
      <S d="M48 110H272" c={G2} w={1.5} />
      <L x={48} y={126} w={84} h={11} c={K} />
      <L x={184} y={124} w={88} h={15} c={K} />
    </>
  ),
  'card-item': (
    <>
      <B x={70} y={64} w={180} h={72} s={K} />
      <B x={88} y={80} w={26} h={40} r={4} c={K} />
      <B x={92} y={86} w={8} h={6} r={1.5} c="#f2b233" />
      <L x={128} y={88} w={72} h={9} c={K} />
      <L x={128} y={106} w={52} h={6} c={G3} />
    </>
  ),

  /* ── Navigation ── */
  'status-bar': (
    <>
      <B x={24} y={80} w={272} h={40} r={10} />
      <L x={42} y={94} w={34} h={12} c={K} />
      <path d="M214 106V102M220 106V99M226 106V96M232 106V93" stroke={K} strokeWidth={3} strokeLinecap="round" />
      <B x={246} y={93} w={28} h={14} r={4} c="none" s={G4} />
      <B x={249} y={96} w={18} h={8} r={2} c={K} />
      <B x={276} y={97} w={2.5} h={6} r={1} c={G4} />
    </>
  ),
  'top-nav': (
    <>
      <B x={24} y={74} w={272} h={52} r={10} />
      <S d={ARROW_L} w={1.4} t="translate(38 88)" />
      <L x={128} y={94} w={64} h={12} c={K} />
      <S d={CART} w={1.2} t="translate(254 88)" />
      <C x={276} y={88} r={7} c={A} s={W} sw={2} />
    </>
  ),
  'tab-bar': (
    <>
      <B x={24} y={70} w={272} h={60} r={10} />
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i}>
          <B x={47 + i * 51} y={84} w={20} h={20} r={6} c={i === 0 ? K : 'none'} s={i === 0 ? undefined : G3} sw={2} />
          <L x={45 + i * 51} y={112} w={24} h={6} c={i === 0 ? K : G3} />
        </g>
      ))}
    </>
  ),
  tabs: (
    <>
      <B x={24} y={74} w={272} h={52} r={10} />
      {[0, 1, 2, 3].map((i) => (
        <L key={i} x={44 + i * 66} y={95} w={34} h={9} c={i === 0 ? K : G3} />
      ))}
      <B x={30} y={123} w={62} h={3} r={0} c={K} />
    </>
  ),
  'bottom-cta': (
    <>
      <B x={24} y={66} w={272} h={68} r={10} />
      <B x={36} y={78} w={44} h={44} r={10} s={G2} />
      <S d={HEART} w={1.4} t="translate(46 88)" />
      <B x={88} y={78} w={96} h={44} r={10} s={G2} />
      <L x={112} y={96} w={48} c={K} />
      <B x={192} y={78} w={92} h={44} r={10} c={K} />
      <L x={214} y={96} w={48} c={W} />
    </>
  ),

  /* ── Overlay ── */
  'sheet-header': (
    <>
      <path d="M40 160V94A22 22 0 0 1 62 72H258A22 22 0 0 1 280 94V160Z" fill={W} />
      <L x={140} y={84} w={40} h={5} c={G2} />
      <L x={60} y={112} w={96} h={13} c={K} />
      <L x={60} y={140} w={200} h={6} c={G1} />
    </>
  ),
  'bottom-sheet': (
    <>
      <B x={70} y={18} w={180} h={164} r={16} c={G3} />
      <path d="M70 182V96A16 16 0 0 1 86 80H234A16 16 0 0 1 250 96V166A16 16 0 0 1 234 182H86A16 16 0 0 1 70 182Z" fill={W} />
      <L x={144} y={88} w={32} h={4} c={G2} />
      <L x={86} y={104} w={70} h={10} c={K} />
      <L x={86} y={124} w={148} h={6} c={G2} />
      <B x={86} y={142} w={148} h={28} r={8} c={K} />
      <L x={136} y={152} w={48} c={W} />
    </>
  ),
}

export const hasThumb = (id: string) => id in THUMBS

export function Thumb({ id }: { id: string }) {
  return (
    <span className="d-thumb" aria-hidden="true">
      <svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice">
        <defs>
          <filter id="th-sh1" x="-20%" y="-20%" width="140%" height="160%">
            <feDropShadow dx="0" dy="3" stdDeviation="5" floodColor="#0d0f12" floodOpacity="0.1" />
          </filter>
          <filter id="th-sh2" x="-20%" y="-20%" width="140%" height="170%">
            <feDropShadow dx="0" dy="10" stdDeviation="12" floodColor="#0d0f12" floodOpacity="0.16" />
          </filter>
        </defs>
        {THUMBS[id] ?? <B x={110} y={70} w={100} h={60} c={G1} />}
      </svg>
    </span>
  )
}
