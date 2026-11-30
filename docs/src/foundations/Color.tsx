import { Bullets, Callout, Section, Sub, Swatch, Table } from '../kit'
import { bySection, chain, colorLabel, contrast, inkOn, resolve } from '../tokens'

const FAMILIES: [string, string][] = [
  ['gray', '기본. 글자, 면, 테두리'],
  ['cobalt', '강조와 정보. 할인 숫자, 혜택 뱃지'],
  ['red', '오류, 위험, 찜'],
  ['amber', '주의, 별점'],
  ['green', '완료, 적용됨'],
  ['orange', '분류용'],
  ['teal', '분류용'],
  ['violet', '분류용'],
  ['pink', '분류용'],
]
const STEPS = ['025', '050', '100', '150', '200', '300', '400', '500', '600', '700', '800', '900', '950']
const TARGET: Record<string, string> = { '025': '1.04', '050': '1.09', '100': '1.18', '150': '1.28', '200': '1.42', '300': '1.85', '400': '3.05', '500': '4.6', '600': '6.4', '700': '9.0', '800': '12.5', '900': '16.0', '950': '18.5' }

const USE: Record<string, string> = {
  text: '기본 글자', 'text-sub': '보조 설명', 'text-minimal': '가장 약한 글자, placeholder', 'text-disabled': '비활성 글자 (대비 기준 예외)', 'text-on': '채운 면 위의 글자', 'text-accent': '할인 숫자, 혜택 강조', 'text-brand': '로고', 'text-on-accent': '강조 면 위의 글자', 'text-critical': '오류', 'text-warning': '주의, 미적용', 'text-success': '완료, 적용됨', 'text-rating': '별점', 'text-on-image': '사진 위 글자', 'text-on-image-sub': '사진 위 보조 글자',
  bg: '화면 바탕', surface: '카드, 시트, 입력 필드', 'surface-sub': '옅은 회색 면, 안내 박스', 'surface-minimal': '가장 옅은 면 (표 줄무늬)', 'surface-container': '섹션 구분, 묶음 바탕, tonal 버튼', 'surface-inverse': '어두운 면', 'surface-highlight-secondary': '혜택 묶음 바탕', 'surface-highlight-primary': '혜택 아이콘, 진행 막대', 'surface-accent-secondary': '강조를 옅게 깐 바탕', 'surface-accent-primary': '강조 채움 면 (배지)', 'surface-critical-secondary': '오류 안내 바탕', 'surface-critical-primary': '오류 채움 면', 'surface-warning-secondary': '주의 안내 바탕', 'surface-warning-primary': '주의 채움 면', 'surface-success-secondary': '완료 안내 바탕', 'surface-success-primary': '완료 채움 면, 완료 아이콘', 'surface-placeholder': '이미지가 들어올 자리', 'surface-transparent': '사진 위 glass 면', overlay: '바텀시트 뒤 어두운 막',
  border: '기본 테두리', 'border-sub': '약한 구분선', 'border-selected': '선택, 포커스', 'border-highlight': '혜택 묶음 안 구분선', 'border-field': '입력 필드, 체크박스, 라디오', 'border-transparent': '사진 위 glass 테두리', 'border-transparent-sub': '사진 위 아주 옅은 테두리', 'border-accent': '강조 테두리, 포커스 링', 'border-critical': '오류 테두리', 'border-warning': '주의 테두리', 'border-success': '완료 테두리',
  'action-primary': '주요 버튼', 'action-primary-disabled': '비활성 버튼', 'action-secondary': '보조 버튼', 'action-accent': '혜택을 바로 적용하는 버튼', 'action-critical': '삭제 같은 위험한 행동', 'action-white': '사진 위 버튼',
  icon: '기본 아이콘', 'icon-sub': '보조 아이콘', 'icon-minimal': '가장 약한 아이콘, 장식용', 'icon-accent': '강조 아이콘', 'icon-critical': '오류, 찜한 하트', 'icon-warning': '주의 아이콘', 'icon-success': '완료 아이콘',
}

const ROLES: [string, string, string][] = [
  ['text', 'Text', '글자에 쓰는 색이에요. 흰 배경에서 disabled를 뺀 모든 글자 색이 4.5:1 이상이에요.'],
  ['surface', 'Surface', '바탕과 카드에 쓰는 색이에요.'],
  ['border', 'Border', '입력 요소 테두리는 border-field를 써요. 선택, 포커스 상태는 border-selected로 구분해요.'],
  ['action', 'Action', '누를 수 있는 요소의 바탕이에요. 위에 올리는 글자는 text-on이에요.'],
  ['icon', 'Icon', '의미를 전달하는 아이콘은 3:1 이상이에요.'],
]

const semantic = (family: string) => {
  const all = [...bySection('Semantic · text'), ...bySection('Semantic · surface'), ...bySection('Semantic · border'), ...bySection('Semantic · action / icon')]
  return all.filter((t) => (family === 'surface' ? t.name === 'bg' || t.name === 'overlay' || t.name.startsWith('surface') : t.name === family || t.name.startsWith(family + '-')))
}

const PAIRS: [string, string, number, string?][] = [
  ['text', 'surface', 4.5],
  ['text-sub', 'surface', 4.5],
  ['text-minimal', 'surface', 4.5],
  ['text-sub', 'surface-sub', 4.5],
  ['text-accent', 'surface', 4.5],
  ['text-accent', 'surface-accent-secondary', 4.5],
  ['text-on', 'surface-accent-primary', 4.5],
  ['text-critical', 'surface-critical-secondary', 4.5],
  ['text-warning', 'surface-warning-secondary', 4.5],
  ['text-success', 'surface-success-secondary', 4.5],
  ['text-on', 'surface-success-primary', 4.5],
  ['text-on', 'action-primary', 4.5],
  ['icon-minimal', 'surface', 3, '비텍스트 기준'],
  ['border-field', 'surface', 3, '장식 테두리. 선택 상태(border-selected)로 보완해요'],
]

export default function Color() {
  return (
    <>
      <Section id="overview" title="Overview" desc="모노톤을 기본으로 강조색 코발트를 쓰고, 상태 표시에는 red, amber, green을 써요. 모든 색은 OKLCH로 만들고 웹 접근성 대비 기준에 맞췄어요.">
        <Bullets
          items={[
            <>화면의 대부분은 gray예요. 코발트는 <b>할인 숫자와 혜택 뱃지</b>에만 써서, 색이 보이면 곧 혜택이라는 뜻이 되게 해요.</>,
            '혜택을 묶는 면은 색 대신 모노톤(highlight)으로 구분해요.',
            '색만으로 상태를 전하지 않아요. 적용됨, 미적용 같은 글자를 함께 써요.',
          ]}
        />
        <Sub id="oklch" title="만드는 방법" desc="OKLCH는 사람이 느끼는 밝기(L)와 채도(C), 색상(H)을 따로 다룰 수 있는 색 공간이에요. 같은 단계 번호면 계열이 달라도 흰 배경 대비가 같도록 단계마다 대비 목표를 정하고, 그 값에 맞는 L을 계열마다 찾았어요. 채도는 500 근처에서 가장 높고 양끝으로 갈수록 줄어들며, sRGB 범위를 넘지 않도록 잘랐어요." />
        <Table
          head={['단계', '흰 배경 대비 목표', '쓰임']}
          rows={[
            ['025 ~ 200', '1.04 ~ 1.42', '바탕, 상태를 옅게 깐 면(-secondary), 구분선'],
            ['300', '1.85', '입력 테두리, 비활성 글자'],
            ['400', '3.05', '아이콘, 테두리 (3:1, 비텍스트 기준)'],
            ['500', '4.6', '채운 면, 아이콘, 큰 글자 (4.5:1, 흰 글자 가능)'],
            ['600', '6.4', '본문 강조 글자 (옅은 바탕 위에서도 4.5:1 이상)'],
            ['700 ~ 950', '9.0 ~ 18.5', '강한 강조 글자 (7:1, AAA), 어두운 면'],
          ]}
        />
      </Section>

      <Section id="palette" title="Palette" desc="그레이와 같은 13단계예요. 상태 색 외에 orange, teal, violet, pink는 카테고리 구분, 차트, 일러스트처럼 의미 없이 색을 나눠야 할 때 써요. 숫자는 흰 배경과의 실제 대비예요.">
        {FAMILIES.map(([family, use]) => (
          <div key={family} className="d-block">
            <p style={{ display: 'flex', alignItems: 'baseline', gap: 10 }}>
              <b style={{ fontWeight: 600, color: 'var(--text)' }}>{family}</b>
              <span style={{ fontSize: 13, color: 'var(--text-minimal)' }}>{use}</span>
            </p>
            <div className="d-scrollx" style={{ marginTop: 8 }}>
            <div style={{ display: 'grid', gridTemplateColumns: `repeat(${family === 'gray' ? 14 : 13}, minmax(44px, 1fr))` }}>
              {(family === 'gray' ? ['white', ...STEPS] : STEPS).map((step) => {
                const value = resolve(`${family}-${step}`)
                return (
                  <div key={step} title={`${family}-${step} ${colorLabel(value)}`} style={{ background: value, color: inkOn(value), padding: '10px 4px 8px', textAlign: 'center', minWidth: 0, whiteSpace: 'nowrap' }}>
                    <span className="d-mono" style={{ display: 'block', fontSize: 11 }}>
                      {step}
                    </span>
                    <span className="d-mono" style={{ display: 'block', fontSize: 10, opacity: 0.72, marginTop: 14 }}>
                      {contrast(value, '#ffffff').toFixed(value === '#ffffff' ? 0 : 1)}
                    </span>
                  </div>
                )
              })}
            </div>
            </div>
          </div>
        ))}
        <Sub title="단계별 대비 목표" desc="모든 계열이 같은 단계에서 이 대비를 목표로 해요." />
        <div className="d-scrollx" style={{ marginTop: 12 }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(13, minmax(44px, 1fr))' }}>
          {STEPS.map((s) => (
            <div key={s} style={{ padding: '10px 2px', textAlign: 'center', minWidth: 0 }}>
              <span className="d-mono" style={{ display: 'block', fontSize: 11, color: 'var(--text-minimal)' }}>
                {s}
              </span>
              <span className="d-mono" style={{ display: 'block', fontSize: 11, color: 'var(--text)', marginTop: 6 }}>
                {TARGET[s]}
              </span>
            </div>
          ))}
        </div>
        </div>
        <Sub title="alpha" desc="사진 위에 올리는 glass 면과 어두운 막에 써요." />
        <Table
          head={['토큰', '값', '쓰임']}
          rows={bySection('Primitive · color')
            .filter((t) => t.name.startsWith('alpha'))
            .map((t) => [<code key="n">{t.name}</code>, <span key="v" className="d-val"><Swatch value={t.raw} /><span className="num">{colorLabel(t.raw)}</span></span>, t.name.includes('black') ? '어두운 막' : '사진 위 glass 면, 테두리, 글자'])}
        />
      </Section>

      <Section id="roles" title="Roles" desc="화면에서는 팔레트 색을 바로 쓰지 않고 역할 이름으로 써요. 계열은 text, surface, border, action, icon 다섯 가지예요.">
        {ROLES.map(([family, title, desc]) => (
          <div key={family}>
            <Sub id={`role-${family}`} title={title} desc={desc} />
            <Table
              head={['토큰', 'Primitive', '값', '쓰임']}
              rows={semantic(family).map((t) => {
                const value = resolve(t.name)
                return [<code key="n">{t.name}</code>, <span key="p" className="num">{chain(t.name)[1]}</span>, <span key="v" className="d-val"><Swatch value={value} /><span className="num">{colorLabel(value)}</span></span>, USE[t.name] ?? '']
              })}
            />
          </div>
        ))}
      </Section>

      <Section id="accessibility" title="접근성 조합" desc="자주 쓰는 글자와 바탕 조합의 대비예요. 본문은 4.5:1, 큰 글자와 아이콘, 입력 테두리는 3:1 이상이어야 해요. 값은 지금 토큰으로 계산한 결과예요.">
        <Table
          head={['조합', '미리보기', '대비', '기준']}
          rows={PAIRS.map(([fg, bg, min, note]) => {
            const f = resolve(fg)
            const b = resolve(bg)
            const ratio = contrast(f, b)
            const pass = ratio >= min
            return [
              <span key="n" className="num">{fg} on {bg}</span>,
              <span key="p" style={{ display: 'inline-flex', alignItems: 'center', height: 32, padding: '0 12px', borderRadius: 8, whiteSpace: 'nowrap', background: b, color: f, boxShadow: fg.startsWith('border') ? `inset 0 0 0 1.5px ${f}` : 'inset 0 0 0 1px rgba(0,0,0,0.06)', fontWeight: 500, fontSize: 13 }}>{fg.startsWith('border') ? <span style={{ color: 'var(--text-minimal)' }}>입력</span> : fg.startsWith('icon') ? '●' : '가나다 Aa'}</span>,
              <span key="r" className="num">{ratio.toFixed(2)} : 1</span>,
              <span key="s" className={`d-pill ${pass ? 'ok' : 'warn'}`}><i />{pass ? `${min}:1 통과` : `${min}:1 미달`}{note ? ` · ${note}` : ''}</span>,
            ]
          })}
        />
        <Callout>
          <span>
            <b>border-field는 3:1에 못 미쳐요.</b> gray-400(3.05:1)은 화면에서 너무 진하게 보여 한 단계 낮췄어요. 대신 선택과 포커스 상태를 border-selected(gray-900)로 확실히 구분해요.
          </span>
        </Callout>
      </Section>
    </>
  )
}
