import type { ReactNode } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { COMPONENTS, getComponent, type ComponentDoc } from './components/registry'
import Color from './foundations/Color'
import DesignToken from './foundations/DesignToken'
import { Iconography, Motion } from './foundations/IconMotion'
import { Elevation, Radius, Size, Spacing } from './foundations/Scales'
import Typography from './foundations/Typography'
import { HeroBento } from './HeroBento'
import { Bullets, Code, DocCard, DocPage, Example, Examples, Pill, Section, Stage, Sub, Table, TokenTable } from './kit'
import { CATEGORIES, CATEGORY_DESC, figmaNode, FOUNDATIONS } from './nav'
import { Thumb } from './thumbs'
import { TOKENS } from './tokens'

/* ───────── Get Started ───────── */
export function Home() {
  return (
    <div className="d-home">
      {/* 첫 화면은 타일 모음으로 시작해요. 제목은 화면 낭독기에만 읽혀요 */}
      <h1 className="d-sr">LOOPFIT Design System</h1>
      <HeroBento />

      <div className="d-home-layers">
        <div className="d-layer">
          <h3>토큰 {TOKENS.length}개</h3>
          <p>Primitive → Semantic → Component 3단계. 값은 한 곳에만 있어요.</p>
        </div>
        <div className="d-layer">
          <h3>Foundation {FOUNDATIONS.length}가지</h3>
          <p>색, 글자, 간격, 모서리, 그림자, 아이콘, 모션</p>
        </div>
        <div className="d-layer accent">
          <h3>컴포넌트 {COMPONENTS.length}개</h3>
          <p>버튼부터 결제수단 카드까지, 쇼핑몰 코드 그대로 보여줘요.</p>
        </div>
      </div>

      <section className="d-group">
        <div className="d-group-head">
          <h2>Foundations</h2>
          <span>훌륭한 화면의 바탕이 되는 토큰과 규칙</span>
        </div>
        <div className="d-grid">
          {FOUNDATIONS.map((f) => (
            <DocCard key={f.id} to={`/foundations/${f.id}`} thumb={f.id} title={f.name} desc={f.desc} />
          ))}
        </div>
      </section>

      <section className="d-group">
        <div className="d-group-head">
          <h2>자주 쓰는 컴포넌트</h2>
          <Link to="/components" style={{ marginLeft: 'auto', fontSize: 13, fontWeight: 500, color: 'var(--text-sub)' }}>
            {COMPONENTS.length}개 모두 보기 →
          </Link>
        </div>
        <div className="d-grid">
          {['button', 'tag', 'payment-option', 'benefit-notice', 'product-card', 'bottom-sheet', 'select', 'bottom-cta'].map((id) => {
            const c = getComponent(id)!
            return <DocCard key={id} to={`/components/${id}`} thumb={id} title={c.name} desc={c.lead} />
          })}
        </div>
      </section>

      <section className="d-group">
        <div className="d-group-head">
          <h2>쓰는 방법</h2>
        </div>
        <div style={{ maxWidth: 760 }}>
          <Bullets
            items={[
              <>토큰은 <code>src/styles/tokens.css</code>에 CSS 변수로 있어요. Figma Variables의 마지막 경로 이름과 같아요.</>,
              <>텍스트 스타일은 <code>.t-heading-lg</code> 같은 클래스로 써요.</>,
              <>컴포넌트는 <code>src/components</code>의 ui, layout, commerce에 있어요. 이 문서의 미리보기는 그 코드를 그대로 그려요.</>,
            ]}
          />
          <Code>{`import { Button, Tag } from './components/ui'

<Button variant="accent" size="medium">한 번에 적용하기</Button>
<Tag variant="accentTonal">가장 저렴</Tag>`}</Code>
        </div>
      </section>
    </div>
  )
}

/* ───────── Foundations ───────── */
export function FoundationsIndex() {
  return (
    <div className="d-main wide">
      <div className="d-article">
        <p className="d-over">Overview</p>
        <h1 className="d-h1">Foundations</h1>
        <p className="d-lead">색, 글자, 간격부터 모션까지. 화면의 바탕이 되는 토큰과 규칙을 둘러보세요.</p>
        <div className="d-grid" style={{ marginTop: 40 }}>
          {FOUNDATIONS.map((f) => (
            <DocCard key={f.id} to={`/foundations/${f.id}`} thumb={f.id} title={f.name} desc={f.desc} badge={f.codeOnly ? <Pill tone="warn">코드만</Pill> : undefined} />
          ))}
        </div>
      </div>
    </div>
  )
}

const FOUNDATION_PAGES: Record<string, { lead: string; body: ReactNode }> = {
  'design-token': { lead: 'LOOPFIT 디자인 시스템의 토큰 구조와 이름 규칙이에요. 쇼핑몰 화면에 필요한 혜택 표현과 결제 요소까지 같은 규칙으로 이름을 붙여요.', body: <DesignToken /> },
  color: { lead: '모노톤을 기본으로 하고, 코발트는 혜택을 알리는 곳에만 써요. 접근성 대비 기준에 맞춰 만든 색 체계예요.', body: <Color /> },
  typography: { lead: '텍스트 스타일은 서체, 크기, 줄 높이, 굵기, 자간을 모두 변수로 연결해요. 가장 굵은 굵기는 SemiBold예요.', body: <Typography /> },
  spacing: { lead: '8px을 100으로 둔 세 자리 단위로 간격을 정해요. 가까운 것은 좁게, 다른 묶음은 넓게 둬요.', body: <Spacing /> },
  size: { lead: '아이콘, 썸네일, 버튼 높이처럼 요소의 크기에 쓰는 단위예요.', body: <Size /> },
  radius: { lead: '요소 종류별로 모서리를 정해 두었어요. 화면 전체에서 같은 종류는 같은 모서리를 가져요.', body: <Radius /> },
  elevation: { lead: '떠 있는 요소에 쓰는 그림자와, 사진 위 요소에 쓰는 배경 흐림이에요.', body: <Elevation /> },
  iconography: { lead: '아이콘 이름과 크기, 색을 칠하는 규칙이에요.', body: <Iconography /> },
  motion: { lead: '무슨 일이 일어났는지 알려주는 움직임이에요. 시간, 가속, 누름 반응을 토큰으로 정해요.', body: <Motion /> },
}

export function FoundationPage() {
  const { id = '' } = useParams()
  const index = FOUNDATIONS.findIndex((f) => f.id === id)
  const meta = FOUNDATIONS[index]
  const page = FOUNDATION_PAGES[id]
  if (!meta || !page) return <Navigate to="/foundations" replace />
  const prev = FOUNDATIONS[index - 1]
  const next = FOUNDATIONS[index + 1]
  return (
    <DocPage
      key={id}
      overline="Foundations"
      title={meta.name}
      lead={page.lead}
      meta={
        <>
          {meta.figma && <Pill href={figmaNode(meta.figma)}>Figma에서 보기</Pill>}
          <Pill>src/styles/tokens.css</Pill>
          {meta.codeOnly && <Pill tone="warn">Figma에는 아직 없어요</Pill>}
        </>
      }
      hero={
        <div style={{ maxWidth: 420 }}>
          <Thumb id={id} />
        </div>
      }
      prev={prev && { to: `/foundations/${prev.id}`, name: prev.name }}
      next={next ? { to: `/foundations/${next.id}`, name: next.name } : { to: '/components', name: 'Components' }}
    >
      {page.body}
    </DocPage>
  )
}

/* ───────── Components ───────── */
export function ComponentsIndex() {
  return (
    <div className="d-main wide">
      <div className="d-article">
        <p className="d-over">Overview</p>
        <h1 className="d-h1">Components</h1>
        <p className="d-lead">LOOPFIT의 모든 컴포넌트를 둘러보세요. {COMPONENTS.length}개를 쓰임에 따라 {CATEGORIES.length}가지로 나눴어요.</p>
        {CATEGORIES.map((cat) => (
          <section key={cat} className="d-group">
            <div className="d-group-head">
              <h2 id={cat}>{cat}</h2>
              <span>{CATEGORY_DESC[cat]}</span>
            </div>
            <div className="d-grid">
              {COMPONENTS.filter((c) => c.category === cat).map((c) => (
                <DocCard key={c.id} to={`/components/${c.id}`} thumb={c.id} title={c.name} desc={c.lead} badge={!c.code ? <Pill>Figma</Pill> : undefined} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  )
}

function ComponentBody({ doc }: { doc: ComponentDoc }) {
  const withExamples = doc.props.filter((p) => p.examples)
  return (
    <>
      {doc.props.length > 0 && (
        <Section id="properties" title="Properties" desc="속성 이름은 camelCase, 값은 소문자예요. Figma 컴포넌트의 속성과 같아요.">
          <Table head={['속성', '타입', '기본값', '설명']} rows={doc.props.filter((p) => p.type !== '—').map((p) => [<code key="n">{p.name}</code>, <span key="t" className="type">{p.type}</span>, <span key="d" className="def">{p.def}</span>, p.desc])} />
          {withExamples.map((p) => (
            <div key={p.name}>
              <Sub id={`prop-${p.name}`} title={p.name} desc={p.desc} />
              <Examples cols={p.cols}>
                {p.examples!.map(({ label, node, ...stage }) => (
                  <Example key={label} label={label} {...stage}>
                    {node}
                  </Example>
                ))}
              </Examples>
            </div>
          ))}
        </Section>
      )}

      <Section id="guidelines" title="Guidelines">
        <Bullets items={doc.usage} />
      </Section>

      <Section id="specification" title="Specification" desc={doc.tokens ? '이 컴포넌트가 쓰는 Component 토큰이에요. 값을 바꾸려면 연결된 Semantic 토큰을 바꿔요.' : '전용 Component 토큰 없이 Semantic 토큰을 바로 써요.'}>
        {doc.tokens && <TokenTable names={doc.tokens} />}
        {doc.semantic && (
          <>
            {doc.tokens && <Sub title="함께 쓰는 Semantic 토큰" />}
            <TokenTable names={doc.semantic} />
          </>
        )}
        {!doc.tokens && !doc.semantic && <p className="d-p">브랜드 로고는 공식 색을 그대로 써서 토큰에 연결하지 않아요.</p>}
      </Section>

      <Section id="code" title="Code" desc={doc.code ? undefined : '쇼핑몰 코드에는 공용 컴포넌트가 없어요.'}>
        {doc.code && (
          <p className="d-p">
            <code>{doc.code}</code>
          </p>
        )}
        {doc.codeNote && <p className="d-p">{doc.codeNote}</p>}
        {doc.sample && <Code>{doc.sample}</Code>}
      </Section>

      {doc.related && (
        <Section id="related" title="Related">
          <div className="d-grid">
            {doc.related.map((id) => {
              const r = getComponent(id)
              return r ? <DocCard key={id} to={`/components/${id}`} thumb={id} title={r.name} desc={r.lead} /> : null
            })}
          </div>
        </Section>
      )}
    </>
  )
}

export function ComponentPage() {
  const { id = '' } = useParams()
  const index = COMPONENTS.findIndex((c) => c.id === id)
  const doc = COMPONENTS[index]
  if (!doc) return <Navigate to="/components" replace />
  const prev = COMPONENTS[index - 1]
  const next = COMPONENTS[index + 1]
  return (
    <DocPage
      key={id}
      overline={`Components · ${doc.category}`}
      title={doc.name}
      lead={doc.lead}
      meta={
        <>
          <Pill href={figmaNode(doc.figma)}>Figma에서 보기</Pill>
          {doc.code ? <Pill tone="ok">코드 있음</Pill> : <Pill tone="warn">Figma에만 있어요</Pill>}
        </>
      }
      hero={<Stage tall {...doc.heroStage}>{doc.hero}</Stage>}
      prev={prev && { to: `/components/${prev.id}`, name: prev.name }}
      next={next && { to: `/components/${next.id}`, name: next.name }}
    >
      <ComponentBody doc={doc} />
    </DocPage>
  )
}
