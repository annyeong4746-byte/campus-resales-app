# 디자인 시스템 목차

> 이 문서는 목차입니다. 값이나 속성은 여기 적지 않고, 각 항목의 링크에서 확인합니다.
>
> - 디자인 원본: Figma [`중고거래 앱` 페이지](https://www.figma.com/design/Cey1gMsEttmVymiCJlpdeU?node-id=2063-2267)
> - 마지막 확인: 2026-12-17

---

## 1. 토큰

프로젝트 폴더에는 아직 토큰 파일이 없습니다. 토큰은 지금 Figma 변수와 스타일에만 있습니다.

| 항목 | 설명 | 위치 |
|---|---|---|
| Semantic 색 토큰 | 배경(surface), 글자(foreground), 테두리(border) 색의 이름과 값. 값 요약은 [DESIGN.md](../DESIGN.md) Frontmatter | Figma 변수 (로컬 파일 없음) |
| 간격·반경 토큰 | 여백(spacing-scale)과 모서리(radius-scale) 단위 | Figma 변수 (로컬 파일 없음) |
| 타이포 스타일 | 글꼴, 크기, 줄 간격 묶음 | Figma 텍스트 스타일 (로컬 파일 없음) |

---

## 2. 컴포넌트

### 계약 파일이 있는 컴포넌트

| 컴포넌트 | 설명 | 계약 파일 | Figma |
|---|---|---|---|
| Button | 화면의 주요·보조 행동을 실행하는 알약형 버튼. `Type`(Main Action, Alternative Action, Outlined, Text, Danger) × `Size` × `State`, 변형 30개 | [Button.contract.md](./Button.contract.md) | [2217:1171](https://www.figma.com/design/Cey1gMsEttmVymiCJlpdeU?node-id=2217-1171) |

### 계약 파일이 아직 없는 컴포넌트

Figma `Components / Home` 섹션에 있고, 계약 파일은 아직 만들지 않았습니다.

| 컴포넌트 | 설명 | Figma |
|---|---|---|
| Tag/Urgent | 급구 매물을 표시하는 태그 | [2218:1172](https://www.figma.com/design/Cey1gMsEttmVymiCJlpdeU?node-id=2218-1172) |
| Tag/Discount | 할인 정보를 표시하는 태그 | [2218:1176](https://www.figma.com/design/Cey1gMsEttmVymiCJlpdeU?node-id=2218-1176) |
| Badge/Notification | 새 알림이 있음을 알리는 배지 | [2218:1180](https://www.figma.com/design/Cey1gMsEttmVymiCJlpdeU?node-id=2218-1180) |
| Meta/TimeLeft | 남은 시간을 보여주는 메타 정보 | [2218:1185](https://www.figma.com/design/Cey1gMsEttmVymiCJlpdeU?node-id=2218-1185) |
| Meta/Count | 찜·채팅 같은 수를 보여주는 메타 정보 | [2218:1190](https://www.figma.com/design/Cey1gMsEttmVymiCJlpdeU?node-id=2218-1190) |
| IconButton | 아이콘만 있는 버튼 | [2218:1194](https://www.figma.com/design/Cey1gMsEttmVymiCJlpdeU?node-id=2218-1194) |
| Tab/Category | 카테고리 탭 하나 | [2218:1198](https://www.figma.com/design/Cey1gMsEttmVymiCJlpdeU?node-id=2218-1198) |
| Tabs/Category | 카테고리 탭 묶음 | [2239:1269](https://www.figma.com/design/Cey1gMsEttmVymiCJlpdeU?node-id=2239-1269) |
| NavItem | 하단 내비게이션의 항목 하나. `State=Active`(기본), `State=Selected`(진한 아이콘·글자, 바탕 없음). Label·Icon 속성 | [2218:1204](https://www.figma.com/design/Cey1gMsEttmVymiCJlpdeU?node-id=2218-1204) |
| NavBar | 하단 내비게이션 바. `Style`(Dot, Bubble) × `Selected`(홈·구해요·판매하기·채팅·마이). Bubble은 라임 `Indicator` 레이어가 선택 탭 아래로 Smart Animate(Ease out 300ms)로 이동 | [2219:1313](https://www.figma.com/design/Cey1gMsEttmVymiCJlpdeU?node-id=2219-1313) |
| FAB/Sell | 떠 있는 버튼. `Type=Default`(판매 + 아이콘), `Type=Extended`(아이콘 + Label, 예: 요청하기) | [2218:1207](https://www.figma.com/design/Cey1gMsEttmVymiCJlpdeU?node-id=2218-1207) |
| Header | 화면 상단 헤더. `Type=Main, Theme=OnImage`(홈 사진 위), `Type=Main, Theme=Light`(흰 화면의 탭: 구해요·채팅·마이), `Type=Sub, Theme=Light`(뒤로가기 + 제목 + 선택 액션, Subtitle·Verified 켜기/끄기) | [2219:1279](https://www.figma.com/design/Cey1gMsEttmVymiCJlpdeU?node-id=2219-1279) |
| SectionHeader | 홈 섹션의 제목 줄 | [2219:1218](https://www.figma.com/design/Cey1gMsEttmVymiCJlpdeU?node-id=2219-1218) |
| Card/Urgent | 급구 요청 카드. Author·Title·Amount, `Amount Label`(받을 금액 + 점선, 기본 꺼짐) | [2219:1202](https://www.figma.com/design/Cey1gMsEttmVymiCJlpdeU?node-id=2219-1202) |
| Card/Shortcut | 홈의 바로가기 카드. `Type=Single`(한 개), `Type=Combined`(무료나눔·대여소 한 장, 유리 바탕) | [2219:1211](https://www.figma.com/design/Cey1gMsEttmVymiCJlpdeU?node-id=2219-1211) |
| Card/ProductSmall | 작은 상품 카드 | [2219:1235](https://www.figma.com/design/Cey1gMsEttmVymiCJlpdeU?node-id=2219-1235) |
| Card/ProductLarge | 큰 상품 카드 | [2219:1257](https://www.figma.com/design/Cey1gMsEttmVymiCJlpdeU?node-id=2219-1257) |
| Input | 라벨이 있는 입력 칸. `Type=Single`(Default, Focused, Filled, Disabled, Error + Helper), `Type=Multiline`(Default, Filled), `Type=WithButton`(Default, Filled). `Components / Form` 섹션 | [2267:1520](https://www.figma.com/design/Cey1gMsEttmVymiCJlpdeU?node-id=2267-1520) |
| Input/Search | 검색 입력창 (Default, Filled). `Components / Form` 섹션 | [2293:1554](https://www.figma.com/design/Cey1gMsEttmVymiCJlpdeU?node-id=2293-1554) |
| Divider | 영역을 나누는 선. `Type=Line`(1px 가로선), `Type=Label`(양옆 선 + 가운데 회색 날짜 글자). `Components / Detail` 섹션 | [2340:1709](https://www.figma.com/design/Cey1gMsEttmVymiCJlpdeU?node-id=2340-1709) |
| Avatar | 프로필 사진 원형 40×40 (Default: 사진 없음, Image: 사진). `Components / Detail` 섹션 | [2332:1643](https://www.figma.com/design/Cey1gMsEttmVymiCJlpdeU?node-id=2332-1643) |
| ListItem/Profile | 프로필 사진 + 이름 + 부가 정보 한 줄. `Show Action` 켜면 오른쪽에 '프로필 보기 ›'. `Components / Detail` 섹션 | [2332:1644](https://www.figma.com/design/Cey1gMsEttmVymiCJlpdeU?node-id=2332-1644) |
| InfoRow | 라벨 : 값 한 줄 (상품 상태, 거래 방식 등). `Components / Detail` 섹션 | [2332:1651](https://www.figma.com/design/Cey1gMsEttmVymiCJlpdeU?node-id=2332-1651) |
| BottomActionBar | 화면 하단 고정 행동 바 (Purchase: 찜+보조+주 버튼, Single: 주 버튼 하나). `Components / Detail` 섹션 | [2332:1673](https://www.figma.com/design/Cey1gMsEttmVymiCJlpdeU?node-id=2332-1673) |
| ImageGallery | 상품 사진 + 넘김 표시(1 / 3). `Components / Detail` 섹션 | [2332:1674](https://www.figma.com/design/Cey1gMsEttmVymiCJlpdeU?node-id=2332-1674) |
| ListItem/Chat | 채팅 목록 한 줄: 아바타, 이름·시간, 마지막 메시지, 안 읽음 배지(Show Badge), 상품 썸네일. `Components / Detail` 섹션 | [2630:4636](https://www.figma.com/design/Cey1gMsEttmVymiCJlpdeU?node-id=2630-4636) |
| ListItem/Menu | 마이·설정 메뉴 한 줄: Label + 오른쪽 화살표. `Components / Detail` 섹션 | [2630:4703](https://www.figma.com/design/Cey1gMsEttmVymiCJlpdeU?node-id=2630-4703) |
| Chip | 필터·선택 칩. `State=Selected`는 `surface-neutral-inverse` + `border-neutral-inverse` | [2350:1841](https://www.figma.com/design/Cey1gMsEttmVymiCJlpdeU?node-id=2350-1841) |
| Card/Appointment | 채팅 속 직거래 약속 카드(1px 테두리). `State`(Proposed, Confirmed, Waiting, Review, Done=구매 확정, Rental=대여·반납 확인), `Show Map`, `Show Actions`. Confirmed는 제목 옆 확정 뱃지 + 변경(회색 채움)/취소(빨강 글자) | [2340:1763](https://www.figma.com/design/Cey1gMsEttmVymiCJlpdeU?node-id=2340-1763) |
| Tag/Status | 거래 상태 뱃지 (판매중·예약중·거래완료). 판매중은 `surface-brand-subtle` + `foreground-brand-strong` | [2451:2311](https://www.figma.com/design/Cey1gMsEttmVymiCJlpdeU?node-id=2451-2311) |
| Banner/Appointment | 채팅 위 약속 배너. 흰 배경, 그림자 없음 | [2453:2356](https://www.figma.com/design/Cey1gMsEttmVymiCJlpdeU?node-id=2453-2356) |
| ListItem/Radio | 라디오 선택 한 줄. 선택 링은 진한 색, `State=Action` 있음 | [2345:1796](https://www.figma.com/design/Cey1gMsEttmVymiCJlpdeU?node-id=2345-1796) |
| Checkbox | 체크박스. Checked는 진한 색 | [2350:1858](https://www.figma.com/design/Cey1gMsEttmVymiCJlpdeU?node-id=2350-1858) |
| Calendar/Day | 달력 날짜 한 칸. `State`(Default, Selected, Today, Disabled, RangeStart, RangeMiddle, RangeEnd). 기간 띠는 칸 밖으로 8px 이어짐 | [2356:2025](https://www.figma.com/design/Cey1gMsEttmVymiCJlpdeU?node-id=2356-2025) |
| Logo/Payment | 결제사 로고. 72×28 고정 자리 + 가운데 `Image` 자식(토스 72×28, 카카오·네이버 62×24) | [2345:1787](https://www.figma.com/design/Cey1gMsEttmVymiCJlpdeU?node-id=2345-1787) |
| Tile/Payment | 결제 수단 타일(2×2 배치). 선택은 1.5px 진한 테두리 | [2497:2783](https://www.figma.com/design/Cey1gMsEttmVymiCJlpdeU?node-id=2497-2783) |
| Dialog | 확인 창: 제목 · 설명 · Outlined + Danger 버튼. 되돌릴 수 없는 행동 확인용 | [2533:2810](https://www.figma.com/design/Cey1gMsEttmVymiCJlpdeU?node-id=2533-2810) |
| BottomSheet/Content/PurchaseConfirm | 구매 확정 바텀시트 내용 | [2533:2822](https://www.figma.com/design/Cey1gMsEttmVymiCJlpdeU?node-id=2533-2822) |
| Rating/Star | 별점 별 하나. `Filled`, `Empty`, 28px. `foreground-rating-*` 토큰 전용 | [2548:3272](https://www.figma.com/design/Cey1gMsEttmVymiCJlpdeU?node-id=2548-3272) |
| Select | 선택 칸: 값 + 아래 화살표 | [2555:3263](https://www.figma.com/design/Cey1gMsEttmVymiCJlpdeU?node-id=2555-3263) |
| Menu/Place | 거래 장소 메뉴: 선택 안 함 · 장소 3곳(선택 ✓) · 직접 입력 | [2555:3268](https://www.figma.com/design/Cey1gMsEttmVymiCJlpdeU?node-id=2555-3268) |
| Upload/Photo | 점선 사진 추가 칸(예: 2/10) | [2564:3299](https://www.figma.com/design/Cey1gMsEttmVymiCJlpdeU?node-id=2564-3299) |
| Progress/Step | 3단계 진행 막대. `Step=1`, `2`, `3` | [2564:3315](https://www.figma.com/design/Cey1gMsEttmVymiCJlpdeU?node-id=2564-3315) |
| Chip/Deposit | 급구 빌려주기 시트의 보증금 칩(물건 값 구간 + 보증금). `State`(Default, Selected=네이비), 텍스트 `Range` · `Amount` | [3421:5833](https://www.figma.com/design/Cey1gMsEttmVymiCJlpdeU?node-id=3421-5833) |
| Banner/Deposit | 대여 채팅 약속 배너 아래 '보증금 ○원 보관 중' 연두 띠. 텍스트 `Status` | [3421:5834](https://www.figma.com/design/Cey1gMsEttmVymiCJlpdeU?node-id=3421-5834) |

### 아이콘·이미지

| 항목 | 설명 | Figma |
|---|---|---|
| Icon/* | 검색, 알림, 찜, 홈, 요청, 채팅, 사용자, 화살표, 뒤로가기(Chevron Left), 공유(Share), 연필(Pencil) 등 아이콘 모음 | [Components / Home 섹션](https://www.figma.com/design/Cey1gMsEttmVymiCJlpdeU?node-id=2218-1164) |
| Image/Shortcut/* | 바로가기 카드용 일러스트 (나눔, 대여) | [Components / Home 섹션](https://www.figma.com/design/Cey1gMsEttmVymiCJlpdeU?node-id=2218-1164) |

---

## 변경 이력

### 2026-12-08
- **새 토큰**: Atomic `Yellow500`(#ffb020), Semantic `surface-neutral-secondary`, `surface-danger-primary-pressed`, `foreground-rating-filled`, `foreground-rating-empty`.
- **Button**: `Type=Text` 6개, `Type=Danger` 6개 추가 → 변형 30개.
- **원본 수정**: Input `Type`(Single+Error, Multiline, WithButton), Card/Appointment `Review`·`Done`·`Rental`, Calendar/Day 기간 선택 3종, ListItem/Radio `State=Action`, Chip·Checkbox·Radio 선택을 진한 색으로, Divider `Type=Label`, Banner/Appointment 흰 배경·그림자 제거, Logo/Payment 고정 자리 구조.
- **새 컴포넌트**: Tile/Payment, Dialog, BottomSheet/Content/PurchaseConfirm, Rating/Star, Select, Menu/Place, Upload/Photo, Progress/Step.
- **새 화면**: 구매 흐름(결제·구매 확정·거래 완료·후기·약속 취소), 급구·빌려주기, 판매하기, 캠퍼스 대여소, 학교 인증.

### 2026-12-09
- **색**: `surface-neutral-inverse` #1a1b23 → #2b3444(Atomic `Navy800`), `surface-neutral-inverse-pressed` #323238 → #1a1b23.
- **새 토큰**: `border-neutral-inverse`(Navy800), `border-neutral-subtle`(Neutral100), `surface-brand-subtle`(새 Atomic `Lime50` #f1fbe5), `foreground-brand-strong`(Lime800).
- **새 컴포넌트**: ListItem/Chat, ListItem/Menu.
- **새 변형·속성**: NavBar `Selected` 5종 + Indicator, NavItem `State=Selected`, FAB/Sell `Type=Extended`, Header `Theme`, Card/Shortcut `Type=Combined`, Card/Urgent `Amount Label`.
- **원본 수정**: Chip Selected → 네이비, Tag/Status 판매중 → 연두 바탕·진한 초록 글자, Card/Urgent 제목 폭 243.
- **새 화면**: '탭 · 목록 화면' 섹션(구해요, 채팅 목록, 마이, 검색, 상품 목록 공용).
- **텍스트**: 학교 이름 '유한대' → '한국대'(앱 페이지 전체).
- **새 토큰 (2차)**: `radius-scale-16`(완료 화면 카드), `surface-danger-subtle`(Atomic `Red100` #ffefed), `foreground-neutral-muted`(Atomic `Neutral300` #bbbbbb).
- **원본 수정 (2차)**: ListItem Profile에 '프로필 보기' 액션, Card/Appointment Confirmed 뱃지·버튼 위계, Input/Search Message 전송 아이콘 색.
- **화면 (2차)**: 완료 화면 3개 틀 통일(카드·세로 가운데 정렬·버튼 순서), 하단바 위치 통일(x 21, y 786), 홈 펼침 화면과 전환, 구해요 행 버튼(급구=네이비 채움, 나머지=네이비 테두리, 폭 80), 상품 목록 공용의 칩 → 카테고리 탭 + 정렬 ⌄, 급구 상세 '필요한 시간' → '대여 시간'.

### 2026-12-15
- **새 컴포넌트**: Chip/Deposit(보증금 칩, 3421:5833), Banner/Deposit(보증금 보관 띠, 3421:5834).
- **화면 (보증금 3곳)**: 급구 빌려주기 확인 시트(2567:3342)에 보증금 선택, 대여 채팅(2567:3624)에 보증금 보관 띠, 반납 · 정산 완료(2570:1164) 요약 카드에 '보증금' InfoRow 한 줄.

### 2026-12-17
- **원본 화면 반영**: 보증금을 원본 화면에 반영. 이전 원본은 Figma `백업 · 보증금 반영 전` 페이지에 보관.
- **결제 문구**: 판매 가격 칩 제목 '거래 방식' → '결제 방식', 칩 '직거래' · '안전결제' → '만나서 결제' · '앱으로 미리 결제'(기본 선택 '앱으로 미리 결제'). 상품 상세 · 등록 완료 표시는 '캠퍼스 직거래 · 미리 결제 가능'.
- **택배 표기 삭제**: 거래 방식은 '캠퍼스 직거래' 하나.
