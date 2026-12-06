export interface ProductColor {
  name: string
  hex: string
  image?: string
}

export interface Product {
  id: string
  name: string
  short: string
  price: number
  original?: number
  image: string
  /** 상세 갤러리에서 사진을 자를 때 남길 위치(CSS object-position). 전신 사진처럼 가운데로 자르면 안 되는 사진에만 써요 */
  imageFocus?: string
  rating: number
  reviews: number
  badge?: 'BEST' | 'NEW'
  colors: ProductColor[]
  sizes: { label: string; soldOut?: boolean }[]
  /** 에디토리얼 상세(소개, 원단, 컬러 사진 등)가 준비된 상품 */
  hasEditorial?: boolean
}

const img = (name: string) => `/images/${name}.webp`
const APPAREL = [{ label: 'XS' }, { label: 'S' }, { label: 'M' }, { label: 'L' }, { label: 'XL', soldOut: true }]
const FREE = [{ label: 'FREE' }]

export const PRODUCTS: Product[] = [
  {
    id: 'airy-set',
    name: '에어리 레깅스 + 브라탑 세트',
    short: '세트',
    price: 108000,
    original: 120000,
    image: img('set'),
    imageFocus: 'center 15%',
    rating: 4.8,
    reviews: 1204,
    badge: 'BEST',
    colors: [
      { name: '블랙', hex: '#1b1c1e', image: img('color-black') },
      { name: '차콜', hex: '#4a4d52', image: img('color-charcoal') },
      { name: '세이지', hex: '#a7b3a0', image: img('color-sage') },
      { name: '샌드', hex: '#d9cbb5', image: img('color-sand') },
    ],
    sizes: APPAREL,
    hasEditorial: true,
  },
  {
    id: 'airy-leggings',
    name: '에어리 레깅스',
    short: '레깅스',
    price: 59000,
    image: img('leggings'),
    rating: 4.7,
    reviews: 862,
    badge: 'NEW',
    colors: [{ name: '블랙', hex: '#1b1c1e' }, { name: '차콜', hex: '#4a4d52' }],
    sizes: APPAREL,
  },
  {
    id: 'cooling-tee',
    name: '쿨링 반팔 티',
    short: '티',
    price: 39000,
    image: img('tee'),
    rating: 4.6,
    reviews: 318,
    colors: [{ name: '화이트', hex: '#f4f4f2' }, { name: '블랙', hex: '#1b1c1e' }],
    sizes: APPAREL,
  },
  {
    id: 'headband',
    name: '데일리 헤어밴드',
    short: '헤어밴드',
    price: 4900,
    image: img('headband'),
    rating: 4.5,
    reviews: 127,
    colors: [{ name: '블랙', hex: '#1b1c1e' }],
    sizes: FREE,
  },
  {
    id: 'crop-sweat',
    name: '크롭 맨투맨',
    short: '맨투맨',
    price: 47200,
    original: 59000,
    image: img('crew'),
    rating: 4.6,
    reviews: 431,
    colors: [{ name: '멜란지 그레이', hex: '#b9b9b9' }],
    sizes: APPAREL,
  },
  {
    id: 'zip-jacket',
    name: '라이트 집업 재킷',
    short: '재킷',
    price: 75700,
    original: 89000,
    image: img('jacket'),
    rating: 4.6,
    reviews: 264,
    colors: [{ name: '샌드', hex: '#d9cbb5' }],
    sizes: APPAREL,
  },
  {
    id: 'airy-bra',
    name: '에어리 브라탑',
    short: '브라탑',
    price: 39000,
    image: img('bra'),
    rating: 4.7,
    reviews: 577,
    colors: [{ name: '세이지', hex: '#a7b3a0' }, { name: '블랙', hex: '#1b1c1e' }],
    sizes: APPAREL,
  },
  {
    id: 'run-shorts',
    name: '러닝 쇼츠',
    short: '쇼츠',
    price: 45000,
    image: img('shorts'),
    rating: 4.6,
    reviews: 245,
    colors: [{ name: '블랙', hex: '#1b1c1e' }],
    sizes: APPAREL,
  },
  {
    id: 'run-socks',
    name: '러닝 양말 3팩',
    short: '양말',
    price: 18800,
    image: img('socks'),
    rating: 4.9,
    reviews: 1032,
    colors: [{ name: '혼합', hex: '#b9b9b9' }],
    sizes: FREE,
  },
  {
    id: 'jogger',
    name: '데일리 조거 팬츠',
    short: '조거',
    price: 59000,
    image: img('jogger'),
    rating: 4.5,
    reviews: 198,
    colors: [{ name: '차콜', hex: '#4a4d52' }],
    sizes: APPAREL,
  },
]

export const getProduct = (id: string) => PRODUCTS.find((p) => p.id === id)
export const discountRate = (p: Product) => (p.original ? Math.round((1 - p.price / p.original) * 100) : 0)

export const CATEGORIES = [
  { label: '세트', image: img('set') },
  { label: '레깅스', image: img('leggings') },
  { label: '브라탑', image: img('bra') },
  { label: '상의', image: img('crew') },
  { label: '아우터', image: img('jacket') },
  { label: '소품', image: img('socks') },
]
