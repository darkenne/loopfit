import { useEffect, useState, type ReactNode } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { cx } from '../../src/lib/format'
import { COMPONENTS } from './components/registry'
import { CATEGORIES, FIGMA_FILE, FOUNDATIONS } from './nav'

const TOP = [
  { to: '/', label: 'Get Started', end: true },
  { to: '/foundations', label: 'Foundations' },
  { to: '/components', label: 'Components' },
]

function Sidebar({ open }: { open: boolean }) {
  const { pathname } = useLocation()
  const inComponents = pathname.startsWith('/components')
  return (
    <nav className={cx('d-side', open && 'open')} aria-label="문서 목록">
      <div className="d-side-nav">
        {TOP.map((t) => (
          <NavLink key={t.to} to={t.to} end={t.end} className={({ isActive }) => cx(isActive && 'on')}>
            {t.label}
          </NavLink>
        ))}
      </div>
      {inComponents ? (
        <>
          <NavLink to="/components" end className={({ isActive }) => cx(isActive && 'on')}>
            Overview
          </NavLink>
          {CATEGORIES.map((cat) => (
            <div key={cat}>
              <h6>{cat}</h6>
              {COMPONENTS.filter((c) => c.category === cat).map((c) => (
                <NavLink key={c.id} to={`/components/${c.id}`} className={({ isActive }) => cx(isActive && 'on')}>
                  {c.name}
                </NavLink>
              ))}
            </div>
          ))}
        </>
      ) : (
        <>
          <NavLink to="/foundations" end className={({ isActive }) => cx(isActive && 'on')}>
            Overview
          </NavLink>
          <h6>Foundations</h6>
          {FOUNDATIONS.map((f) => (
            <NavLink key={f.id} to={`/foundations/${f.id}`} className={({ isActive }) => cx(isActive && 'on')}>
              {f.name}
            </NavLink>
          ))}
        </>
      )}
    </nav>
  )
}

export function Shell({ children }: { children: ReactNode }) {
  const { pathname, hash } = useLocation()
  const [open, setOpen] = useState(false)
  const home = pathname === '/'

  useEffect(() => {
    setOpen(false)
    if (hash) {
      // 다른 문서에서 #위치로 들어왔을 때
      requestAnimationFrame(() => document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView())
    } else {
      // 문서를 옮길 때는 부드럽게 올라가지 않고 바로 맨 위에서 시작해요
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
  }, [pathname, hash])

  return (
    <>
      <header className="d-header">
        <div className="d-header-in">
          <Link to="/" className="d-logo">
            LOOPFIT® <small>DESIGN SYSTEM</small>
          </Link>
          <nav className="d-nav" aria-label="주요 메뉴">
            {TOP.map((t) => (
              <NavLink key={t.to} to={t.to} end={t.end} className={({ isActive }) => cx(isActive && 'on')}>
                {t.label}
              </NavLink>
            ))}
          </nav>
          <div className="d-header-links">
            <a className="d-ext" href={`${FIGMA_FILE}?node-id=698-2`} target="_blank" rel="noreferrer">
              Figma ↗
            </a>
            <button type="button" className="d-menu" aria-label="문서 목록 열기" aria-expanded={open} onClick={() => setOpen(!open)}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d={open ? 'M6 6L18 18M18 6L6 18' : 'M3 12H21M3 6H21M3 18H21'} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            </button>
          </div>
        </div>
      </header>
      <div className={cx('d-body', home && 'full')}>
        {/* 홈에서는 좁은 화면의 메뉴로만 쓰여요 */}
        {(!home || open) && <Sidebar open={open} />}
        {children}
      </div>
      <footer className="d-footer">LOOPFIT Design System · 사용자 인터페이스 수업 프로젝트 · 실제 브랜드가 아니에요</footer>
    </>
  )
}
