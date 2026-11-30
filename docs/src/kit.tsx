/** 문서를 조립하는 블록들 */
import { useEffect, useState, type CSSProperties, type ReactNode } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { cx } from '../../src/lib/format'
import { Thumb } from './thumbs'
import { chain, colorLabel, getToken, isColor, resolve } from './tokens'

/* ── 글 ── */
export function Section({ id, title, desc, children }: { id: string; title: string; desc?: ReactNode; children?: ReactNode }) {
  return (
    <section className="d-section">
      <h2 id={id} className="d-h2">
        {title}
      </h2>
      {desc && <p className="d-p">{desc}</p>}
      {children}
    </section>
  )
}

export function Sub({ id, title, desc, children }: { id?: string; title: ReactNode; desc?: ReactNode; children?: ReactNode }) {
  return (
    <>
      <h3 id={id} className="d-h3">
        {title}
      </h3>
      {desc && <p className="d-p">{desc}</p>}
      {children}
    </>
  )
}

export const P = ({ children }: { children: ReactNode }) => <p className="d-p">{children}</p>

export function Bullets({ items }: { items: ReactNode[] }) {
  return (
    <ul className="d-list">
      {items.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ul>
  )
}

export function Callout({ children, tone }: { children: ReactNode; tone?: 'warn' }) {
  return <div className={cx('d-callout', tone)}>{children}</div>
}

/* ── 미리보기 무대 ── */
export interface StageProps {
  tone?: 'gray' | 'white' | 'image'
  /** 휴대폰 폭(390px) 틀 안에 보여줘요 */
  phone?: boolean | 'pad'
  col?: boolean
  flush?: boolean
  tall?: boolean
  /** 눌러도 반응하지 않게 해요 (화면 이동이 걸린 컴포넌트) */
  inert?: boolean
  minHeight?: number
  phoneHeight?: number
}

export function Stage({ children, tone = 'gray', phone, col, flush, tall, inert, minHeight, phoneHeight }: StageProps & { children: ReactNode }) {
  const body = phone ? (
    <div className={cx('d-phone', phone === 'pad' && 'pad', inert && 'd-inert')} style={phoneHeight ? { height: phoneHeight } : undefined}>
      {children}
    </div>
  ) : inert ? (
    <div className="d-inert d-row">{children}</div>
  ) : (
    children
  )
  return (
    <div
      className={cx('d-stage', tone !== 'gray' && tone, col && 'col', flush && 'flush', tall && 'tall')}
      style={{ minHeight, backgroundImage: tone === 'image' ? 'url(/images/hero.webp)' : undefined } as CSSProperties}
      // 미리보기 안의 링크는 문서 사이트를 이동시키지 않아요
      onClickCapture={(e) => {
        if ((e.target as HTMLElement).closest('a')) e.preventDefault()
      }}
    >
      {body}
    </div>
  )
}

export function Examples({ children, cols }: { children: ReactNode; cols?: 1 | 2 }) {
  return <div className={cx('d-examples', cols === 2 && 'c2', cols === 1 && 'c1')}>{children}</div>
}

export function Example({ label, children, ...stage }: StageProps & { label: string; children: ReactNode }) {
  return (
    <figure className="d-example">
      <Stage {...stage}>{children}</Stage>
      <figcaption>{label}</figcaption>
    </figure>
  )
}

/* ── 표 ── */
export function Table({ head, rows, wrap }: { head: string[]; rows: ReactNode[][]; wrap?: boolean }) {
  return (
    <div className="d-tablewrap">
      <table className={cx('d-table', wrap && 'wrap')}>
        <thead>
          <tr>
            {head.map((h) => (
              <th key={h}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i}>
              {row.map((cell, j) => (
                <td key={j}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export function Swatch({ value, size = 20 }: { value: string; size?: number }) {
  const alpha = /rgba/.test(value)
  return (
    <span className={cx('d-swatch', alpha && 'd-checker')} style={{ width: size, height: size }}>
      <span style={{ display: 'block', width: '100%', height: '100%', borderRadius: 'inherit', background: value }} />
    </span>
  )
}

/** 토큰의 실제 값. 색이면 견본과 함께 보여줘요 */
export function Value({ name }: { name: string }) {
  const value = resolve(name)
  if (isColor(value)) {
    return (
      <span className="d-val">
        <Swatch value={value} />
        <span className="num">{colorLabel(value)}</span>
      </span>
    )
  }
  return <span className="num">{value.length > 44 ? value.slice(0, 42) + '…' : value}</span>
}

/** 토큰이 가리키는 순서: a → b → c */
export function Chain({ name, from = 1 }: { name: string; from?: number }) {
  const c = chain(name).slice(from)
  if (c.length === 0) return <span className="num">—</span>
  return (
    <span className="d-chain">
      {c.map((n, i) => (
        <span key={n} className="d-chain">
          {i > 0 && <span className="arrow">→</span>}
          <code>{n}</code>
        </span>
      ))}
    </span>
  )
}

/** 컴포넌트 토큰 표 (Specification) */
export function TokenTable({ names, usage }: { names: string[]; usage?: Record<string, string> }) {
  const known = names.filter((n) => getToken(n))
  return (
    <Table
      head={usage ? ['토큰', '연결', '값', '쓰임'] : ['토큰', '연결', '값']}
      rows={known.map((n) => {
        const row: ReactNode[] = [<code key="n">{n}</code>, <Chain key="c" name={n} />, <Value key="v" name={n} />]
        if (usage) row.push(usage[n] ?? '')
        return row
      })}
    />
  )
}

/* ── 코드 ── */
export function Code({ children }: { children: string }) {
  const [copied, setCopied] = useState(false)
  return (
    <div className="d-code">
      <pre>{children.trim()}</pre>
      <button
        type="button"
        onClick={() => {
          navigator.clipboard?.writeText(children.trim()).then(() => {
            setCopied(true)
            setTimeout(() => setCopied(false), 1400)
          })
        }}
      >
        {copied ? '복사했어요' : '복사'}
      </button>
    </div>
  )
}

/* ── 목록 카드 ── */
export function DocCard({ to, thumb, title, desc, badge }: { to: string; thumb: string; title: string; desc: string; badge?: ReactNode }) {
  return (
    <Link to={to} className="d-card">
      <Thumb id={thumb} />
      <div>
        <h3>
          {title}
          {badge}
        </h3>
        <p>{desc}</p>
      </div>
    </Link>
  )
}

/* ── 문서 한 장 ── */
interface TocItem {
  id: string
  title: string
  sub: boolean
}

export function DocPage({
  overline,
  title,
  lead,
  meta,
  hero,
  children,
  prev,
  next,
}: {
  overline: string
  title: string
  lead: ReactNode
  meta?: ReactNode
  hero?: ReactNode
  children: ReactNode
  prev?: { to: string; name: string }
  next?: { to: string; name: string }
}) {
  const { pathname } = useLocation()
  const [toc, setToc] = useState<TocItem[]>([])
  const [active, setActive] = useState('')

  useEffect(() => {
    const heads = [...document.querySelectorAll<HTMLElement>('.d-article h2[id], .d-article h3[id]')]
    setToc(heads.map((h) => ({ id: h.id, title: h.dataset.toc ?? h.textContent ?? '', sub: h.tagName === 'H3' })))
    const onScroll = () => {
      let cur = heads[0]?.id ?? ''
      for (const h of heads) if (h.getBoundingClientRect().top <= 120) cur = h.id
      setActive(cur)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [pathname])

  useEffect(() => {
    document.title = `${title} · LOOPFIT Design System`
  }, [title])

  return (
    <div className="d-main">
      <article className="d-article">
        <header>
          <p className="d-over">{overline}</p>
          <h1 className="d-h1">{title}</h1>
          <p className="d-lead">{lead}</p>
          {meta && <div className="d-meta">{meta}</div>}
          {hero && <div className="d-hero">{hero}</div>}
        </header>
        {children}
        {(prev || next) && (
          <nav className="d-pager" aria-label="이전, 다음 문서">
            {prev ? (
              <Link to={prev.to}>
                <span>이전 문서</span>
                <b>{prev.name}</b>
              </Link>
            ) : (
              <span />
            )}
            {next && (
              <Link to={next.to} className="next">
                <span>다음 문서</span>
                <b>{next.name}</b>
              </Link>
            )}
          </nav>
        )}
      </article>
      <aside className="d-toc" aria-label="이 문서의 목차">
        {toc.length > 0 && (
          <>
            <p>ON THIS PAGE</p>
            {toc.map((t) => (
              <a key={t.id} href={`#${t.id}`} className={cx(t.sub && 'sub', active === t.id && 'on')}>
                {t.title}
              </a>
            ))}
          </>
        )}
      </aside>
    </div>
  )
}

export const Pill = ({ children, tone, href }: { children: ReactNode; tone?: 'warn' | 'ok'; href?: string }) =>
  href ? (
    <a className={cx('d-pill', tone)} href={href} target="_blank" rel="noreferrer">
      {children} ↗
    </a>
  ) : (
    <span className={cx('d-pill', tone)}>
      {tone && <i />}
      {children}
    </span>
  )
