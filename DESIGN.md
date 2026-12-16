---
version: alpha
name: 캠퍼스마켓
description: 대학생 전용 중고거래 앱의 디자인 시스템. 토큰 원본은 Figma 변수와 텍스트 스타일.
colors:
  surface-neutral-primary: "#ffffff"
  surface-neutral-pressed: "#f3f3f5"
  surface-neutral-disabled: "#f3f3f5"
  surface-neutral-secondary: "#f3f3f5"
  surface-neutral-inverse: "#2b3444"
  surface-neutral-inverse-pressed: "#1a1b23"
  surface-brand-primary: "#d1f043"
  surface-brand-primary-pressed: "#b1cd2e"
  surface-brand-subtle: "#f1fbe5"
  surface-danger-primary: "#fa5252"
  surface-danger-primary-pressed: "#d13e3f"
  surface-danger-subtle: "#ffefed"
  surface-overlay-scrim: "#1a1b23"
  surface-overlay-strong: "#1a1b23"
  surface-overlay-glass: "#1a1b23"
  surface-overlay-subtle: "#1a1b23"
  foreground-neutral-primary: "#1a1b23"
  foreground-neutral-secondary: "#666666"
  foreground-neutral-tertiary: "#767676"
  foreground-neutral-disabled: "#989898"
  foreground-neutral-muted: "#bbbbbb"
  foreground-inverse-primary: "#ffffff"
  foreground-inverse-secondary: "#dfdfdf"
  foreground-brand-primary: "#d1f043"
  foreground-brand-strong: "#4c5a06"
  foreground-danger-primary: "#fa5252"
  foreground-rating-filled: "#ffb020"
  foreground-rating-empty: "#dfdfdf"
  border-neutral-primary: "#dfdfdf"
  border-neutral-subtle: "#f3f3f5"
  border-neutral-inverse: "#2b3444"
typography:
  "Heading/Page/Default":
    fontFamily: Pretendard
    fontSize: 28px
    fontWeight: 600
    lineHeight: 36px
    letterSpacing: -0.2px
  "Heading/Section/Default":
    fontFamily: Pretendard
    fontSize: 18px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: -0.2px
  "Body/Strong/Large":
    fontFamily: Pretendard
    fontSize: 16px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: 0px
  "Body/Medium/Default":
    fontFamily: Pretendard
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0px
  "Body/Medium/Small":
    fontFamily: Pretendard
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0px
  "Label/Strong/Default":
    fontFamily: Pretendard
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0px
  "Label/Strong/Small":
    fontFamily: Pretendard
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0px
  "Price/Strong/XLarge":
    fontFamily: Pretendard
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: -0.2px
  "Price/Strong/Large":
    fontFamily: Pretendard
    fontSize: 16px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: -0.2px
  "Price/Strong/Default":
    fontFamily: Pretendard
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: -0.2px
  "Caption/Regular/Default":
    fontFamily: Pretendard
    fontSize: 12px
    fontWeight: 400
    lineHeight: 16px
    letterSpacing: 0px
  "Caption/Medium/Small":
    fontFamily: Pretendard
    fontSize: 10px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0px
  "Caption/Regular/Small":
    fontFamily: Pretendard
    fontSize: 10px
    fontWeight: 400
    lineHeight: 16px
    letterSpacing: 0px
  "Caption/Badge/Tiny":
    fontFamily: Pretendard
    fontSize: 8px
    fontWeight: 400
    lineHeight: 15px
    letterSpacing: 0px
spacing:
  spacing-scale-0: 0px
  spacing-scale-2: 2px
  spacing-scale-4: 4px
  spacing-scale-6: 6px
  spacing-scale-8: 8px
  spacing-scale-10: 10px
  spacing-scale-12: 12px
  spacing-scale-14: 14px
  spacing-scale-16: 16px
  spacing-scale-20: 20px
  spacing-scale-32: 32px
rounded:
  radius-scale-10: 10px
  radius-scale-12: 12px
  radius-scale-16: 16px
  radius-scale-20: 20px
  radius-scale-full: 9999px
elevation:
  "elevation/shadow/card": "0 4px 8px rgba(26,27,35,0.16)"
  "elevation/shadow/sheet": "0 -2px 12px rgba(26,27,35,0.16)"
  "elevation/blur/glass": "background-blur 16px"
  "elevation/blur/scrim": "background-blur 10px"
  "elevation/glass/nav": "glass 4px (하단바 전용)"
---

# DESIGN.md

## Overview

캠퍼스마켓은 네이비 중립색(`surface-neutral-inverse`, #2b3444)과 라임 브랜드색(`surface-brand-primary`) 두 축으로 행동을 구분하고, 알약형 버튼으로 행동을 표시합니다.
색, 글자, 간격, 반경은 위 Frontmatter의 Semantic 토큰 이름으로 말합니다. 색은 쓰임새(surface, foreground, border)로, 간격은 `spacing-scale`, 반경은 `radius-scale`, 글자는 Heading · Body · Label · Price · Caption 스타일로 나뉩니다.

## Colors

색 토큰은 이름이 쓰임새를 말합니다. 면은 `surface-*`, 글자와 아이콘은 `foreground-*`, 테두리는 `border-*`에서 고릅니다.

Button에서 확정된 쓰임은 다음과 같습니다.
- 가장 주된 행동은 `surface-neutral-inverse` 면 위에 `foreground-inverse-primary` 글자를 씁니다.
- 브랜드 강조가 필요한 행동은 `surface-brand-primary` 면을 씁니다.
- 덜 강조할 행동은 `surface-neutral-primary` 면과 `border-neutral-primary` 테두리를 씁니다.
- 눌린 상태는 각 면의 `-pressed` 토큰으로, 비활성 상태는 `surface-neutral-disabled`와 `foreground-neutral-disabled`로 바꿉니다.

변형별 정확한 조합은 Components의 계약 파일에서 확인합니다.

Button 밖에서 확정된 쓰임은 다음과 같습니다. (2026-12-09 반영)
- **내 말풍선(ChatBubble Sent)과 채운 주 행동 버튼**은 `surface-neutral-inverse`(네이비)를 씁니다. 검정(#1a1b23)으로 채우지 않습니다.
- **검은 테두리만 있는 버튼**(카테고리 버튼 등)은 `border-neutral-inverse`를 씁니다.
- **선택 표시**(Chip Selected, 캘린더 선택 날짜, 후기 선택 칩)는 `surface-neutral-inverse` 면 + `border-neutral-inverse` 테두리 + `foreground-inverse-primary` 글자입니다.
  - 예외: **하단바(NavBar)의 선택 탭**은 라임(`surface-brand-primary`) Indicator를 씁니다.
- **판매중 상태 뱃지**(`Tag/Status` 판매중)는 `surface-brand-subtle` 면 + `foreground-brand-strong` 글자입니다. 예약중·거래완료는 기존 색을 유지합니다.
- **카드 안 영역 구분선**은 `border-neutral-subtle`을 씁니다. 화면 전체를 나누는 선은 `border-neutral-primary`입니다.
- **연한 회색 안내 박스·섹션 사이 띠**는 `surface-neutral-secondary`를 씁니다.
- **할인율·절약 표시**(예: '84% 절약', '64%')는 `foreground-danger-primary` 볼드입니다. 초록(`foreground-brand-strong`)은 판매중 같은 상태 뱃지에만 씁니다.
- **긴급 표시**: '지금 급구' 알약 배경 후보는 `surface-danger-subtle`, 급구 상세의 남은 시간은 `foreground-danger-primary` 볼드입니다.
- **취소처럼 되돌리기 어려운 보조 행동**은 흰 바탕 + `border-neutral-primary` 테두리 + `foreground-danger-primary` 글자입니다. 회색 글자는 비활성처럼 보여서 쓰지 않습니다.
- **입력 전 전송 버튼**은 `surface-neutral-disabled` 면 + `foreground-neutral-muted` 아이콘입니다. `foreground-neutral-disabled`는 비활성 버튼 글자용이라 아이콘에는 쓰지 않습니다.

2026-12-08에 확정된 쓰임은 다음과 같습니다. (12-09 규칙과 다르면 12-09가 우선)
- **라임 버튼**(`surface-brand-primary`, Button `Alternative Action`)은 흐름을 다음 단계로 넘기는 핵심 전환 행동에만, **한 화면에 하나**만 씁니다. 예: 구매하기, 약속 제안하기, 결제하기, 구매 확정하기, 후기 보내기, 빌려주기, 반납 확인하기, 등록하기, 대여 신청하기, 인증하기.
- **위험 행동**(Button `Type=Danger`, 빨강)은 되돌릴 수 없는 행동에만, **확인 창(`Dialog`) 안에서만** 씁니다. 화면 위에 바로 두지 않습니다.
- **선택 표시에 라임을 쓰지 않습니다.** 라디오·체크박스·Chip·날짜·결제 타일의 선택은 진한 색(지금은 12-09 규칙대로 네이비)입니다. 라임은 흰 배경 대비 1.29:1이라 선택 표시로 알아보기 어렵습니다.
- **화면 바탕·섹션 사이 면·채팅 배경**은 `surface-neutral-secondary`입니다.
- **별점**은 `foreground-rating-filled`(#ffb020, Atomic `Yellow500`)와 `foreground-rating-empty`(#dfdfdf)만 쓰고, 이 두 토큰은 별점 밖에서 쓰지 않습니다.
- **라임 체크 원이 있는 완료 화면**은 버튼을 라임으로 하지 않습니다(시선이 나뉨). 학교 인증 완료 화면은 아직 라임 버튼이며 결정 대기입니다.

## Typography

글꼴은 Pretendard 하나이고, 스타일 이름이 역할을 말합니다(Heading, Body, Label, Price, Caption).
Button 라벨은 Medium은 `Label/Strong/Small`, Large는 `Label/Strong/Default`를 씁니다. 다른 스타일의 쓰임은 아직 확정되지 않았습니다.

## Layout & Spacing

간격은 `spacing-scale-*` 토큰에서만 고릅니다.
Button 안쪽 여백과 라벨·아이콘 사이 간격은 Button 계약에 정해진 토큰을 따릅니다.
상태바·홈 바처럼 OS가 그리는 영역은 토큰·스타일 규칙에서 제외합니다.

화면 패턴 (2026-12-09 반영):
- **완료 화면**(판매하기 등록 완료, 반납 정산 완료, 대여소 신청 완료)은 같은 틀입니다. 바탕 `surface-neutral-secondary`, 흰 요약 카드(`radius-scale-16`, 옅은 그림자, 안쪽 여백 `spacing-scale-20`, 카드 안 구분선 `border-neutral-subtle`). 체크·제목·카드 묶음을 헤더와 하단 버튼 사이에서 세로 가운데 정렬하고(위 `spacing-scale-0`, 아래 `spacing-scale-32`), 오른쪽 네이비 버튼은 다음에 할 행동(내 글 보기, 후기 남기기, 대여 내역 보기)입니다.
- **하단바가 있는 화면**(홈, 홈 펼침, 구해요, 채팅 목록, 마이)은 하단바를 화면 기준 x 21, y 786에 두고 스크롤 때 고정합니다.
- **홈 펼침**: 카테고리를 누르거나 흰 시트를 위로 끌면 펼침 화면으로 바뀝니다(Smart Animate, Ease out 350ms). 상태바·뒤로가기·검색/알림/찜·카테고리 탭·하단바는 고정이고 콘텐츠만 스크롤됩니다.
- **목록 화면 스크롤**: 상단(제목·필터)은 흰 바탕으로 고정하고, 목록 아래에 FAB와 하단바 높이만큼(170px) 여백을 둬서 마지막 줄이 가려지지 않게 합니다.

## Elevation

- 카드 기본 그림자는 `elevation/shadow/card`입니다.
- 완료 화면 요약 카드처럼 그림자가 무거워 보이는 곳은 `0 4px 16px rgba(26,27,35,0.06)`을 씁니다. 타임라인 동그라미는 `0 2px 6px rgba(26,27,35,0.08)`입니다. 두 값은 아직 스타일로 등록하지 않았습니다(`elevation/shadow/subtle` 후보).
- 하단바만 `elevation/glass/nav` 유리 효과를 쓰고, 바탕은 `surface-overlay-strong` 90%입니다.

## Shapes

모서리는 `radius-scale-*` 토큰에서 고릅니다.
Button은 Medium이 `radius-scale-full`(알약형), Large가 `radius-scale-12`입니다.
완료 화면의 요약 카드는 `radius-scale-16`, 카드 안 회색 박스(받을 금액 등)는 `radius-scale-12`입니다.

## Components

| 컴포넌트 | 언제 쓰나 | 계약 |
|---|---|---|
| Button | 화면에서 행동을 실행할 때. Type으로 강조 정도(Main Action, Alternative Action, Outlined, Text, Danger)를 고르고, State는 Default, Pressed, Disabled 중 하나 | [`contracts/Button.contract.md`](contracts/Button.contract.md) |

Button의 확정 사항:
- Type은 Main Action, Alternative Action, Outlined, Text, Danger 다섯 가지입니다(변형 30개). `Text`는 배경 없는 글자 버튼, `Danger`는 확인 창 안의 되돌릴 수 없는 행동 전용입니다.
- State는 Default, Pressed, Disabled 세 가지입니다.
- Size는 Medium, Large 두 가지입니다. Medium(높이 32)은 카드·목록 안의 작은 행동에, Large(높이 48)는 로그인처럼 화면 폭을 채우는 주요 행동에 씁니다.
- 모든 Type이 1px 안쪽 테두리를 갖습니다. Main Action은 테두리를 배경과 같은 토큰으로 칠해 보이지 않게 합니다. 그래서 Type이 달라도 크기가 같습니다.
- 아이콘 슬롯은 12×12이고, 기본 아이콘은 `Icon/Chevron Right`입니다.

2026-12-15에 새로 생긴 컴포넌트 · 보증금(계약 파일은 아직 없음, 자세한 내용은 [`contracts/index.md`](contracts/index.md)):
- 급구 대여 보증금: 빌려주는 사람이 대여 요청을 수락할 때 물건 값 구간을 고르면 보증금이 정해집니다. 앱이 보관했다가 반납이 확인되면 빌린 학우에게 돌려줍니다. 빌리는 사람은 고르지 않고, '없음' 선택지는 없습니다.
- 구간과 보증금: 3만 원 미만 5,000원 · 3~10만 원 10,000원(기본 선택) · 10만 원 이상 30,000원.
- `Chip/Deposit`: `State=Default`(`surface-neutral-primary` + `border-neutral-primary` 1px), `State=Selected`(`surface-neutral-inverse` 면 · `border-neutral-inverse` + `foreground-inverse-primary` 글자). 선택은 네이비, 라임 금지. 텍스트 속성 `Range`(Label/Strong/Default), `Amount`('보증금' Body/Medium/Small `foreground-neutral-secondary` + 금액 Label/Strong/Small). 안쪽 위아래 16 · 좌우 12, 줄 사이 6, 모서리 10. 빌려주기 확인 시트에서 가로 3칸(폭 균등, 사이 8), 위에 제목 '새로 사면 얼마짜리 물건인가요?'(14 Medium, `foreground-neutral-primary`)와 '보증금은 반납이 확인되면 학우에게 돌려줘요'(12, `foreground-neutral-secondary`).
- `Banner/Deposit`: 대여 채팅의 `Banner/Appointment` 바로 아래 전체 폭 띠. `surface-brand-subtle` 바탕, 왼쪽 6px 점 `foreground-brand-strong`, 텍스트 속성 `Status`('보증금 10,000원 보관 중', Label/Strong/Small `foreground-neutral-primary`) + '· 반납하면 학우에게 돌려줘요'(Body/Medium/Small `foreground-neutral-secondary`). 위아래 8 · 좌우 16.
- 정산 완료 요약 카드 마지막에 `InfoRow` 한 줄 '보증금 · 10,000원 학우에게 반환 완료'(새 컴포넌트 아님).

2026-12-17에 정한 거래 · 결제 문구 (새 컴포넌트 없음):
- 거래 방식(만나는 것)은 '캠퍼스 직거래' 하나입니다. 택배는 없습니다.
- 결제 방식(돈)은 '만나서 결제' · '앱으로 미리 결제'입니다. '직거래'를 결제 방식 이름으로 쓰지 않습니다('직거래 약속'처럼 만나는 것을 뜻할 때는 그대로).
- 판매 가격 화면의 칩 묶음 제목은 '결제 방식', 기본 선택은 '앱으로 미리 결제'입니다.
- 상품 상세 · 판매 등록 완료의 표시는 '캠퍼스 직거래 · 미리 결제 가능'입니다.
- 미리 결제하면 앱이 돈을 보관하고, 만나서 구매 확정을 눌러야 판매자에게 전달됩니다.

2026-12-09에 바뀌거나 새로 생긴 컴포넌트(계약 파일은 아직 없음, 자세한 내용은 [`contracts/index.md`](contracts/index.md)):
- `NavBar`: 속성이 `Style`(Dot, Bubble) × `Selected`(홈, 구해요, 판매하기, 채팅, 마이)입니다. Bubble은 라임 `Indicator` 레이어 하나가 선택 탭 아래로 움직입니다.
- `NavItem`: `State=Active`(기본)와 `State=Selected`(진한 아이콘·글자, 바탕 없음)가 있습니다.
- `Card/Urgent`: `Amount Label` 켜기/끄기가 생겼고, 기본값은 꺼짐입니다.
- `Card/Shortcut`: `Type=Single`, `Type=Combined`(무료나눔·대여소 한 장)가 있습니다.
- `Header`: `Theme` 속성이 생겼습니다. `Main/OnImage`(홈 사진 위), `Main/Light`(흰 화면 탭), `Sub/Light`입니다.
- `FAB/Sell`: `Type=Extended`(아이콘 + 라벨, 구해요의 '요청하기')가 생겼습니다.
- 새로 등록: `ListItem/Chat`, `ListItem/Menu`, `Icon/Pencil`.
- `FAB/Sell` Extended의 라벨은 구해요에서 '글쓰기'이고, 아이콘은 `Icon/Pencil`입니다(Icon 속성으로 교체).
- `ListItem` Profile: `Show Action`을 켜면 오른쪽 끝에 '프로필 보기 ›'(Caption, `foreground-neutral-secondary` + 16px 화살표)가 나옵니다. 급구 상세·판매 상세에서 켜져 있습니다.
- `Card/Appointment` Confirmed: '약속이 확정됐어요'가 제목 오른쪽 알약 뱃지(`surface-brand-subtle` + `foreground-brand-strong`, 12px 볼드)로 올라갔습니다. '변경'은 `surface-neutral-secondary` 채움·테두리 없음·`foreground-neutral-primary` SemiBold, '취소'는 흰 바탕·`border-neutral-primary`·`foreground-danger-primary`입니다. 지도 보기와 버튼 사이는 16px입니다.
- `Input/Search` Message Default: 전송 아이콘이 `foreground-neutral-muted`입니다.

2026-12-08에 바뀌거나 새로 생긴 컴포넌트(계약 파일은 아직 없음, 자세한 내용은 [`contracts/index.md`](contracts/index.md)):
- `Button`: `Type=Text`(6개), `Type=Danger`(6개)가 생겨 변형이 30개입니다.
- `Input`: `Type` 속성이 생겼습니다. `Single`(+`State=Error`, Helper 문구), `Multiline`, `WithButton`입니다. Error 테두리는 테두리용 빨강 토큰이 없어 `foreground-danger-primary`를 씁니다.
- `Card/Appointment`: `State=Review`, `Done`(구매 확정), `Rental`(대여·반납 확인)이 생겼고, 1px 테두리가 있습니다.
- `Calendar/Day`: `RangeStart`·`RangeMiddle`·`RangeEnd`가 생겼습니다. 기간 띠는 칸 밖으로 8px 넘쳐 이어집니다.
- `ListItem/Radio`: `State=Action`이 생겼습니다.
- `Divider`: `Type=Label`은 양옆 선 + 가운데 회색 날짜 글자입니다(알약 배경 없음).
- `Banner/Appointment`: 흰 배경, 그림자 없음.
- `Logo/Payment`: 72×28 고정 자리 + 가운데 `Image` 자식 구조입니다. 토스 72×28, 카카오·네이버 알약 62×24.
- 새로 등록: `Tile/Payment`(결제 수단 2×2 타일, 선택은 1.5px 진한 테두리), `Dialog`(제목·설명·Outlined + Danger), `BottomSheet/Content/PurchaseConfirm`, `Rating/Star`(Filled·Empty 28px), `Select`, `Menu/Place`, `Upload/Photo`(점선 사진 추가 칸), `Progress/Step`(3단계 막대).
- Notice, InfoRow, Header(Sub), ListItem, Input/Search, ChatBubble 등에 켜기/끄기 옵션(Show Icon, Show Chevron, Show Verified/Subtitle, Show Status, Show Attach, Show Read 등)이 생겼고, 모두 기본 꺼짐입니다.

다른 컴포넌트는 계약이 생기면 [`contracts/index.md`](contracts/index.md)에 추가합니다.

## Do's and Don'ts

**Do**
- Button은 정해진 Type 5가지, State 3가지, Size 2가지(Medium, Large) 안에서만 고릅니다.
- Button 색은 계약에 있는 변형별 토큰 조합을 그대로 씁니다.
- 모든 Button의 1px 테두리를 유지합니다. Main Action은 배경과 같은 토큰으로 칠합니다.
- Button 아이콘은 12×12 아이콘으로만 바꿉니다.

- 라임(`surface-brand-primary`)은 화면마다 핵심 전환 행동 하나에만 씁니다. 예외는 하단바 선택 Indicator와 완료 화면의 체크 마크입니다.
- 하단바 탭 전환은 같은 이름의 `Indicator`를 Smart Animate(Ease out, 300ms)로 옮깁니다. 코드에서는 Indicator를 absolute로 두고 `transform: translateX()`에 `transition: 300ms ease-out`을 줍니다.

**Don't**
- Button에 정의되지 않은 Type, State, Size를 만들지 않습니다.
- Main Action의 테두리를 지우지 않습니다. 지우면 Type마다 크기가 달라집니다.
- Button 아이콘 슬롯에 12×12가 아닌 아이콘을 넣지 않습니다.
- 말풍선·버튼·선택 표시를 #1a1b23(검정)이나 `Semantic Color · Dark (Draft)` 변수로 칠하지 않습니다.
- 하단바 선택 색을 NavItem 바탕에 넣지 않습니다. 바탕을 넣으면 탭 전환 때 Indicator가 미끄러지지 않고 깜빡입니다.
- `Type=Danger` 버튼을 확인 창 밖 화면에 바로 두지 않습니다.
- 라디오·체크박스·Chip·날짜·결제 타일의 선택 표시에 라임을 쓰지 않습니다.
- 간격 24를 쓰지 않습니다. `spacing-scale-24`·`radius-scale-24` 토큰이 없으니 20을 씁니다.
