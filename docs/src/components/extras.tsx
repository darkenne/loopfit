/**
 * Figma에는 컴포넌트로 있지만 쇼핑몰 코드에서는 화면 안에 바로 그렸거나 아직 쓰지 않는 것들이에요.
 * 문서에서 보여주려고 같은 토큰으로 간단히 그렸어요.
 */
import type { ReactNode } from 'react'
import { Icon } from '../../../src/components/Icon'
import { RadioMark } from '../../../src/components/ui'
import { cx } from '../../../src/lib/format'

export function DocCheckbox({ checked, indeterminate, disabled }: { checked?: boolean; indeterminate?: boolean; disabled?: boolean }) {
  const on = checked || indeterminate
  return <span className={cx('x-check', on && 'on', disabled && 'off')}>{indeterminate ? <i /> : checked ? <Icon name="check" size={14} /> : null}</span>
}

export function SegmentedControl({ labels, selected, onChange }: { labels: [string, string]; selected: 0 | 1; onChange?: (i: 0 | 1) => void }) {
  return (
    <div className="x-seg">
      {labels.map((label, i) => (
        <button key={label} type="button" aria-pressed={selected === i} className="t-subtitle-md" onClick={() => onChange?.(i as 0 | 1)}>
          {label}
        </button>
      ))}
    </div>
  )
}

export function ScaleOption({ options, selected }: { options: string[]; selected: number }) {
  return (
    <div className="x-scale">
      {options.map((o, i) => (
        <span key={o} className={cx(i === selected ? 't-subtitle-sm on' : 't-body-xs')}>
          {o}
        </span>
      ))}
    </div>
  )
}

export function RadioListItem({ label, description, value, selected, divider = true, onSelect }: { label: string; description?: string; value?: string; selected?: boolean; divider?: boolean; onSelect?: () => void }) {
  return (
    <button type="button" role="radio" aria-checked={!!selected} className={cx('x-rli', divider && 'divider')} onClick={onSelect}>
      <RadioMark selected={!!selected} />
      <span>
        <span className="t-subtitle-md c-text">{label}</span>
        {description && <span className="t-body-xs c-minimal">{description}</span>}
      </span>
      {value && <span className="t-body-md c-sub">{value}</span>}
    </button>
  )
}

export const RadioList = ({ children }: { children: ReactNode }) => (
  <div className="x-list" role="radiogroup">
    {children}
  </div>
)

export function CategoryItem({ label, image }: { label: string; image: string }) {
  return (
    <span className="x-cat t-body-xs">
      <img src={image} alt="" />
      {label}
    </span>
  )
}

export function ThresholdProgress({ title, current, remain, percent }: { title: string; current: string; remain: string; percent: number }) {
  return (
    <div className="x-threshold">
      <p className="t-subtitle-md c-text">{title}</p>
      <div className="x-track">
        <i style={{ width: `${percent}%` }} />
      </div>
      <p className="x-between t-body-xs">
        <span className="c-sub">{current}</span>
        <span className="c-accent">{remain}</span>
      </p>
    </div>
  )
}

export function StatusBar() {
  return (
    <div className="x-status">
      9:41
      <span>
        <svg width="18" height="12" viewBox="0 0 18 12" fill="currentColor" aria-hidden="true">
          <rect x="0" y="8" width="3" height="4" rx="1" />
          <rect x="5" y="5.5" width="3" height="6.5" rx="1" />
          <rect x="10" y="3" width="3" height="9" rx="1" />
          <rect x="15" y="0" width="3" height="12" rx="1" />
        </svg>
        <svg width="16" height="12" viewBox="0 0 16 12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
          <path d="M1.5 4.2C5.2 0.9 10.8 0.9 14.5 4.2M4 7C6.3 5 9.7 5 12 7" />
          <circle cx="8" cy="10" r="1.1" fill="currentColor" stroke="none" />
        </svg>
        <svg width="27" height="13" viewBox="0 0 27 13" fill="none" aria-hidden="true">
          <rect x="0.5" y="0.5" width="22" height="12" rx="3.5" stroke="currentColor" opacity="0.4" />
          <rect x="2" y="2" width="19" height="9" rx="2" fill="currentColor" />
          <rect x="24" y="4" width="2.5" height="5" rx="1.2" fill="currentColor" opacity="0.4" />
        </svg>
      </span>
    </div>
  )
}

export function Tabs({ items, active, onChange }: { items: string[]; active: number; onChange?: (i: number) => void }) {
  return (
    <div className="x-tabs" role="tablist">
      {items.map((item, i) => (
        <button key={item} type="button" role="tab" aria-selected={i === active} className={i === active ? 't-subtitle-md' : 't-body-md'} onClick={() => onChange?.(i)}>
          {item}
        </button>
      ))}
      <i style={{ width: `${100 / items.length}%`, transform: `translateX(${active * 100}%)` }} />
    </div>
  )
}

export function SheetHeader({ title }: { title: string }) {
  return (
    <div className="x-sheethead">
      <i />
      <h4 className="t-heading-md">{title}</h4>
    </div>
  )
}

/** Figma Price: 할인율 + 판매가 + 정가 (한 줄, 정가는 옅은 색) */
export function DocPrice({ rate, amount, original, size = 'medium' }: { rate?: string; amount: string; original?: string; size?: 'large' | 'medium' | 'small' }) {
  const cls = size === 'large' ? 't-price-lg' : size === 'medium' ? 't-price-md' : 't-price-sm'
  return (
    <span className="x-price">
      {rate && <em className={cls}>{rate}</em>}
      <b className={cls}>{amount}</b>
      {original && <i className={size === 'large' ? 't-body-md' : 't-body-xs'}>{original}</i>}
    </span>
  )
}
