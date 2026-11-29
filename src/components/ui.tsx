import type { ButtonHTMLAttributes, InputHTMLAttributes, ReactNode } from 'react'
import { cx, won } from '../lib/format'
import { Icon } from './Icon'
import s from './ui.module.css'

/* ── Button ── */
type ButtonVariant = 'primary' | 'secondary' | 'accent' | 'ghost' | 'white' | 'tonal'
type ButtonSize = 'large' | 'medium' | 'small'
interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  size?: ButtonSize
  rounded?: boolean
  trailing?: boolean
  block?: boolean
  grow?: boolean
}
const BUTTON_TEXT: Record<ButtonSize, string> = { large: 't-subtitle-lg', medium: 't-subtitle-md', small: 't-subtitle-sm' }

export function Button({ variant = 'primary', size = 'large', rounded, trailing, block, grow, className, children, ...rest }: ButtonProps) {
  return (
    <button
      type="button"
      className={cx(s.button, s[variant], s[size], BUTTON_TEXT[size], rounded && s.rounded, block && s.block, grow && s.grow, className)}
      {...rest}
    >
      {children}
      {trailing && <Icon name="chevron-right" size={size === 'small' ? 14 : 16} />}
    </button>
  )
}

/* ── Tag ── */
export type TagVariant = 'neutral' | 'inverse' | 'accentTonal' | 'accent' | 'outline' | 'successTonal' | 'warningTonal' | 'criticalTonal'
export function Tag({ variant = 'neutral', size = 'medium', children }: { variant?: TagVariant; size?: 'medium' | 'small'; children: ReactNode }) {
  return <span className={cx(s.tag, s[`tag-${variant}`], size === 'small' ? s.tagSmall : s.tagMedium, 't-subtitle-xs')}>{children}</span>
}

/* ── Chip ── */
export function Chip({ selected, children, onClick }: { selected?: boolean; children: ReactNode; onClick?: () => void }) {
  return (
    <button type="button" aria-pressed={selected} onClick={onClick} className={cx(s.chip, selected && s.chipSelected, selected ? 't-subtitle-sm' : 't-body-sm')}>
      {children}
    </button>
  )
}

/* ── Checkbox / Radio (표시용 마크. 감싸는 요소가 버튼 역할을 해요) ── */
export function CheckboxMark({ checked }: { checked: boolean }) {
  return (
    <span className={cx(s.checkbox, checked && s.checkboxChecked)}>
      <Icon name="check" size={14} strokeWidth={2.6} />
    </span>
  )
}

export function Checkbox({ checked, onChange, label }: { checked: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <button type="button" role="checkbox" aria-checked={checked} aria-label={label} onClick={() => onChange(!checked)} style={{ display: 'inline-flex' }}>
      <CheckboxMark checked={checked} />
    </button>
  )
}

export function RadioMark({ selected }: { selected: boolean }) {
  return <span className={cx(s.radio, selected && s.radioSelected)} />
}

export function CheckboxField({ checked, onChange, label, description }: { checked: boolean; onChange: (v: boolean) => void; label: string; description?: string }) {
  return (
    <button type="button" role="checkbox" aria-checked={checked} onClick={() => onChange(!checked)} className={s.checkboxField}>
      <CheckboxMark checked={checked} />
      <span className={s.v}>
        <span className="t-subtitle-md c-text">{label}</span>
        {description && <span className="t-body-xs c-sub">{description}</span>}
      </span>
    </button>
  )
}

/* ── Select / TextField / Textarea ── */
export function Select({ value, options, onChange, hint, label }: { value: string; options: string[]; onChange: (v: string) => void; hint?: string; label: string }) {
  return (
    <div className={s.field}>
      <span className={s.fieldContent}>
        <span className="t-body-md c-text">{value}</span>
        {hint && <span className="t-body-xs c-minimal">{hint}</span>}
      </span>
      <Icon name="chevron-down" size={16} className={s.selectIcon} />
      <select className={s.nativeSelect} aria-label={label} value={value} onChange={(e) => onChange(e.target.value)}>
        {options.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
    </div>
  )
}

export function TextField({ className, ...rest }: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className={cx(s.field, className)}>
      <input className={cx(s.input, 't-body-md')} {...rest} />
    </label>
  )
}

export function Textarea({ value, onChange, placeholder, max = 500, label }: { value: string; onChange: (v: string) => void; placeholder?: string; max?: number; label: string }) {
  return (
    <label className={s.textarea}>
      <textarea className="t-body-md" aria-label={label} value={value} maxLength={max} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} />
      <span className={cx(s.counter, 't-body-xs')}>
        {value.length} / {max}
      </span>
    </label>
  )
}

/* ── QuantityStepper ── */
export function QuantityStepper({ value, onChange, min = 1, max = 9 }: { value: number; onChange: (v: number) => void; min?: number; max?: number }) {
  return (
    <div className={s.stepper}>
      <button type="button" className="t-subtitle-lg" aria-label="수량 줄이기" disabled={value <= min} onClick={() => onChange(value - 1)}>
        −
      </button>
      <output className="t-subtitle-md" aria-label="수량">
        <span key={value} className={s.stepValue}>
          {value}
        </span>
      </output>
      <button type="button" className="t-subtitle-lg" aria-label="수량 늘리기" disabled={value >= max} onClick={() => onChange(value + 1)}>
        +
      </button>
    </div>
  )
}

/* ── Swatch / SizeOption ── */
export function Swatch({ color, name, selected, onClick }: { color: string; name: string; selected?: boolean; onClick?: () => void }) {
  return (
    <button type="button" aria-label={name} aria-pressed={selected} onClick={onClick} className={cx(s.swatch, selected && s.swatchSelected)}>
      <i style={{ background: color }} />
    </button>
  )
}

export function SizeOption({ selected, disabled, children, onClick }: { selected?: boolean; disabled?: boolean; children: ReactNode; onClick?: () => void }) {
  return (
    <button type="button" aria-pressed={selected} disabled={disabled} onClick={onClick} className={cx(s.sizeOption, selected && s.sizeSelected, 't-subtitle-md')}>
      {children}
    </button>
  )
}

/* ── InlineNotice / SectionGap ── */
export function InlineNotice({ children, icon = true }: { children: ReactNode; icon?: boolean }) {
  return (
    <p className={cx(s.inlineNotice, 't-body-xs')}>
      {icon && <Icon name="check" size={14} strokeWidth={2.4} />}
      <span>{children}</span>
    </p>
  )
}

export const SectionGap = () => <div className={s.sectionGap} role="presentation" />

/* ── SectionHeader ── */
export function SectionHeader({ title, subtitle, link, variant = 'default', right }: { title: string; subtitle?: string; link?: string; variant?: 'default' | 'overline'; right?: ReactNode }) {
  return (
    <div className={s.sectionHeader}>
      <div className={s.sectionTitles}>
        <h2 className={cx(variant === 'overline' ? 't-overline-lg' : 't-heading-sm', 'c-text')}>{title}</h2>
        {subtitle && <p className="t-body-xs c-sub">{subtitle}</p>}
      </div>
      {link && <span className={cx(s.sectionLink, 't-overline-md')}>{link}</span>}
      {right}
    </div>
  )
}

/* ── TextLink ── */
export function TextLink({ children, tone = 'default', onClick }: { children: ReactNode; tone?: 'default' | 'onImage'; onClick?: () => void }) {
  return (
    <button type="button" onClick={onClick} className={cx(s.textLink, tone === 'onImage' && s.textLinkOnImage, 't-subtitle-sm')}>
      {children}
      <Icon name="chevron-right" size={14} />
    </button>
  )
}

/* ── Badge / PageIndicator ── */
export const Badge = ({ count, bump }: { count: number; bump?: boolean }) => <span className={cx(s.badge, bump && s.badgeBump, 't-body-2xs')}>{count > 99 ? '99+' : count}</span>
export const PageIndicator = ({ children }: { children: ReactNode }) => <span className={cx(s.pageIndicator, 't-overline-sm')}>{children}</span>

/* ── ExpandToggle ── */
export function ExpandToggle({ expanded, label, onClick }: { expanded: boolean; label: string; onClick: () => void }) {
  return (
    <button type="button" aria-expanded={expanded} onClick={onClick} className={cx(s.expandToggle, 't-subtitle-sm')}>
      {label}
      <Icon name="chevron-down" size={16} className={cx(s.flip, expanded && s.flipped)} />
    </button>
  )
}

/* ── SummaryRow / Price ── */
export function SummaryRow({ label, value, variant = 'default', tag, valueClass }: { label: string; value: ReactNode; variant?: 'default' | 'total'; tag?: ReactNode; valueClass?: string }) {
  const total = variant === 'total'
  return (
    <div className={s.summaryRow}>
      <span className={s.summaryLabel}>
        <span className={total ? 't-heading-sm c-text' : 't-body-md c-sub'}>{label}</span>
        {tag}
      </span>
      <span className={cx(total ? 't-price-lg' : 't-body-md-strong', valueClass ?? 'c-text')}>{value}</span>
    </div>
  )
}

export function Price({ amount, rate, size = 'sm' }: { amount: number; rate?: number; size?: 'sm' | 'md' | 'lg' }) {
  return (
    <span className={cx(s.price, `t-price-${size}`)}>
      {!!rate && <span className={s.priceRate}>{rate}%</span>}
      <span className={s.priceAmount}>{won(amount)}</span>
    </span>
  )
}
