/** 문서 사이트의 목차. 여기 순서가 사이드바, 목록, 이전·다음 문서 순서예요 */
export const FIGMA_FILE = 'https://www.figma.com/design/6zNcVI2KraJEkjo0dvb77c/'
export const figmaNode = (id: string) => `${FIGMA_FILE}?node-id=${id.replace(':', '-')}`

export interface FoundationMeta {
  id: string
  name: string
  desc: string
  figma?: string
  /** Figma에는 없고 코드에만 있는 내용 */
  codeOnly?: boolean
}

export const FOUNDATIONS: FoundationMeta[] = [
  { id: 'design-token', name: 'Design Token', desc: '토큰 3단계 구조와 이름 규칙', figma: '753:226' },
  { id: 'color', name: 'Color', desc: '팔레트, 역할별 색, 접근성 대비', figma: '801:910' },
  { id: 'typography', name: 'Typography', desc: '서체, 굵기, 자간, 텍스트 스타일', figma: '755:225' },
  { id: 'spacing', name: 'Spacing', desc: '8px을 100으로 둔 간격 단위', figma: '755:431' },
  { id: 'size', name: 'Size', desc: '아이콘, 썸네일, 버튼 높이', figma: '755:431' },
  { id: 'radius', name: 'Radius', desc: '요소 종류별 모서리', figma: '755:682' },
  { id: 'elevation', name: 'Elevation', desc: '그림자와 배경 흐림', figma: '755:682' },
  { id: 'iconography', name: 'Iconography', desc: '아이콘 이름과 사용 규칙', figma: '818:1909' },
  { id: 'motion', name: 'Motion', desc: '시간, 가속, 누름 반응', codeOnly: true },
]

export const CATEGORIES = ['Actions', 'Selection & Input', 'Display', 'Commerce', 'Navigation', 'Overlay'] as const
export type Category = (typeof CATEGORIES)[number]

export const CATEGORY_DESC: Record<Category, string> = {
  Actions: '누르면 무언가 일어나는 요소',
  'Selection & Input': '고르고 입력하는 요소',
  Display: '정보를 보여주는 요소',
  Commerce: '상품, 결제, 혜택을 보여주는 요소',
  Navigation: '화면을 오가는 요소',
  Overlay: '화면 위에 뜨는 요소',
}
