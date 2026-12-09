# 증거 03 · Figma에서 읽은 측정값과 인터랙션

- 조회: 2026-12-09, 읽기 전용 (get_metadata, get_variable_defs, get_design_context, get_interaction_context)
- Figma 파일 `Cey1gMsEttmVymiCJlpdeU`, 페이지 `중고거래 앱` (2063:2267)

## 홈 (2241:1248) 세로 배치

| 영역 | 노드 | x | y | 폭 × 높이 |
|---|---|---|---|---|
| 상태바 (OS) | Frame 252 | 0 | 0 | 402 × 54 (좌우 패딩 24) |
| 헤더 (학교 선택 + 아이콘) | Header 인스턴스 | 0 | 54 | 402 × 40 |
| 급구 카드 가로 스크롤 | Frame 397 | 0 | 96 | 402 × 153 |
| 바로가기 카드 (Combined) | Card/Shortcut | 16 | 268 | 370 × 54 |
| 카테고리 탭 | Tabs/Category | 0 | 341 | 402 × 48 |
| 흰 시트 (매물 목록) | Frame 412 | 0 | 410 | 402 × 837 (화면보다 김 → 스크롤) |
| 하단바 | NavBar | 21 | 786 | 360 × 56 (안쪽 패딩 6 / 5) |
| 홈 바 (OS) | Group 86 | 0 | 850 | 402 × 24 |

## 그리드

| 구역 | 방식 |
|---|---|
| 화면 좌우 여백 | 16 (`spacing-scale-16`) → 내용 폭 370 |
| 오늘의 알뜰 매물 | 가로 스크롤 줄, Card/ProductSmall 105 × 179 |
| 상태 좋은 추천 매물 | 2열 그리드, 열 간격 12, 줄 간격 20, Card/ProductLarge 179 × 256 |
| Figma Layout Grid(열 격자) | 화면 프레임에 설정된 것 없음 (auto layout · 절대 위치로 배치) |

## 토큰에 연결되지 않은 값 (홈)

| 값 | 위치 | 판단 |
|---|---|---|
| `#3e3e3e` | 홈 바 막대 | OS 영역 → 규칙 제외 |
| `rounded 30px` | NavBar Indicator | 반경 토큰에 30 없음 (`radius-scale-full`로 대체 가능, 높이 46이라 모양 같음) |
| `px 24` | 상태바 좌우 | OS 영역 → 규칙 제외 (단, 24 토큰 없음) |

## 이미지 · 아이콘 (홈 한 화면 기준)

| 종류 | 개수 | 예 |
|---|---|---|
| 사진 (래스터) | 약 12 | 배경 캠퍼스 사진, 상품 사진(image 10~13, 20~24) |
| 3D 일러스트 | 4 | I3D/INFORM, I3D/CLOCK, Box_perspective_matte, Image/Shortcut/Rental |
| 아이콘 (벡터) | 약 18 | Search, Bell, Heart, Heart Fill/Stroke, Chevron Right, NavItem 아이콘 5개 |
| Code Connect 연결 | 0 | Button 세트에 코드 연결 없음 |

## 프로토타입 인터랙션 (페이지 전체 34개)

| 시작 | 동작 | 목적지 |
|---|---|---|
| NavBar의 각 NavItem (홈 · 구해요 · 채팅 · 마이, 5개 화면에 공통) | 클릭 → 변형 바꾸기 (CHANGE_TO) | NavBar Selected 변형 |
| 홈 · 시트 배경(Rectangle 25), Frame 412 | 드래그 → 이동 | 홈 · 펼침 (2639:5731) |
| 홈 · Tabs/Category | 클릭 → 이동 | 홈 · 펼침 |
| 홈 · 펼침 · Back Hit | 클릭 → 이동 | 홈 (2241:1248) |

> 사는 흐름(상세 → 채팅 → 결제 …) 화면들 사이에는 프로토타입 연결이 **없음**.
