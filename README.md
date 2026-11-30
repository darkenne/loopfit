# LOOPFIT

결제 할인을 주문 전에 미리 보여주는 쇼핑몰 주문 흐름이에요. 사용자 인터페이스 수업 프로젝트의 Figma 시안을 모바일 웹으로 옮겼어요.

> 수업 프로젝트 데모예요. 실제로 결제되지 않고, 카드 정보나 비밀번호를 받지 않아요. 카카오페이 화면은 외부 결제 앱으로 넘어가는 단계를 보여주는 재현 화면이에요.

## 실행

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # dist/ 에 정적 파일 생성
```

Node 20 이상이 필요해요.

## 화면

| 경로 | 화면 | Figma |
|---|---|---|
| `/` | 홈 | H |
| `/products/:id` | 상품 (옵션 선택·상품 문의 시트, 결제수단별 금액 펼침) | A1, A1-1, A1-2, A1-3 |
| `/cart` | 장바구니 (금액 조건 안내, 함께 담기) | B1, B2 |
| `/checkout` | 주문서 (가장 저렴한 조합, 배송지 시트, 다른 결제수단 펼침) | A2, A3, B3, A2-1, A2-3 |
| `/checkout/address/new` | 새 배송지 추가 | A2-2 |
| `/pay/kakao` | 카카오페이 결제 (데모) | A3-1 |
| `/order/complete` | 주문 완료 (할인 확정 / 미적용) | A4, A5 |

- 경로 A: 홈 → 상품 → 바로 구매 → 주문서 → 카카오페이 → 주문 완료
- 경로 B: 장바구니 → 헤어밴드 담기(토스페이 조건 충족) → 주문서 → 주문 완료

## 구조

```
src/
  styles/tokens.css       Figma Variables (Primitive → Semantic → Component)
  styles/typography.css   Figma Text Styles (.t-heading-lg 등)
  lib/pricing.ts          할인 계산. 모든 화면의 금액이 여기서 나와요
  store/useShop.ts        장바구니, 주문서, 배송지 상태 (zustand, localStorage 저장)
  data/products.ts        상품 목업 데이터
  components/             디자인 시스템 컴포넌트 (ui, layout, commerce)
  components/motion.tsx   모션 도구 (Reveal, AnimatedWon, useExit)
  components/HeroCarousel.tsx  홈 히어로 슬라이드
  pages/                  화면
docs/                     디자인 시스템 문서 사이트 (별도 서버)
```

### 토큰

`tokens.css`의 이름은 Figma Variables의 마지막 경로 이름과 같아요. `color/gray/gray-900` → `--gray-900`, `space/space-gutter` → `--space-gutter`, `button/button-tonal-surface` → `--button-tonal-surface`. 컴포넌트 CSS는 Semantic·Component 토큰만 써요.

### 모션

모션 값은 `tokens.css`의 `--motion-*` 토큰을 써요 (duration, ease, stagger, press-scale). Figma Variables에는 아직 없고 코드에서 추가했어요.

- 홈 히어로: 5초마다 다음 장으로 넘어가요. 좌우로 밀어서 넘길 수 있고, 누르고 있는 동안에는 멈춰요
- 스크롤 등장: `<Reveal>`로 감싼 영역은 화면에 들어올 때 한 번 올라와요. `stagger`를 주면 자식이 차례로 나타나요
- 금액: `<AnimatedWon>`은 값이 바뀌면 숫자가 이어서 바뀌어요 (쿠폰 적용, 결제수단 변경, 수량 변경)
- 누름 반응: 버튼, 칩, 카드는 누르면 살짝 작아져요. 체크박스는 체크가 그려지고, 찜 하트와 장바구니 뱃지는 통 튀어요
- 바텀시트는 닫힐 때도 내려가는 모션이 있어요 (`useExit`)
- 기기에서 '동작 줄이기'를 켜면 모션이 거의 없어지고 히어로도 자동으로 넘어가지 않아요

`position: fixed`인 요소(BottomCTA, TabBar, BottomSheet)는 `<Reveal>` 안에 넣지 않아요. 모션 중에 transform이 걸리면 위치 기준이 바뀌어요.

### 할인 계산

`lib/pricing.ts`의 `quote()`가 쿠폰, 적립금, 결제수단 할인을 한 번에 계산해요.

- 카카오페이: 10만 원 이상이면 5,000원 할인
- 페이코: 2,000원 할인
- 토스페이: 12만 원 이상이면 8,000원 할인
- 네이버페이: 1% 적립 (할인 아님)
- 금액 조건은 쿠폰·적립금을 뺀 금액으로 판단해요. 그래서 `bestCombo()`는 쿠폰 사용 여부 × 적립금 사용 여부 × 결제수단을 모두 비교해서 가장 싼 조합을 찾아요.

## 디자인 시스템 문서

Foundation과 Component를 정리한 문서 사이트가 `docs/`에 있어요. 쇼핑몰과 같은 저장소지만 서버는 따로 띄워요.

```bash
npm run docs          # http://localhost:5174
npm run docs:build    # dist-docs/ 에 정적 파일 생성
```

- `docs/src/tokens.ts`가 `src/styles/tokens.css`를 그대로 읽어서 표와 색 견본을 만들어요. 토큰을 고치면 문서도 같이 바뀌어요
- 컴포넌트 미리보기는 `src/components`의 실제 컴포넌트를 그려요. 설명, 속성, 사용 규칙은 Figma `0. Design System` 페이지의 Guide를 옮겼어요 (`docs/src/components/registry.tsx`)
- 목록의 썸네일은 `docs/src/thumbs.tsx`에 SVG로 있어요
- Vercel에 올릴 때는 같은 저장소로 프로젝트를 하나 더 만들고 Build Command를 `npm run docs:build`, Output Directory를 `dist-docs`로 바꿔요

## 배포 (Vercel)

1. Vercel 대시보드 → Add New → Project → 이 저장소를 Import
2. Framework Preset은 Vite로 자동 인식돼요. 설정을 바꾸지 않고 Deploy
3. `vercel.json`에 SPA rewrite가 들어 있어서 새로고침해도 화면이 열려요

이후에는 `main`에 푸시할 때마다 자동으로 배포돼요.
