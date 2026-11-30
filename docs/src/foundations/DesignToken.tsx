import { useMemo, useState } from 'react'
import { cx } from '../../../src/lib/format'
import { Bullets, Chain, Code, Section, Sub, Table, Value } from '../kit'
import { chain, getToken, resolve, TOKENS, type Layer } from '../tokens'

const FOLLOW = ['button-primary-surface', 'tag-accentTonal-text', 'payment-option-border-selected', 'button-height-large', 'sheet-radius', 'space-gutter']

function Follow() {
  const [name, setName] = useState(FOLLOW[0])
  const steps = chain(name)
  return (
    <>
      <div className="d-search">
        <div className="d-seg" style={{ flexWrap: 'wrap' }}>
          {FOLLOW.map((n) => (
            <button key={n} type="button" className={cx('d-mono', n === name && 'on')} onClick={() => setName(n)}>
              {n}
            </button>
          ))}
        </div>
      </div>
      <div className="d-block" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'stretch', gap: 8 }}>
        {steps.map((s, i) => (
          <div key={s} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            {i > 0 && <span style={{ color: 'var(--gray-400)' }}>→</span>}
            <div style={{ padding: '12px 14px', borderRadius: 12, background: 'var(--surface-sub)' }}>
              <p className="d-over" style={{ fontSize: 10 }}>
                {getToken(s)?.layer}
              </p>
              <p className="d-mono" style={{ color: 'var(--text)', marginTop: 2 }}>
                {s}
              </p>
            </div>
          </div>
        ))}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ color: 'var(--gray-400)' }}>=</span>
          <div style={{ padding: '12px 14px', borderRadius: 12, boxShadow: 'inset 0 0 0 1px var(--border)' }}>
            <p className="d-over" style={{ fontSize: 10 }}>
              VALUE
            </p>
            <p style={{ marginTop: 2 }}>
              <Value name={name} />
            </p>
          </div>
        </div>
      </div>
    </>
  )
}

const LAYERS: (Layer | '전체')[] = ['전체', 'Primitive', 'Semantic', 'Component', 'Motion', 'Effect']

function Explorer() {
  const [query, setQuery] = useState('')
  const [layer, setLayer] = useState<Layer | '전체'>('전체')
  const rows = useMemo(() => {
    const k = query.trim().toLowerCase()
    return TOKENS.filter((t) => (layer === '전체' || t.layer === layer) && (!k || t.name.toLowerCase().includes(k) || resolve(t.name).toLowerCase().includes(k)))
  }, [query, layer])
  const shown = rows.slice(0, 60)
  return (
    <>
      <div className="d-search">
        <input type="search" placeholder="토큰 이름이나 값으로 찾기 (예: accent, 16px, #222222)" value={query} onChange={(e) => setQuery(e.target.value)} aria-label="토큰 찾기" />
        <div className="d-seg">
          {LAYERS.map((l) => (
            <button key={l} type="button" className={cx(l === layer && 'on')} onClick={() => setLayer(l)}>
              {l}
            </button>
          ))}
        </div>
      </div>
      <p className="d-p" style={{ marginTop: 12, fontSize: 13 }}>
        {rows.length}개 중 {shown.length}개를 보여줘요{rows.length > shown.length && '. 더 좁혀서 찾아보세요'}
      </p>
      <Table
        head={['토큰', '단계', '연결', '값']}
        rows={shown.map((t) => [<code key="n">{t.name}</code>, t.layer, <Chain key="c" name={t.name} />, <Value key="v" name={t.name} />])}
      />
    </>
  )
}

/** 긴 이름은 / 뒤에서 줄이 바뀌게 해요 */
const slashes = (s: string) => s.split('/').map((part, i) => (i === 0 ? part : <span key={i}>/<wbr />{part}</span>))

const FORMATS: [string, string, string, string][] = [
  ['Primitive 색상', 'color/{family}/{family}-{step}', 'color/gray/gray-900', 'step은 025~950 세 자리. 흰색은 white, 투명도는 alpha-{black|white}-{%}'],
  ['Primitive 간격, 크기', '{group}/{group}-{step}', 'space/space-200', '8px을 100으로 둔 세 자리 단위. space-200은 16px, size-400은 32px'],
  ['Primitive 반경, 효과', '{group}/{group}-{t-shirt}', 'radius/radius-md', 'none, 2xs, xs, sm, md, lg, xl, 2xl, full 순서로 커져요'],
  ['Typography', 'typo/{property}/typo-{property}-{size}', 'typo-fontSize-lg', '같은 size끼리 기본 짝이에요. fontFamily는 base, code'],
  ['Semantic 색상', '{family}/{family}-{level}-{role}-{state}', 'surface/surface-accent-secondary', '계열은 text, icon, surface, border, action'],
  ['Semantic 수치', '{group}/{group}-{usage}', 'radius/radius-card', '어디에 쓰는지를 이름으로 써요'],
  ['Component 토큰', '{component}/{component}-{variant}-{part}-{role}-{state}', 'button/button-primary-surface', 'role은 surface, text, icon, border, radius, height, padding-x. 없는 단계는 건너뛰어요'],
  ['Text Style', '{category}/{category}-{size}', 'heading/heading-xl', 'heading, subtitle, body, price, overline. 굵기만 다르면 -strong'],
  ['Effect Style', 'elevation-{size}, blur-{name}', 'elevation-sm', '그림자는 elevation, 배경 흐림은 blur'],
  ['컴포넌트', 'PascalCase', 'PaymentOption', '띄어쓰기 없이 단어 첫 글자만 대문자'],
  ['컴포넌트 속성', 'camelCase 이름, 소문자 값', 'variant=primary', '상태는 true/false, 크기는 small, medium, large. 켜고 끄는 속성은 show로 시작'],
  ['Slot', '소문자 영역 이름', 'body, actions', 'BottomSheet처럼 내용을 직접 채우는 자리'],
]

const SUFFIX: [string, string, string][] = [
  ['(없음)', '계열의 기본값', 'text, surface, border, icon'],
  ['-sub', '기본보다 한 단계 약하게', 'text-sub, surface-sub, border-sub'],
  ['-minimal', '가장 약하게', 'text-minimal'],
  ['-container', '섹션 구분, 묶음 바탕처럼 한 단계 진한 면', 'surface-container'],
  ['-inverse', '어두운 면 (라이트와 반대)', 'surface-inverse'],
  ['-on', '색이 꽉 찬 면 위의 글자와 아이콘', 'text-on'],
  ['-on-accent, -on-image', '강조 면, 사진 위의 글자', 'text-on-accent, text-on-image'],
  ['-primary', '의미색을 그대로 채운 면', 'surface-accent-primary'],
  ['-secondary', '의미색을 옅게 깐 바탕', 'surface-accent-secondary'],
  ['-accent', '강조 컬러 (코발트). 할인 숫자와 혜택 뱃지에만', 'text-accent'],
  ['-highlight', '혜택 영역 묶음 (모노톤)', 'surface-highlight-secondary'],
  ['-critical, -warning, -success', '상태 (red, amber, green)', 'text-critical, surface-success-secondary'],
  ['-selected, -disabled', '선택, 비활성 상태 전용', 'border-selected, action-primary-disabled'],
  ['-transparent', '사진 위 반투명 (glass)', 'surface-transparent'],
  ['-field', '입력 요소 테두리', 'border-field'],
]

export default function DesignToken() {
  const count = (l: Layer) => TOKENS.filter((t) => t.layer === l).length
  return (
    <>
      <Section id="structure" title="토큰 구조" desc="값은 Primitive에만 두고, 화면과 컴포넌트는 Semantic과 Component 토큰만 사용해요. 색을 바꿀 때는 Primitive 값이나 Semantic 연결만 바꾸면 전체에 반영돼요.">
        <div className="d-home-layers" style={{ marginTop: 20 }}>
          <div className="d-layer">
            <h3>Primitive · {count('Primitive')}개</h3>
            <p>실제 값을 가진 재료예요. 화면에서 바로 쓰지 않아요.</p>
            <code>gray-900 · space-200 · radius-lg</code>
          </div>
          <div className="d-layer">
            <h3>Semantic · {count('Semantic')}개</h3>
            <p>쓰임에 이름을 붙여요. 화면은 여기서부터 써요.</p>
            <code>text · surface-sub · radius-card</code>
          </div>
          <div className="d-layer accent">
            <h3>Component · {count('Component')}개</h3>
            <p>한 컴포넌트에만 쓰는 값이에요.</p>
            <code>button-primary-surface</code>
          </div>
        </div>
        <Sub id="follow" title="토큰 따라가기" desc="Component 토큰은 Semantic을, Semantic은 Primitive를 가리켜요. 아래에서 골라 보세요." />
        <Follow />
      </Section>

      <Section id="naming" title="이름 규칙" desc={<>모든 토큰은 <code>{'{그룹}/{토큰 이름}'}</code> 형태예요. 토큰 이름은 그룹 없이도 뜻이 통하도록 kebab-case로 쓰고, 코드에서는 토큰 이름만 사용해요.</>}>
        <Table wrap head={['종류', '형식', '예시', '설명']} rows={FORMATS.map(([a, b, c, d]) => [a, <code key="b">{slashes(b)}</code>, <code key="c">{slashes(c)}</code>, d])} />
      </Section>

      <Section id="suffix" title="접미사의 의미" desc="같은 계열 안에서 접미사로 위계와 자리를 나눠요. 이름이 짧을수록 기본이고 진해요.">
        <Table wrap head={['접미사', '의미', '예시']} rows={SUFFIX.map(([a, b, c]) => [<code key="a">{a}</code>, b, <span key="c" className="num">{c}</span>])} />
      </Section>

      <Section id="code" title="코드에서 쓰기" desc={<>Figma Variables의 마지막 경로 이름이 그대로 CSS 변수 이름이에요. <code>color/gray/gray-900</code>은 <code>--gray-900</code>, <code>button/button-primary-surface</code>는 <code>--button-primary-surface</code>예요.</>}>
        <Code>{`/* src/styles/tokens.css */
:root {
  --gray-900: #222222;                              /* Primitive */
  --action-primary: var(--gray-900);                /* Semantic  */
  --button-primary-surface: var(--action-primary);  /* Component */
}

/* 컴포넌트 CSS는 Semantic, Component 토큰만 써요 */
.primary { background: var(--button-primary-surface); color: var(--button-primary-text); }`}</Code>
        <Bullets items={['컴포넌트 CSS에 Primitive(gray-900, space-200)를 바로 쓰지 않아요. 단, 간격과 크기는 맞는 Semantic이 없을 때 Primitive를 써요.', '새 값이 필요하면 숫자를 직접 쓰지 말고 토큰을 먼저 추가해요.', '텍스트 스타일은 .t-heading-lg 같은 클래스로 써요.']} />
      </Section>

      <Section id="all" title="모든 토큰" desc={`tokens.css에 있는 토큰 ${TOKENS.length}개를 찾아볼 수 있어요.`}>
        <Explorer />
      </Section>
    </>
  )
}
