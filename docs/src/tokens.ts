/**
 * src/styles/tokens.css를 그대로 읽어서 문서에 쓸 데이터로 바꿔요.
 * 토큰을 고치면 문서의 표와 색 견본도 같이 바뀌어요.
 */
import css from '../../src/styles/tokens.css?raw'

export type Layer = 'Primitive' | 'Semantic' | 'Component' | 'Motion' | 'Effect'

export interface Token {
  name: string
  /** tokens.css에 적힌 값 (var(--x) 또는 실제 값) */
  raw: string
  layer: Layer
  /** tokens.css의 구역 이름. 예: "Semantic · surface" */
  section: string
}

const list: Token[] = []
let section = ''
for (const line of css.split('\n')) {
  const head = line.match(/\/\*\s*─+\s*(.+?)\s*─+\s*\*\//)
  if (head) {
    section = head[1]
    continue
  }
  const m = line.match(/^\s*--([\w-]+):\s*(.+?);\s*$/)
  if (!m) continue
  const layer: Layer = section.startsWith('Primitive') ? 'Primitive' : section.startsWith('Semantic') ? 'Semantic' : section.startsWith('Component') ? 'Component' : section.startsWith('Motion') ? 'Motion' : 'Effect'
  list.push({ name: m[1], raw: m[2], layer, section })
}

export const TOKENS = list
const map = new Map(list.map((t) => [t.name, t]))
export const getToken = (name: string) => map.get(name)

const ref = (raw: string) => raw.match(/^var\(--([\w-]+)\)$/)?.[1]

/** 토큰이 가리키는 순서. 예: button-primary-surface → action-primary → gray-900 */
export function chain(name: string): string[] {
  const out = [name]
  let cur = map.get(name)
  while (cur) {
    const next = ref(cur.raw)
    if (!next) break
    out.push(next)
    cur = map.get(next)
  }
  return out
}

/** 끝까지 따라간 실제 값 */
export function resolve(name: string): string {
  const c = chain(name)
  const last = c[c.length - 1]
  return map.get(last)?.raw ?? ''
}

export const bySection = (keyword: string) => list.filter((t) => t.section.includes(keyword))
export const byPrefix = (prefix: string, layer?: Layer) => list.filter((t) => t.name.startsWith(prefix) && (!layer || t.layer === layer))

export const isColor = (value: string) => /^#|^rgba?\(/.test(value)
export const px = (name: string) => resolve(name)

/* ── 색 계산 ── */
function rgb(value: string): [number, number, number, number] | null {
  const hex = value.match(/^#([0-9a-f]{6})$/i)
  if (hex) {
    const n = parseInt(hex[1], 16)
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255, 1]
  }
  const fn = value.match(/^rgba?\(([^)]+)\)$/)
  if (fn) {
    const [r, g, b, a = '1'] = fn[1].split(',').map((x) => x.trim())
    return [Number(r), Number(g), Number(b), Number(a)]
  }
  return null
}

/** 색 토큰을 읽기 좋은 값으로. #FFFFFF 85% 처럼 보여줘요 */
export function colorLabel(value: string): string {
  const c = rgb(value)
  if (!c) return value
  const hex = '#' + c.slice(0, 3).map((x) => x.toString(16).padStart(2, '0')).join('').toUpperCase()
  return c[3] < 1 ? `${hex} ${Math.round(c[3] * 100)}%` : hex
}

function luminance(value: string, over = '#ffffff'): number {
  const c = rgb(value)
  const bg = rgb(over) ?? [255, 255, 255, 1]
  if (!c) return 1
  // 반투명 색은 바탕 위에 얹은 색으로 계산해요
  const mix = c.slice(0, 3).map((x, i) => x * c[3] + bg[i] * (1 - c[3]))
  const [r, g, b] = mix.map((x) => {
    const s = x / 255
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4)
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

/** WCAG 대비 (1 ~ 21) */
export function contrast(fg: string, bg: string): number {
  const a = luminance(fg, bg)
  const b = luminance(bg)
  const [hi, lo] = a > b ? [a, b] : [b, a]
  return (hi + 0.05) / (lo + 0.05)
}

/** 색 위에 올릴 글자색 (밝은 색이면 검정) */
export const inkOn = (value: string) => (luminance(value) > 0.4 ? '#222222' : '#ffffff')
