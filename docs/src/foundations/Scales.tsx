/** Spacing, Size, Radius, Elevation 문서 */
import { PageIndicator } from '../../../src/components/ui'
import { Bullets, Chain, Code, Section, Sub, Table } from '../kit'
import { bySection, byPrefix, resolve, TOKENS } from '../tokens'

/** 이 Primitive를 가리키는 토큰들 */
const usedBy = (name: string) => TOKENS.filter((t) => t.raw === `var(--${name})`).map((t) => t.name)
const UsedBy = ({ name }: { name: string }) => {
  const list = usedBy(name)
  if (list.length === 0) return <span style={{ color: 'var(--text-disabled)' }}>—</span>
  return <span className="num">{list.slice(0, 4).join(', ')}{list.length > 4 && ` 외 ${list.length - 4}개`}</span>
}
const num = (value: string) => parseFloat(value)

const SPACE_USE: Record<string, string> = {
  'space-gutter': '화면 좌우 여백', 'space-section': '섹션 사이 간격', 'space-inset-card': '카드 안쪽 여백', 'space-stack-xs': '아주 가까운 요소 (아이콘과 글자)', 'space-stack-sm': '같은 묶음 안 요소', 'space-stack-md': '라벨과 내용', 'space-stack-lg': '묶음과 묶음', 'space-stack-xl': '큰 묶음 사이',
}

export function Spacing() {
  const primitives = bySection('Primitive · space')
  const semantic = byPrefix('space-', 'Semantic')
  return (
    <>
      <Section id="scale" title="Scale" desc="8px을 100으로 둔 세 자리 단위를 써요. space-200은 16px이에요. 2px 단위는 아이콘과 글자 사이처럼 아주 좁은 곳에만 써요.">
        <Table
          head={['토큰', '값', '', '이 값을 쓰는 토큰']}
          rows={primitives.map((t) => [<code key="n">{t.name}</code>, <span key="v" className="num">{t.raw}</span>, <span key="b" style={{ display: 'block', width: Math.max(num(t.raw), 1), height: 12, borderRadius: 2, background: 'var(--cobalt-500)', opacity: num(t.raw) ? 1 : 0.25 }} />, <UsedBy key="u" name={t.name} />])}
        />
      </Section>
      <Section id="semantic" title="Semantic" desc="자주 쓰는 간격은 용도 이름으로 써요.">
        <Table head={['토큰', '연결', '값', '쓰임']} rows={semantic.map((t) => [<code key="n">{t.name}</code>, <Chain key="c" name={t.name} />, <span key="v" className="num">{resolve(t.name)}</span>, SPACE_USE[t.name] ?? ''])} />
        <Sub title="한 화면에서 보면" desc="주문서 카드 하나에 쓰인 간격이에요." />
        <div className="d-stage white d-block" style={{ padding: 0 }}>
          <div style={{ width: 390, maxWidth: '100%', padding: '32px 0', position: 'relative' }}>
            <div style={{ display: 'flex' }}>
              <Mark w="var(--space-gutter)" label="gutter" />
              <div style={{ flex: 1, minWidth: 0 }}>
                <p className="t-heading-sm c-text">배송지</p>
                <Mark h="var(--space-stack-lg)" label="stack-lg" />
                <div style={{ borderRadius: 'var(--radius-card)', boxShadow: 'inset 0 0 0 1px var(--border)' }}>
                  <Mark h="var(--space-inset-card)" label="inset-card" />
                  <div style={{ padding: '0 var(--space-inset-card)' }}>
                    <p className="t-subtitle-md c-text">김지민</p>
                    <Mark h="var(--space-stack-xs)" label="stack-xs" />
                    <p className="t-body-sm c-text">서울시 마포구 월드컵로 00</p>
                  </div>
                  <Mark h="var(--space-inset-card)" />
                </div>
              </div>
              <Mark w="var(--space-gutter)" />
            </div>
          </div>
        </div>
      </Section>
      <Section id="guidelines" title="Guidelines">
        <Bullets items={['간격은 빈 프레임이 아니라 오토 레이아웃의 gap과 padding으로만 줘요.', '화면 좌우는 항상 space-gutter(20px)예요. 섹션 제목도 화면 끝에 붙이지 않아요.', '가까운 것은 좁게, 다른 묶음은 넓게. stack-xs부터 stack-xl까지 순서대로 써요.', '토큰에 없는 숫자(15px, 18px)를 쓰지 않아요.']} />
        <Code>{`.section { padding: var(--space-250) var(--space-gutter); gap: var(--space-stack-md); }`}</Code>
      </Section>
    </>
  )
}

/** 간격을 눈에 보이게 칠한 칸 */
function Mark({ w, h, label }: { w?: string; h?: string; label?: string }) {
  return (
    <div style={{ width: w, height: h, flexShrink: 0, background: 'var(--cobalt-100)', position: 'relative', minHeight: w ? 80 : undefined }}>
      {label && (
        <span className="d-mono" style={{ position: 'absolute', ...(w ? { left: 2, top: -18 } : { right: 4, top: '50%', transform: 'translateY(-50%)' }), fontSize: 10, color: 'var(--cobalt-600)', whiteSpace: 'nowrap', lineHeight: 1 }}>
          {label}
        </span>
      )}
    </div>
  )
}

export function Size() {
  const sizes = bySection('Primitive · size')
  return (
    <>
      <Section id="scale" title="Scale" desc="아이콘, 썸네일, 버튼 높이처럼 요소 크기에 써요. 간격(space)과 같은 단위지만 이름을 나눠서, 여백을 고칠 때 요소 크기가 같이 바뀌지 않게 해요.">
        <div className="d-stage d-block">
          <div className="d-strip" style={{ gap: 10 }}>
            {sizes.map((t) => (
              <span key={t.name} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
                <span style={{ width: t.raw, height: t.raw, borderRadius: 6, background: 'var(--surface)', boxShadow: 'inset 0 0 0 1.5px var(--gray-900)' }} />
                <span className="d-mono" style={{ fontSize: 10, color: 'var(--text-minimal)' }}>{t.name.replace('size-', '')}</span>
              </span>
            ))}
          </div>
        </div>
        <Table head={['토큰', '값', '이 값을 쓰는 토큰']} rows={sizes.map((t) => [<code key="n">{t.name}</code>, <span key="v" className="num">{t.raw}</span>, <UsedBy key="u" name={t.name} />])} />
      </Section>
      <Section id="guidelines" title="Guidelines">
        <Bullets items={['아이콘은 16, 18, 24px 세 가지로 써요 (size-200, size-225, size-300).', '버튼 높이는 52, 44, 32px이에요 (large, medium, small).', '누르는 요소는 보이는 크기가 작아도 누를 수 있는 영역을 44px 이상으로 잡아요.', '입력 필드와 Select 높이는 48px로 같아요.']} />
      </Section>
    </>
  )
}

const RADIUS_USE: Record<string, string> = {
  'radius-control': '버튼, 입력 필드', 'radius-card': '카드, 결제수단 옵션', 'radius-chip': '칩, 알약 버튼, 원형', 'radius-tag': '태그', 'radius-sheet': '바텀시트 위쪽', 'radius-image': '상품 이미지', 'radius-banner': '배너', 'radius-inner': '카드 안쪽 요소, 썸네일',
}

export function Radius() {
  const primitives = byPrefix('radius-', 'Primitive')
  const semantic = byPrefix('radius-', 'Semantic')
  const box = (r: string, fill?: boolean) => <span style={{ display: 'block', width: 52, height: 52, borderRadius: r, background: fill ? 'var(--surface-inverse)' : 'var(--surface)', boxShadow: fill ? undefined : 'inset 0 0 0 1.5px var(--gray-900)' }} />
  return (
    <>
      <Section id="scale" title="Scale" desc="none부터 full까지 티셔츠 사이즈로 커져요.">
        <div className="d-stage d-block">
          <div className="d-strip">
            {primitives.map((t) => (
              <span key={t.name} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
                {box(t.raw)}
                <span className="d-mono" style={{ fontSize: 11, color: 'var(--text-minimal)' }}>{t.name.replace('radius-', '')}</span>
              </span>
            ))}
          </div>
        </div>
        <Table head={['토큰', '값', '이 값을 쓰는 토큰']} rows={primitives.map((t) => [<code key="n">{t.name}</code>, <span key="v" className="num">{t.name === 'radius-full' ? 'full (999px)' : t.raw}</span>, <UsedBy key="u" name={t.name} />])} />
      </Section>
      <Section id="semantic" title="Semantic" desc="요소 종류별로 모서리를 정해 두었어요. 화면에서는 이 이름으로 써요.">
        <Table head={['', '토큰', '연결', '쓰임']} rows={semantic.map((t) => [<span key="b" style={{ display: 'block', width: 40, height: 40, borderRadius: `var(--${t.name})`, background: 'var(--surface-container)' }} />, <code key="n">{t.name}</code>, <Chain key="c" name={t.name} />, RADIUS_USE[t.name] ?? ''])} />
      </Section>
      <Section id="guidelines" title="Guidelines">
        <Bullets items={['안쪽 요소는 바깥보다 모서리가 작아요. 카드(radius-card 12px) 안의 썸네일은 radius-inner(8px)를 써요.', '누를 수 있는 사각 요소는 radius-control, 정보만 담는 작은 표시는 radius-tag예요.', '알약 형태는 radius-chip 하나로 통일해요.']} />
      </Section>
    </>
  )
}

const ELEVATION_USE: Record<string, string> = {
  'elevation-xs': '아주 살짝 뜬 면 (선택된 세그먼트)', 'elevation-sm': '사진 위 버튼, 떠 있는 작은 카드', 'elevation-md': '토스트, 선택 중인 카드', 'elevation-lg': '화면 위에 뜨는 큰 면', 'elevation-top': '하단 고정 영역 (BottomCTA). 위쪽으로 지는 그림자',
}

export function Elevation() {
  const shadows = bySection('Effect styles')
  return (
    <>
      <Section id="elevation" title="Elevation" desc="떠 있는 정도에 따라 그림자를 골라요. 화면 대부분은 그림자 없이 면과 테두리로 구분하고, 정말 떠 있는 요소에만 써요.">
        <div className="d-stage d-block" style={{ gap: 24, padding: '48px 24px' }}>
          {shadows.map((t) => (
            <span key={t.name} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: 96, height: 76, borderRadius: 12, background: 'var(--surface)', boxShadow: `var(--${t.name})` }}>
              <span className="d-mono" style={{ fontSize: 11, color: 'var(--text-sub)' }}>{t.name.replace('elevation-', '')}</span>
            </span>
          ))}
        </div>
        <Table head={['스타일', '쓰임', '값']} rows={shadows.map((t) => [<code key="n">{t.name}</code>, ELEVATION_USE[t.name] ?? '', <span key="v" className="num" style={{ whiteSpace: 'normal', fontSize: 12 }}>{t.raw}</span>])} />
      </Section>
      <Section id="blur" title="Blur" desc={<>사진 위에 올리는 요소에는 <code>blur-glass</code>를 써요. 반투명 흰 면(surface-transparent)에 배경 흐림 {resolve('blur-150')}을 더해요.</>}>
        <div className="d-stage image d-block" style={{ gap: 20, minHeight: 220 }}>
          <PageIndicator>1 / 5</PageIndicator>
          <span style={{ display: 'inline-flex', alignItems: 'center', height: 36, padding: '0 16px', borderRadius: 999, background: 'var(--surface-transparent)', boxShadow: 'inset 0 0 0 1px var(--border-transparent-sub)', WebkitBackdropFilter: 'blur(var(--blur-150))', backdropFilter: 'blur(var(--blur-150))', fontSize: 13, fontWeight: 600, color: 'var(--text)' }}>blur-glass</span>
        </div>
        <Table
          head={['토큰', '연결', '값', '쓰임']}
          rows={[
            ['blur-150', 'blur-glass의 흐림 정도'],
            ['surface-transparent', 'glass 면'],
            ['border-transparent-sub', 'glass 테두리'],
          ].map(([n, use]) => [<code key="n">{n}</code>, <Chain key="c" name={n} />, <span key="v" className="num">{resolve(n)}</span>, use])}
        />
      </Section>
      <Section id="guidelines" title="Guidelines">
        <Bullets items={['카드를 띄우려고 그림자를 쓰지 않아요. 카드는 테두리(border)나 옅은 면(surface-sub)으로 구분해요.', '하단 고정 영역은 elevation-top으로 내용과 겹치는 경계를 알려줘요.', 'glass는 사진 위에서만 써요. 흰 바탕 위에서는 보이지 않아요.']} />
      </Section>
    </>
  )
}
