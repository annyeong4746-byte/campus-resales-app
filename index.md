# 디자인 시스템 목차

> 이 문서는 목차입니다. 값이나 속성은 여기 적지 않고, 각 항목의 링크에서 확인합니다.
>
> - 디자인 원본: Figma [`중고거래 앱` 페이지](https://www.figma.com/design/Cey1gMsEttmVymiCJlpdeU?node-id=2063-2267)
> - 마지막 확인: 2026-12-06

---

## 1. 토큰

프로젝트 폴더에는 아직 토큰 파일이 없습니다. 토큰은 지금 Figma 변수와 스타일에만 있습니다.

| 항목 | 설명 | 위치 |
|---|---|---|
| Semantic 색 토큰 | 배경(surface), 글자(foreground), 테두리(border) 색의 이름과 값 | Figma 변수 (로컬 파일 없음) |
| 간격·반경 토큰 | 여백(spacing-scale)과 모서리(radius-scale) 단위 | Figma 변수 (로컬 파일 없음) |
| 타이포 스타일 | 글꼴, 크기, 줄 간격 묶음 | Figma 텍스트 스타일 (로컬 파일 없음) |

---

## 2. 컴포넌트

### 계약 파일이 있는 컴포넌트

| 컴포넌트 | 설명 | 계약 파일 | Figma |
|---|---|---|---|
| Button | 화면의 주요·보조 행동을 실행하는 알약형 버튼 | [Button.contract.md](./Button.contract.md) | [2217:1171](https://www.figma.com/design/Cey1gMsEttmVymiCJlpdeU?node-id=2217-1171) |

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
| NavItem | 하단 내비게이션의 항목 하나 | [2218:1204](https://www.figma.com/design/Cey1gMsEttmVymiCJlpdeU?node-id=2218-1204) |
| NavBar | 하단 내비게이션 바 | [2219:1313](https://www.figma.com/design/Cey1gMsEttmVymiCJlpdeU?node-id=2219-1313) |
| FAB/Sell | 판매 글쓰기용 떠 있는 버튼 | [2218:1207](https://www.figma.com/design/Cey1gMsEttmVymiCJlpdeU?node-id=2218-1207) |
| Header | 화면 상단 헤더. `Type=Main`(홈: 학교 선택 + 아이콘), `Type=Sub`(서브페이지: 뒤로가기 + 제목 + 선택 액션) | [2219:1279](https://www.figma.com/design/Cey1gMsEttmVymiCJlpdeU?node-id=2219-1279) |
| SectionHeader | 홈 섹션의 제목 줄 | [2219:1218](https://www.figma.com/design/Cey1gMsEttmVymiCJlpdeU?node-id=2219-1218) |
| Card/Urgent | 급구 요청 카드 | [2219:1202](https://www.figma.com/design/Cey1gMsEttmVymiCJlpdeU?node-id=2219-1202) |
| Card/Shortcut | 홈의 바로가기 카드 | [2219:1211](https://www.figma.com/design/Cey1gMsEttmVymiCJlpdeU?node-id=2219-1211) |
| Card/ProductSmall | 작은 상품 카드 | [2219:1235](https://www.figma.com/design/Cey1gMsEttmVymiCJlpdeU?node-id=2219-1235) |
| Card/ProductLarge | 큰 상품 카드 | [2219:1257](https://www.figma.com/design/Cey1gMsEttmVymiCJlpdeU?node-id=2219-1257) |
| Input | 라벨이 있는 입력 칸 (Default, Focused, Filled, Disabled). `Components / Form` 섹션 | [2267:1520](https://www.figma.com/design/Cey1gMsEttmVymiCJlpdeU?node-id=2267-1520) |
| Input/Search | 검색 입력창 (Default, Filled). `Components / Form` 섹션 | [2293:1554](https://www.figma.com/design/Cey1gMsEttmVymiCJlpdeU?node-id=2293-1554) |
| Divider | 영역을 나누는 1px 가로선. `Components / Detail` 섹션 | [2332:1638](https://www.figma.com/design/Cey1gMsEttmVymiCJlpdeU?node-id=2332-1638) |
| Avatar | 프로필 사진 원형 40×40 (Default: 사진 없음, Image: 사진). `Components / Detail` 섹션 | [2332:1643](https://www.figma.com/design/Cey1gMsEttmVymiCJlpdeU?node-id=2332-1643) |
| ListItem/Profile | 프로필 사진 + 이름 + 부가 정보 한 줄. `Components / Detail` 섹션 | [2332:1644](https://www.figma.com/design/Cey1gMsEttmVymiCJlpdeU?node-id=2332-1644) |
| InfoRow | 라벨 : 값 한 줄 (상품 상태, 거래 방식 등). `Components / Detail` 섹션 | [2332:1651](https://www.figma.com/design/Cey1gMsEttmVymiCJlpdeU?node-id=2332-1651) |
| BottomActionBar | 화면 하단 고정 행동 바 (Purchase: 찜+보조+주 버튼, Single: 주 버튼 하나). `Components / Detail` 섹션 | [2332:1673](https://www.figma.com/design/Cey1gMsEttmVymiCJlpdeU?node-id=2332-1673) |
| ImageGallery | 상품 사진 + 넘김 표시(1 / 3). `Components / Detail` 섹션 | [2332:1674](https://www.figma.com/design/Cey1gMsEttmVymiCJlpdeU?node-id=2332-1674) |

### 아이콘·이미지

| 항목 | 설명 | Figma |
|---|---|---|
| Icon/* | 검색, 알림, 찜, 홈, 요청, 채팅, 사용자, 화살표, 뒤로가기(Chevron Left), 공유(Share) 등 아이콘 모음 | [Components / Home 섹션](https://www.figma.com/design/Cey1gMsEttmVymiCJlpdeU?node-id=2218-1164) |
| Image/Shortcut/* | 바로가기 카드용 일러스트 (나눔, 대여) | [Components / Home 섹션](https://www.figma.com/design/Cey1gMsEttmVymiCJlpdeU?node-id=2218-1164) |
