import { Bullets, Code, Section, Sub, Table } from '../kit'
import { byPrefix, resolve } from '../tokens'

type Style = [name: string, size: string, line: string, weight: string, spacing: string]
const GROUPS: { id: string; title: string; desc: string; sample: string; styles: Style[] }[] = [
  {
    id: 'heading', title: 'Heading', desc: '화면 제목과 섹션 제목', sample: '가볍게, 오래 입는 일상 운동복',
    styles: [['heading-3xl', '6xl', '6xl', 'semibold', '6xl'], ['heading-2xl', '5xl', '5xl', 'semibold', '5xl'], ['heading-xl', '4xl', '4xl', 'semibold', '4xl'], ['heading-lg', '3xl', '3xl', 'semibold', '3xl'], ['heading-md', '2xl', '2xl', 'semibold', '2xl'], ['heading-sm', 'xl', 'xl', 'semibold', 'xl']],
  },
  {
    id: 'subtitle', title: 'Subtitle', desc: '버튼, 탭, 리스트 제목처럼 짧고 굵은 라벨', sample: '가볍게, 오래 입는 일상 운동복',
    styles: [['subtitle-lg', 'xl', 'xl', 'semibold', 'xl'], ['subtitle-md', 'lg', 'md', 'semibold', 'lg'], ['subtitle-sm', 'sm', 'sm', 'semibold', 'sm'], ['subtitle-xs', 'xs', 'xs', 'semibold', 'xs']],
  },
  {
    id: 'body', title: 'Body', desc: '본문과 설명. 굵기만 다르면 -strong', sample: '가볍게, 오래 입는 일상 운동복',
    styles: [['body-lg', 'xl', 'xl', 'regular', 'xl'], ['body-md', 'lg', 'lg', 'regular', 'lg'], ['body-md-strong', 'lg', 'lg', 'medium', 'lg'], ['body-sm', 'md', 'md', 'regular', 'md'], ['body-sm-strong', 'md', 'md', 'medium', 'md'], ['body-xs', 'sm', 'sm', 'regular', 'sm'], ['body-2xs', 'xs', 'xs', 'regular', 'xs']],
  },
  {
    id: 'price', title: 'Price', desc: '가격과 금액. 숫자가 흔들리지 않도록 별도 스타일로 관리', sample: '108,000원',
    styles: [['price-lg', '4xl', '4xl', 'semibold', '4xl'], ['price-md', 'xl', 'xl', 'semibold', 'xl'], ['price-sm', 'lg', 'md', 'semibold', 'lg']],
  },
  {
    id: 'overline', title: 'Overline', desc: 'EVENT, VIEW ALL 같은 영문 머리말', sample: "THIS WEEK'S DROP",
    styles: [['overline-lg', 'lg', 'sm', 'regular', 'wide-lg'], ['overline-md', 'sm', 'xs', 'regular', 'wide-sm'], ['overline-sm', 'xs', 'xs', 'regular', 'wide-xs']],
  },
]

const LINE_USE: Record<string, string> = {
  '2xs': '예비 값', xs: 'subtitle-xs, body-2xs, overline-md, overline-sm', sm: 'subtitle-sm, body-xs, overline-lg', md: 'body-sm, subtitle-md, price-sm', lg: 'body-md', xl: 'heading-sm, body-lg, subtitle-lg, price-md', '2xl': 'heading-md', '3xl': 'heading-lg', '4xl': 'heading-xl, price-lg', '5xl': 'heading-2xl', '6xl': 'heading-3xl', '7xl': '예비 값', '8xl': '예비 값',
}
const v = (prop: string, size: string) => resolve(`typo-${prop}-${size}`)

export default function Typography() {
  return (
    <>
      <Section id="typeface" title="Typeface" desc="본문과 UI는 Pretendard, 영문 머리말(overline)은 Roboto Mono를 써요.">
        <div className="d-home-layers two" style={{ marginTop: 20 }}>
          <div className="d-layer">
            <p style={{ fontSize: 40, lineHeight: 1.2, fontWeight: 600, letterSpacing: -0.8, color: 'var(--text)' }}>가나다 Aa 123</p>
            <h3 style={{ marginTop: 16 }}>Pretendard</h3>
            <p><code>typo-fontFamily-base</code> · 본문, 제목, 버튼, 라벨</p>
          </div>
          <div className="d-layer">
            <p style={{ fontFamily: 'var(--typo-fontFamily-code)', fontSize: 34, lineHeight: 1.4, letterSpacing: 1, color: 'var(--text)' }}>AIRY SET 0123</p>
            <h3 style={{ marginTop: 16 }}>Roboto Mono</h3>
            <p><code>typo-fontFamily-code</code> · 섹션 머리말, 코드성 정보</p>
          </div>
        </div>
      </Section>

      <Section id="weight" title="Font Weight" desc="세 가지 굵기만 써요. 굵기 차이로 위계를 만들고, Bold 이상은 쓰지 않아요.">
        <Table
          head={['미리보기', '토큰', '값', '쓰임']}
          rows={[
            ['regular', '400', '본문, 설명'],
            ['medium', '500', '본문 강조 (-strong)'],
            ['semibold', '600', '제목, 라벨, 가격. 가장 굵은 굵기'],
          ].map(([name, value, use]) => [<span key="s" style={{ fontSize: 17, fontWeight: Number(value), color: 'var(--text)', whiteSpace: 'nowrap' }}>가볍게, 오래 입는 일상 운동복</span>, <code key="n">typo-fontWeight-{name}</code>, <span key="v" className="num">{value}</span>, use])}
        />
      </Section>

      <Section id="styles" title="Text Styles" desc="텍스트 스타일은 서체, 크기, 줄 높이, 굵기, 자간 다섯 가지를 모두 변수로 연결해요. 코드에서는 스타일 이름 앞에 t-를 붙인 클래스로 써요.">
        {GROUPS.map((g) => (
          <div key={g.id}>
            <Sub id={g.id} title={g.title} desc={g.desc} />
            <Table
              head={['미리보기', '스타일', '크기 / 줄 높이', '굵기', '자간']}
              rows={g.styles.map(([name, size, line, weight, spacing]) => [
                <span key="s" className={`t-${name} c-text`} style={{ display: 'block', maxWidth: 380, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{g.sample}</span>,
                <code key="n">{name}</code>,
                <span key="z" className="num">{v('fontSize', size)} / {v('lineHeight', line)}</span>,
                <span key="w" className="num">{v('fontWeight', weight)}</span>,
                <span key="l" className="num">{v('letterSpacing', spacing)}</span>,
              ])}
            />
          </div>
        ))}
        <Code>{`<h2 className="t-heading-lg c-text">에어리 레깅스 + 브라탑 세트</h2>
<p className="t-body-md c-sub">땀이 빨리 마르는 에어리 컬렉션</p>
<span className="t-price-lg c-accent">96,000원</span>`}</Code>
      </Section>

      <Section id="scale" title="Size, Line Height, Letter Spacing" desc="같은 size 이름끼리 기본 짝이에요.">
        <Sub id="font-size" title="Font Size" />
        <Table head={['토큰', '값']} rows={byPrefix('typo-fontSize').map((t) => [<code key="n">{t.name}</code>, <span key="v" className="num">{t.raw}</span>])} />
        <Sub id="line-height" title="Line Height" desc="본문은 fontSize의 약 1.5배, 제목은 1.25~1.4배로 클수록 촘촘해요. 한 줄로 쓰는 라벨(subtitle-md, price-sm, overline)은 한 단계 낮은 줄 높이를 써요." />
        <Table head={['토큰', '값', '쓰는 스타일']} rows={byPrefix('typo-lineHeight').map((t) => [<code key="n">{t.name}</code>, <span key="v" className="num">{t.raw}</span>, LINE_USE[t.name.replace('typo-lineHeight-', '')] ?? ''])} />
        <Sub id="letter-spacing" title="Letter Spacing" desc="한글은 크기가 클수록 자간을 좁혀요 (약 -1%에서 -2%). 영문 대문자 머리말(overline)은 wide 자간으로 넓혀요." />
        <Table
          head={['토큰', '값', '짝']}
          rows={byPrefix('typo-letterSpacing').map((t) => {
            const size = t.name.replace('typo-letterSpacing-', '')
            return [<code key="n">{t.name}</code>, <span key="v" className="num">{t.raw}</span>, size.startsWith('wide') ? 'overline' : `fontSize-${size} (${v('fontSize', size)})`]
          })}
        />
      </Section>

      <Section id="guidelines" title="Guidelines">
        <Bullets items={['크기를 키우기보다 굵기와 색(text, text-sub, text-minimal)으로 위계를 만들어요.', '금액은 항상 price 스타일로 써요. 숫자 폭이 일정해서 금액이 바뀌어도 흔들리지 않아요.', '영문 대문자 머리말에만 overline을 쓰고, 한글에는 쓰지 않아요.', '스타일에 없는 크기나 줄 높이를 직접 쓰지 않아요.']} />
      </Section>
    </>
  )
}
