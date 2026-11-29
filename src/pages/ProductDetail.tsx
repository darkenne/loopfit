import { useEffect, useRef, useState } from 'react'
import { Reveal } from '../components/motion'
import { Button, InlineNotice, SectionGap, Tag } from '../components/ui'
import type { Product } from '../data/products'
import { cx } from '../lib/format'
import s from './Product.module.css'

const POINTS = [
  ['4방향 스트레치', '앉고, 뻗고, 비틀어도 당김 없이 따라 움직여요'],
  ['빠른 건조', '땀이 나도 금방 말라 오래 입어도 쾌적해요'],
  ['봉제선 최소화', '피부에 닿는 안쪽 봉제선을 줄여 쓸림이 적어요'],
]

const FABRIC: [string, string[], number][] = [
  ['두께', ['얇음', '보통', '도톰'], 1],
  ['신축성', ['적음', '보통', '좋음'], 2],
  ['비침', ['없음', '약간', '있음'], 0],
  ['촉감', ['부드러움', '보통', '탄탄'], 0],
]

const SIZE_TABLE = [
  ['XS', '58-62', '82-86', '76-80'],
  ['S', '62-66', '86-90', '80-84'],
  ['M', '66-70', '90-94', '84-88'],
  ['L', '70-74', '94-98', '88-92'],
  ['XL', '74-78', '98-102', '92-96'],
]

const BARS: [string, number][] = [
  ['사이즈 · 정사이즈예요', 82],
  ['두께 · 적당해요', 76],
  ['착용감 · 편안해요', 91],
]

const REVIEWS = [
  { stars: '★★★★★', meta: '165cm · 평소 S · S 구매', text: '필라테스할 때 입으려고 샀는데 출근할 때도 입게 돼요. 허리가 말려 내려가지 않아서 좋아요.', image: '/images/set.webp' },
  { stars: '★★★★☆', meta: '160cm · 평소 S · S 구매', text: '원단이 생각보다 도톰하고 비치지 않아요. 브라탑 패드도 탈부착돼서 편해요.', image: '/images/lifestyle.webp' },
]

const QNA = [
  {
    status: '답변 완료',
    type: '사이즈',
    q: 'Q. 평소 S 입는데 160cm면 레깅스 길이가 길까요?',
    by: 'kim*** · 2026.11.10',
    a: '안녕하세요, LOOPFIT입니다. 160cm 기준으로 발목 위에 살짝 주름이 잡히는 길이예요. 평소 S를 입으시면 S를 추천드려요.',
  },
  { status: '답변 완료', type: '상품', q: 'Q. 브라탑 패드는 빼고 입을 수 있나요?', by: 'lee*** · 2026.11.08' },
  { status: '답변 대기', type: '재입고', q: 'Q. 비밀글이에요', by: 'park*** · 2026.11.12', secret: true },
]

const TABS = [
  { id: 'detail', label: '상세정보' },
  { id: 'size', label: '사이즈' },
  { id: 'reviews', label: '리뷰' },
  { id: 'qna', label: '문의' },
]

export function ProductDetail({ product, onInquiry }: { product: Product; onInquiry: () => void }) {
  const [tab, setTab] = useState('detail')
  const editorial = !!product.hasEditorial
  const hasSizeTable = product.sizes.length > 1
  const tabs = TABS.filter((t) => t.id !== 'size' || hasSizeTable)
  const tabIndex = Math.max(0, tabs.findIndex((t) => t.id === tab))
  const jumping = useRef(0)
  const go = (id: string) => {
    setTab(id)
    // 눌러서 이동하는 동안에는 스크롤 위치로 탭을 바꾸지 않아요
    jumping.current = Date.now() + 900
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  // 스크롤 위치에 맞춰 탭 표시가 따라가요
  useEffect(() => {
    const ids = TABS.map((t) => t.id)
    let raf = 0
    const sync = () => {
      raf = 0
      if (Date.now() < jumping.current) return
      let current = ids[0]
      for (const id of ids) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= 120) current = id
      }
      // 맨 아래까지 내리면 마지막 탭이에요
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) current = ids[ids.length - 1]
      setTab(current)
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(sync)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <section>
      <div className={s.tabs} role="tablist">
        {tabs.map((t) => (
          <button key={t.id} type="button" role="tab" aria-selected={tab === t.id} className={cx(s.tab, tab === t.id && s.tabActive, tab === t.id ? 't-subtitle-md' : 't-body-md')} onClick={() => go(t.id)}>
            {t.id === 'reviews' ? `리뷰 ${product.reviews.toLocaleString('ko-KR')}` : t.label}
          </button>
        ))}
        <i className={s.tabIndicator} style={{ width: `${100 / tabs.length}%`, transform: `translateX(${tabIndex * 100}%)` }} />
      </div>

      <Reveal id="detail" className={s.block}>
        <div className={s.header}>
          <p className="t-overline-md c-minimal">{editorial ? 'AIRY SET' : 'LOOPFIT ESSENTIAL'}</p>
          <h2 className="t-heading-xl c-text">{editorial ? '가볍게, 오래 입는\n일상 운동복 세트' : product.name}</h2>
          <p className="t-body-md c-sub">
            {editorial
              ? '요가, 필라테스부터 출근길까지. 몸에 닿는 느낌은 가볍고, 하루 종일 입어도 편안하도록 원단과 마감을 다시 설계했어요.'
              : '매일 손이 가는 기본템이에요. 가볍고 편안한 착용감에 집중해서 만들었어요.'}
          </p>
        </div>
      </Reveal>
      <Reveal className={s.fullWrap}>
        <img className={s.fullImage} style={{ aspectRatio: '390 / 312' }} src={editorial ? '/images/lifestyle.webp' : product.image} alt="" loading="lazy" />
      </Reveal>

      {editorial && (
        <>
          <div className={cx(s.block, s.blockTight)}>
            <Reveal as="p" className="t-overline-md c-minimal">
              POINT
            </Reveal>
            <Reveal as="ol" stagger>
              {POINTS.map(([title, desc], i) => (
                <li key={title} className={s.point}>
                  <span className="t-overline-lg c-minimal">0{i + 1}</span>
                  <div>
                    <h3 className="t-heading-sm c-text">{title}</h3>
                    <p className="t-body-md c-sub">{desc}</p>
                  </div>
                </li>
              ))}
            </Reveal>
          </div>
          <Reveal className={s.fullWrap}>
            <img className={s.fullImage} style={{ aspectRatio: '390 / 260' }} src="/images/fabric.webp" alt="" loading="lazy" />
          </Reveal>

          <Reveal className={s.block}>
            <div className={s.header}>
              <p className="t-overline-md c-minimal">FABRIC</p>
              <h2 className="t-heading-md c-text">부드러운 매트 원단</h2>
              <p className="t-body-md c-sub">나일론 75% · 스판덱스 25%</p>
            </div>
            <div className={s.body}>
              <div className={s.spec}>
                {FABRIC.map(([label, opts, on]) => (
                  <div key={label} className={s.specRow}>
                    <span className="t-body-sm-strong c-text">{label}</span>
                    <span className={s.scale}>
                      {opts.map((o, i) => (
                        <span key={o} className={cx('t-body-xs', i === on && s.on)}>
                          {o}
                        </span>
                      ))}
                    </span>
                  </div>
                ))}
              </div>
              <p className="t-body-xs c-minimal">찬물 단독 손세탁, 건조기 사용은 피해 주세요</p>
            </div>
          </Reveal>

          <div className={s.block}>
            <Reveal className={s.header}>
              <p className="t-overline-md c-minimal">COLOR</p>
              <h2 className="t-heading-md c-text">{product.colors.length}가지 컬러</h2>
            </Reveal>
            <div className={cx(s.body, s.bodyLoose)}>
              <Reveal stagger className={s.colorPhotos}>
                {product.colors.map((c) => (
                  <figure key={c.name} className={s.colorPhoto}>
                    <img src={c.image} alt={`${c.name} 착용 사진`} loading="lazy" />
                    <figcaption className={cx(s.caption, 't-body-sm c-text')}>
                      <i className={s.dot} style={{ background: c.hex }} />
                      {c.name}
                    </figcaption>
                  </figure>
                ))}
              </Reveal>
              <InlineNotice icon={false}>모델 168cm · 상의 S, 하의 S 착용 · 평소 사이즈 추천</InlineNotice>
            </div>
          </div>
        </>
      )}

      {hasSizeTable && (
        <Reveal id="size" className={s.block}>
          <div className={s.header}>
            <p className="t-overline-md c-minimal">SIZE</p>
            <h2 className="t-heading-md c-text">사이즈 가이드</h2>
          </div>
          <div className={s.body}>
            <div className={s.table} role="table">
              <div className={cx(s.tr, s.th, 't-subtitle-md')} role="row">
                {['사이즈', '허리', '엉덩이', '가슴'].map((h) => (
                  <span key={h} role="columnheader">
                    {h}
                  </span>
                ))}
              </div>
              {SIZE_TABLE.map((row, i) => (
                <div key={row[0]} className={cx(s.tr, i % 2 === 1 && s.trAlt)} role="row">
                  {row.map((cell, j) => (
                    <span key={j} role="cell" className={cx(j === 0 ? 't-subtitle-md' : 't-body-sm', 'c-text')}>
                      {cell}
                    </span>
                  ))}
                </div>
              ))}
            </div>
            <p className="t-body-xs c-minimal">단위 cm · 모델 168cm, S 착용 · 평소 사이즈를 추천해요</p>
          </div>
        </Reveal>
      )}

      <Reveal id="reviews" className={s.block}>
        <div className={s.reviewsHead}>
          <h2 className="t-heading-md c-text">리뷰 {product.reviews.toLocaleString('ko-KR')}</h2>
          <span className="t-body-sm-strong c-sub">전체보기</span>
        </div>
        <div className={cx(s.body, s.bodyLoose)}>
          <div className={s.summary}>
            <div className={s.score}>
              <span className="t-heading-3xl c-text">{product.rating.toFixed(1)}</span>
              <span className="t-body-md c-rating">★★★★★</span>
            </div>
            <div className={s.bars}>
              {BARS.map(([label, pct]) => (
                <div key={label} className={s.bar}>
                  <p className={s.barT}>
                    <span className="t-body-xs c-sub">{label}</span>
                    <span className="t-subtitle-sm c-text">{pct}%</span>
                  </p>
                  <div className={s.track}>
                    <i style={{ width: `${pct}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
          {REVIEWS.map((r) => (
            <article key={r.meta} className={s.review}>
              <div>
                <span className="t-body-xs c-rating">{r.stars}</span>
                <span className="t-body-xs c-minimal">{r.meta}</span>
                <p className="t-body-md c-text">{r.text}</p>
              </div>
              <img src={r.image} alt="" loading="lazy" />
            </article>
          ))}
        </div>
      </Reveal>

      <SectionGap />

      <Reveal id="qna" className={cx(s.block, s.qnaBlock)}>
        <div className={s.reviewsHead}>
          <h2 className="t-heading-md c-text">상품 문의 12</h2>
          <Button variant="secondary" size="small" onClick={onInquiry}>
            문의하기
          </Button>
        </div>
        <InlineNotice icon={false}>구매 전 궁금한 점을 남겨주세요. 평일 기준 하루 안에 답변드려요. 배송, 교환 문의는 마이페이지 1:1 문의를 이용해 주세요</InlineNotice>
        <ul>
          {QNA.map((q) => (
            <li key={q.by} className={s.qa}>
              <p className={s.qaTags}>
                <Tag variant={q.status === '답변 완료' ? 'successTonal' : 'warningTonal'}>{q.status}</Tag>
                <span className="t-body-xs c-minimal">{q.type}</span>
              </p>
              <p className={cx('t-body-md-strong', q.secret ? 'c-minimal' : 'c-text')}>
                {q.secret && '🔒 '}
                {q.q}
              </p>
              <p className="t-body-xs c-minimal">{q.by}</p>
              {q.a && (
                <div className={s.answer}>
                  <p className="t-subtitle-sm c-text">A. LOOPFIT</p>
                  <p className="t-body-sm c-sub">{q.a}</p>
                </div>
              )}
            </li>
          ))}
        </ul>
        <Button variant="secondary" size="medium" block>
          문의 12개 전체보기
        </Button>
      </Reveal>
    </section>
  )
}
