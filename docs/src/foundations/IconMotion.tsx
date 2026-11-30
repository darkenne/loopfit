/** Iconography, Motion 문서 */
import { useState, type CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import { Icon, type IconName } from '../../../src/components/Icon'
import { Button } from '../../../src/components/ui'
import { AnimatedWon, Reveal } from '../../../src/components/motion'
import { Bullets, Callout, Code, Section, Sub, Table, Value } from '../kit'
import { byPrefix, resolve } from '../tokens'

const ICONS: [IconName, string, boolean][] = [
  ['home', '홈', true], ['menu', '카테고리', true], ['search', '검색', true], ['heart', '찜', true], ['user', '마이', true], ['cart', '장바구니', true],
  ['arrow-left', '뒤로', true], ['chevron-right', '이동', true], ['chevron-down', '펼치기', true], ['chevron-up', '접기', false], ['check', '선택, 완료', true], ['close', '닫기', false],
  ['caret-up', '순위 상승', true], ['caret-down', '순위 하락', true],
]

export function Iconography() {
  return (
    <>
      <Section id="icons" title="Icons" desc="이 파일에서 만든 아이콘이에요. 모든 시안과 화면이 여기 원본을 써요. 24px 격자에 그리고, 화면에서는 어떤 크기든 선 굵기 1.5px로 보여요.">
        <div className="d-block" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(132px, 1fr))', gap: 12 }}>
          {ICONS.map(([name, use, inFigma]) => (
            <div key={name} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10, padding: '24px 8px 14px', borderRadius: 12, background: 'var(--surface-sub)', color: 'var(--icon)' }}>
              <Icon name={name} size={28} />
              <span className="d-mono" style={{ fontSize: 11, color: 'var(--text)' }}>icon/{name}</span>
              <span style={{ fontSize: 12, color: 'var(--text-minimal)', marginTop: -6 }}>{use}{!inFigma && ' · 코드만'}</span>
            </div>
          ))}
        </div>
        <Callout>
          <span>
            <b>chevron-up, close는 코드에만 있어요.</b> Figma에서는 chevron-down을 뒤집어 쓰고, 닫기 버튼은 시안에서 쓰지 않아요. 결제수단 로고는 아이콘이 아니라 <Link to="/components/payment-logo" style={{ textDecoration: 'underline' }}>PaymentLogo</Link> 컴포넌트예요.
          </span>
        </Callout>
      </Section>

      <Section id="size" title="Size" desc="세 가지 크기로 써요. 크기가 달라도 선 굵기는 1.5px로 같아요. 작게 그릴 때 선이 같이 가늘어지지 않도록 코드에서 굵기를 되돌려요.">
        <div className="d-stage d-block" style={{ gap: 40 }}>
          {[16, 18, 24].map((s) => (
            <span key={s} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10, color: 'var(--icon)' }}>
              <Icon name="heart" size={s} />
              <span className="d-mono" style={{ fontSize: 11, color: 'var(--text-minimal)' }}>{s}px</span>
            </span>
          ))}
        </div>
        <Table head={['크기', '토큰', '쓰임']} rows={[['16px', 'size-200', '글자 옆 화살표, 상품 카드의 찜'], ['18px', 'size-225', '카드 오른쪽 chevron'], ['24px', 'size-300', '내비게이션, 탭바, 단독 아이콘']].map(([a, b, c]) => [<span key="a" className="num">{a}</span>, <code key="b">{b}</code>, c])} />
      </Section>

      <Section id="color" title="Color" desc="색은 icon 계열 토큰으로만 칠해요. 코드의 아이콘은 currentColor라서 부모의 color를 따라가요.">
        <Table
          head={['', '토큰', '값', '쓰임']}
          rows={[
            ['icon', '기본 아이콘'], ['icon-sub', '보조 (chevron, 순위 변동)'], ['icon-minimal', '장식용'], ['icon-accent', '강조'], ['icon-critical', '찜한 하트, 오류'], ['icon-success', '완료'], ['icon-warning', '주의'],
          ].map(([n, use]) => [<span key="i" style={{ display: 'inline-flex', color: `var(--${n})` }}><Icon name="heart" size={20} /></span>, <code key="n">{n}</code>, <Value key="v" name={n} />, use])}
        />
      </Section>

      <Section id="guidelines" title="Guidelines">
        <Bullets
          items={[
            <>아이콘 이름은 <code>icon/{'{이름}'}</code> 형태예요.</>,
            <>컴포넌트 안에서 바꿔 끼울 수 있는 아이콘은 <code>_</code>로 시작하는 instance swap 속성으로 열어둬요 (예: ProductRow의 <code>_trendIcon</code>).</>,
            '아이콘만 있는 버튼에는 읽어 줄 이름(aria-label)을 꼭 붙여요.',
            '방향이 바뀌는 아이콘(펼치기, 접기)은 따로 그리지 않고 하나를 돌려서 써요.',
            '아이콘마다 굵기를 따로 정하지 않아요. 체크 표시도 다른 아이콘과 같은 굵기예요.',
          ]}
        />
        <Code>{`<Icon name="cart" />
<Icon name="chevron-right" size={16} />
<button aria-label="찜하기"><Icon name="heart" /></button>`}</Code>
      </Section>
    </>
  )
}

/* ── Motion ── */
function Runner({ duration, ease }: { duration: string; ease: string }) {
  const [on, setOn] = useState(false)
  return (
    <button type="button" onClick={() => setOn(!on)} aria-label="재생" style={{ display: 'block', width: 180, height: 28, borderRadius: 14, background: 'var(--surface-container)', padding: 4 }}>
      <span style={{ display: 'block', width: 20, height: 20, borderRadius: 10, background: 'var(--cobalt-500)', transform: on ? 'translateX(152px)' : 'none', transition: `transform ${duration} ${ease}` }} />
    </button>
  )
}

function Curve({ value }: { value: string }) {
  const m = value.match(/cubic-bezier\(([^)]+)\)/)
  if (!m) return null
  const [x1, y1, x2, y2] = m[1].split(',').map(Number)
  const p = (x: number, y: number) => `${8 + x * 64} ${72 - y * 64}`
  return (
    <svg width="80" height="80" viewBox="0 0 80 80" aria-hidden="true" style={{ overflow: 'visible' }}>
      <rect x="8" y="8" width="64" height="64" rx="4" fill="none" stroke="var(--border)" />
      <path d={`M${p(0, 0)} C${p(x1, y1)} ${p(x2, y2)} ${p(1, 1)}`} fill="none" stroke="var(--gray-900)" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

const DURATION_USE: Record<string, string> = { fast: '누름 반응', base: '색, 테두리, 선택 전환', slow: '등장, 펼침', slide: '히어로 슬라이드' }
const EASE_USE: Record<string, string> = { out: '대부분의 등장과 이동. 빠르게 시작해서 부드럽게 멈춰요', 'in-out': '닫힘, 체크 그리기', spring: '통 튀는 강조 (뱃지, 하트, 완료 아이콘)', slide: '큰 면이 넘어가는 전환' }

export function Motion() {
  const [replay, setReplay] = useState(0)
  const [amount, setAmount] = useState(108000)
  return (
    <>
      <Callout tone="warn">
        <span>
          <b>코드에만 있는 토큰이에요.</b> 쇼핑몰에 모션을 넣으면서 tokens.css에 추가했고, Figma Variables에는 아직 없어요.
        </span>
      </Callout>

      <Section id="principles" title="Principles">
        <Bullets items={['모션은 무슨 일이 일어났는지 알려줄 때만 써요. 금액이 바뀌었다, 조건을 채웠다, 눌렀다.', '짧게 써요. 누름 반응은 120ms, 대부분의 전환은 220~420ms예요.', '들어올 때는 부드럽게, 나갈 때는 더 빠르게.', "기기에서 '동작 줄이기'를 켜면 모션이 거의 없어지고 자동 재생도 멈춰요."]} />
      </Section>

      <Section id="duration" title="Duration" desc="막대를 눌러 보세요.">
        <Table
          head={['토큰', '값', '눌러서 보기', '쓰임']}
          rows={byPrefix('motion-duration').map((t) => [<code key="n">{t.name}</code>, <span key="v" className="num">{t.raw}</span>, <Runner key="r" duration={t.raw} ease={resolve('motion-ease-out')} />, DURATION_USE[t.name.replace('motion-duration-', '')] ?? ''])}
        />
      </Section>

      <Section id="easing" title="Easing">
        <Table
          head={['', '토큰', '눌러서 보기', '쓰임']}
          rows={byPrefix('motion-ease').map((t) => [<Curve key="c" value={t.raw} />, <span key="n"><code>{t.name}</code><br /><span className="num" style={{ fontSize: 11 }}>{t.raw}</span></span>, <Runner key="r" duration="720ms" ease={t.raw} />, EASE_USE[t.name.replace('motion-ease-', '')] ?? ''])}
        />
      </Section>

      <Section id="patterns" title="Patterns" desc="쇼핑몰에서 쓰는 모션이에요.">
        <Sub title="누름 반응" desc={<>누르면 {resolve('motion-press-scale')}배로 살짝 작아져요 (<code>motion-press-scale</code>). 작은 버튼은 0.95배예요.</>} />
        <div className="d-stage d-block">
          <Button>눌러 보세요</Button>
          <Button variant="secondary" size="medium">눌러 보세요</Button>
          <Button variant="accent" size="small">눌러 보세요</Button>
        </div>
        <Sub title="차례로 나타나기" desc={<>화면에 들어올 때 한 번 올라와요. 목록은 {resolve('motion-stagger')} 간격(<code>motion-stagger</code>)으로 차례로 나타나요.</>} />
        <div className="d-stage col d-block">
          <Reveal key={replay} stagger className="d-row">
            {[0, 1, 2, 3, 4].map((i) => (
              <span key={i} style={{ width: 56, height: 72, borderRadius: 8, background: 'var(--surface)', boxShadow: 'var(--elevation-sm)' } as CSSProperties} />
            ))}
          </Reveal>
          <Button variant="secondary" size="small" onClick={() => setReplay(replay + 1)}>다시 보기</Button>
        </div>
        <Sub title="금액 바뀜" desc="쿠폰을 적용하거나 결제수단을 바꾸면 숫자가 이어서 바뀌어요. 어떤 금액이 얼마나 달라졌는지 따라갈 수 있어요." />
        <div className="d-stage col d-block">
          <AnimatedWon value={amount} className="t-heading-3xl c-text" />
          <Button variant="accent" size="small" onClick={() => setAmount(amount === 108000 ? 96000 : 108000)}>{amount === 108000 ? '12,000원 할인 적용' : '되돌리기'}</Button>
        </div>
      </Section>

      <Section id="code" title="코드에서 쓰기">
        <Code>{`.button {
  transition: transform var(--motion-duration-fast) var(--motion-ease-out);
}
.button:active { transform: scale(var(--motion-press-scale)); }

<Reveal stagger>{cards}</Reveal>
<AnimatedWon value={total} />`}</Code>
      </Section>
    </>
  )
}
