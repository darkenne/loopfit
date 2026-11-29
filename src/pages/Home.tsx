import { Link, useNavigate } from 'react-router-dom'
import { ProductCard, ProductRow, PromoCard } from '../components/commerce'
import { Icon } from '../components/Icon'
import { Page, TabBar, TopNav } from '../components/layout'
import { Button, PageIndicator, SectionHeader, TextLink } from '../components/ui'
import { CATEGORIES, getProduct, type Product } from '../data/products'
import { cx, won } from '../lib/format'
import { sumLines, useCartLines, useShop } from '../store/useShop'
import s from './Home.module.css'

const pick = (...ids: string[]) => ids.map((id) => getProduct(id)).filter((p): p is Product => !!p)
const shade = (image: string, from = 35) => ({
  backgroundImage: `linear-gradient(180deg, rgba(0,0,0,0) ${from}%, rgba(0,0,0,0.6) 100%), url(${image})`,
})

const DROP = pick('airy-set', 'airy-leggings', 'cooling-tee', 'headband')
const RANKING: { id: string; dir: 'up' | 'down'; value: number }[] = [
  { id: 'airy-set', dir: 'up', value: 2 },
  { id: 'airy-leggings', dir: 'down', value: 1 },
  { id: 'crop-sweat', dir: 'up', value: 5 },
  { id: 'zip-jacket', dir: 'up', value: 1 },
  { id: 'airy-bra', dir: 'down', value: 2 },
]
const YOGA = pick('airy-bra', 'airy-leggings', 'crop-sweat', 'headband')
const RUN = pick('run-shorts', 'run-socks', 'cooling-tee', 'jogger')

export default function Home() {
  const navigate = useNavigate()
  const showToast = useShop((st) => st.showToast)
  const lines = useCartLines()
  const cartTotal = sumLines(lines.map((l) => l.line))
  const soon = () => showToast('이 화면은 데모에 포함되지 않았어요')

  return (
    <Page spacer="tab">
      <TopNav variant="home" />

      <section className={s.hero} style={shade('/images/hero.webp', 40)}>
        <div className={s.heroCopy}>
          <div className={s.heroHeadline}>
            <p className="t-overline-md">NEW SEASON</p>
            <h2 className="t-heading-2xl">{'가볍게, 오래 입는\n일상 운동복'}</h2>
          </div>
          <p className={cx(s.heroSub, 't-body-sm')}>땀이 빨리 마르는 에어리 컬렉션 신상 입고</p>
        </div>
        <TextLink tone="onImage" onClick={() => navigate('/products/airy-set')}>
          컬렉션 보기
        </TextLink>
        <span className={s.heroIndicator}>
          <PageIndicator>1 / 5</PageIndicator>
        </span>
      </section>

      <nav className={s.categories} aria-label="카테고리">
        {CATEGORIES.map((c) => (
          <button key={c.label} type="button" className={cx(s.category, 't-body-xs')} onClick={soon}>
            <img src={c.image} alt="" />
            {c.label}
          </button>
        ))}
      </nav>

      {lines.length > 0 && (
        <div className={s.cartWrap}>
          <Link to="/cart" className={s.cartPreview}>
            <span className={s.thumbs}>
              {lines.slice(0, 3).map((l) => (
                <img key={l.item.key} src={l.line.product.image} alt="" />
              ))}
            </span>
            <span className={s.cartSum}>
              <span className="t-body-xs c-sub">장바구니 합계</span>
              <span className="t-price-md c-text">{won(cartTotal)}</span>
            </span>
            <Icon name="chevron-right" size={18} className={s.chevron} />
          </Link>
        </div>
      )}

      <section className={s.section}>
        <div className={s.sectionHead}>
          <SectionHeader variant="overline" title="EVENT" subtitle="지금 받을 수 있는 혜택" link="VIEW ALL →" />
        </div>
        <div className={cx(s.scroll, s.scrollPromo, 'no-scrollbar')}>
          <PromoCard logo="kakaoPay" overline="결제 혜택" title="카카오페이 5,000원 할인" description="10만 원 이상, 11월 30일까지" onClick={() => navigate('/products/airy-set')} />
          <PromoCard image="/images/jacket.webp" overline="MEMBERS" title="첫 구매 10% 쿠폰" description="가입하면 바로 받아요" onClick={soon} />
          <PromoCard image="/images/set.webp" overline="SET OFFER" title="세트로 사면 10% 더" description="레깅스 + 브라탑" onClick={() => navigate('/products/airy-set')} />
        </div>
      </section>

      <section className={s.section}>
        <div className={s.sectionHead}>
          <SectionHeader variant="overline" title="THIS WEEK'S DROP" link="VIEW ALL →" />
        </div>
        <div className={s.grid}>
          {DROP.map((p, i) => (
            <ProductCard key={p.id} product={p} showBenefit={i < 2} />
          ))}
        </div>
      </section>

      <section className={s.section}>
        <div className={s.sectionHead}>
          <SectionHeader variant="overline" title="RANKING" subtitle="이번 주 가장 많이 산 상품" link="VIEW ALL →" />
        </div>
        <div className={s.ranking}>
          {RANKING.map((r, i) => {
            const p = getProduct(r.id)
            return p ? <ProductRow key={r.id} product={p} rank={i + 1} trend={{ dir: r.dir, value: r.value }} /> : null
          })}
        </div>
      </section>

      <section className={s.section}>
        <div className={s.sectionHead}>
          <SectionHeader variant="overline" title="YOGA & PILATES" subtitle="몸에 붙는 가벼운 핏" link="VIEW ALL →" />
        </div>
        <div className={cx(s.scroll, 'no-scrollbar')}>
          {YOGA.map((p) => (
            <ProductCard key={p.id} product={p} layout="scroll" />
          ))}
        </div>
      </section>

      <section className={s.section}>
        <div className={s.sectionHead}>
          <SectionHeader variant="overline" title="RUN DAILY" subtitle="달리는 날을 위한 기본템" link="VIEW ALL →" />
        </div>
        <div className={s.bannerWrap}>
          <div className={cx(s.banner, s.runBanner)} style={shade('/images/run.webp', 20)}>
            <p className="t-overline-sm">RUNNING COLLECTION</p>
            <h2 className="t-heading-md">가볍게, 매일 달리기</h2>
            <Button variant="white" size="small" rounded trailing onClick={() => navigate('/products/run-shorts')}>
              러닝 컬렉션 보기
            </Button>
          </div>
        </div>
        <div className={cx(s.scroll, 'no-scrollbar')}>
          {RUN.map((p) => (
            <ProductCard key={p.id} product={p} layout="scroll" />
          ))}
        </div>
      </section>

      <section className={s.story}>
        <div className={cx(s.banner, s.storyCard)} style={shade('/images/lifestyle.webp', 25)}>
          <p className="t-overline-sm">STYLE NOTE</p>
          <h2 className="t-heading-lg">{'요가부터 출근길까지,\n하루를 같이 입는 세트'}</h2>
          <Button variant="white" size="small" rounded trailing onClick={() => navigate('/products/airy-set')}>
            세트 스타일링 보기
          </Button>
        </div>
      </section>

      <TabBar />
    </Page>
  )
}
