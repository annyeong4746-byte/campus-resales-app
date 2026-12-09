# Button 컴포넌트 계약 (Contract)

> 이 문서는 디자인 시스템의 **Button**을 화면이나 코드에서 쓸 때 지켜야 할 약속입니다.
> 여기 적힌 속성 값과 토큰만 쓰면 "시스템 안에서" 쓴 것이고, 그 밖의 값을 쓰면 시스템을 우회한 것입니다.
>
> - 작성일: 2026-12-06
> - 수정일: 2026-12-09 (Main Action 색이 #1a1b23 → 네이비 #2b3444로 바뀜, Pressed는 #1a1b23)
> - 보충: 2026-12-09 (12-08에 추가된 `Type=Text`·`Type=Danger` 반영, 변형 30개)
> - 근거: Figma 파일을 읽기 전용으로 조회한 결과 (Figma는 수정하지 않음)

---

## 1. 어디에서 가져오는가 (Source)

| 항목 | 값 |
|---|---|
| Figma 파일 | `Cey1gMsEttmVymiCJlpdeU` — https://www.figma.com/design/Cey1gMsEttmVymiCJlpdeU |
| 페이지 | `중고거래 앱` |
| 섹션 | `Components / Button` |
| 컴포넌트 세트 | `Button` (node `2217:1171`) — [바로가기](https://www.figma.com/design/Cey1gMsEttmVymiCJlpdeU?node-id=2217-1171) |
| 기본(Base) 변형 | `Type=Main Action, Size=Medium, State=Default` (node `2217:1167`) |
| 하위 의존 컴포넌트 | `Icon/Chevron Right` (node `2217:1165`) — 아이콘 슬롯용 12×12 |
| 타이포 스타일 | `Label/Strong/Small` (Pretendard SemiBold 12 / line-height 16 / letter-spacing 0) |

**규칙**
- 화면에서는 반드시 이 세트의 **인스턴스**를 써야 합니다. 복사 후 Detach 하거나, 비슷하게 생긴 사각형+텍스트를 새로 그리지 않습니다.
- 코드에서는 이 컴포넌트에 대응하는 단일 `Button` 컴포넌트 하나만 씁니다. 화면마다 버튼을 새로 만들지 않습니다.

### 변형 30개 (node ID)

| Type \ State | Default | Pressed | Disabled |
|---|---|---|---|
| **Main Action** | `2217:1167` | `2240:1249` | `2240:1253` |
| **Alternative Action** | `2240:1257` | `2240:1261` | `2240:1265` |
| **Outlined** | `2240:1269` | `2240:1273` | `2240:1277` |

위 9개는 `Size=Medium`입니다. 모든 변형의 크기는 84×32 (기본 라벨 "빌려주기" 기준, 가로는 라벨 길이에 따라 늘어남)입니다.

`Size=Large`(높이 48) 변형도 같은 Type×State 9개가 있습니다. `Type=Main Action, Size=Large, State=Default`는 `2284:1165`이고, 나머지 8개는 `2284:1169`~`2284:1197`입니다.

2026-12-08에 추가된 `Text`·`Danger` 변형 12개입니다.

| Type · Size \ State | Default | Pressed | Disabled |
|---|---|---|---|
| **Text · Medium** | `2475:1164` | `2475:1168` | `2475:1172` |
| **Text · Large** | `2475:1176` | `2475:1180` | `2475:1184` |
| **Danger · Medium** | `2532:2793` | `2532:2797` | `2532:2801` |
| **Danger · Large** | `2532:2805` | `2532:2809` | `2532:2813` |

---

## 2. 속성과 허용 값 (Props)

| 속성 | 종류 | 허용 값 | 기본값 | 설명 |
|---|---|---|---|---|
| `Type` | Variant | `Main Action` · `Alternative Action` · `Outlined` · `Text` · `Danger` | `Main Action` | 버튼의 위계. 아래 "Type 고르는 법" 참고 |
| `Size` | Variant | `Medium` · `Large` | `Medium` | Medium 32px / Large 48px |
| `State` | Variant | `Default` · `Pressed` · `Disabled` | `Default` | 상호작용 상태 |
| `Label` | Text | 문자열 (권장: 2~8자, 동사형) | `빌려주기` | 버튼에 보이는 글자 |
| `Show Icon` | Boolean | `true` · `false` | `true` | 라벨 오른쪽 아이콘 표시 여부 |
| `Icon` | Instance swap | 12×12 아이콘 컴포넌트 (기본 `Icon/Chevron Right`) | `Icon/Chevron Right` | 아이콘 교체 슬롯 |

### Type 고르는 법

| Type | 의미 | 한 화면에서 |
|---|---|---|
| `Main Action` | 그 화면의 가장 중요한 행동 (예: 빌려주기, 거래하기) | **최대 1개** |
| `Alternative Action` | 브랜드 강조가 필요한 보조 행동 (라임색) | Main과 나란히 쓸 때는 1개 권장 |
| `Outlined` | 덜 중요한 행동, 취소·더보기 등 | 제한 없음 |
| `Text` | 배경 없이 글자만 있는 가장 약한 행동 (예: 나중에 하기, 더보기) | 제한 없음 |
| `Danger` | 되돌릴 수 없는 행동 (예: 약속 취소, 삭제). **확인 창(`Dialog`) 안에서만** 씀 | 확인 창마다 1개 |

> `Alternative Action`(라임)은 흐름을 다음 단계로 넘기는 핵심 전환 행동에만, 한 화면에 하나만 씁니다. (DESIGN.md Colors 참고)

### State 규칙
- `Pressed`는 **눌리는 동안**에만 보이는 상태입니다. 디자인 시안이나 코드에서 정적으로 고정해 두지 않습니다.
- `Disabled`는 "지금은 누를 수 없음"을 뜻합니다. 왜 못 누르는지 주변에 안내 문구를 함께 둡니다.
- **Focus(키보드 포커스) 상태는 Figma에 아직 없습니다.** 코드에서는 5장의 규칙대로 반드시 구현합니다. (디자인 추가 필요 — 7장 참고)

---

## 3. 연결된 Semantic 토큰

Primitive 값(hex)을 직접 쓰지 않고, 아래 Semantic 토큰 이름으로만 참조합니다. 괄호 안 값은 확인용 참고값입니다.

### 3-1. 공통 (모든 변형)

| 용도 | 토큰 | 값 |
|---|---|---|
| 좌우 패딩 — Medium | `spacing-scale-12` | 12 |
| 상하 패딩 — Medium | `spacing-scale-8` | 8 |
| 좌우 패딩 — Large | `spacing-scale-20` | 20 |
| 상하 패딩 — Large | `spacing-scale-14` | 14 |
| 라벨–아이콘 간격 (Medium·Large) | `spacing-scale-6` | 6 |
| 모서리 반경 — Medium | `radius-scale-full` | 9999 (알약형) |
| 모서리 반경 — Large | `radius-scale-12` | 12 |
| 테두리 두께 | 1px (안쪽) | — |
| 라벨 타이포 — Medium | `Label/Strong/Small` | Pretendard SemiBold 12/16 |
| 라벨 타이포 — Large | `Label/Strong/Default` | Pretendard SemiBold 14/20 |
| 아이콘 크기 | 12×12 | — |

> Figma 설명: "1px 안쪽 테두리를 모든 종류에 둠 — Main은 배경과 같은 토큰으로 테두리를 칠해 보이지 않게 함."
> 즉 **모든 Type이 같은 크기**를 갖도록 테두리를 항상 두고, 색만 바꿉니다. 테두리를 없애면 Type마다 크기가 달라지므로 금지입니다.

### 3-2. 변형별 색 토큰

| Type | State | 배경 | 테두리 | 라벨/아이콘 |
|---|---|---|---|---|
| Main Action | Default | `surface-neutral-inverse` (#2b3444) | `surface-neutral-inverse` | `foreground-inverse-primary` (#ffffff) |
| Main Action | Pressed | `surface-neutral-inverse-pressed` (#1a1b23) | `surface-neutral-inverse-pressed` | `foreground-inverse-primary` |
| Main Action | Disabled | `surface-neutral-disabled` (#f3f3f5) | `surface-neutral-disabled` | `foreground-neutral-disabled` (#989898) |
| Alternative Action | Default | `surface-brand-primary` (#d1f043) | `surface-brand-primary` | `foreground-neutral-primary` (#1a1b23) |
| Alternative Action | Pressed | `surface-brand-primary-pressed` (#b1cd2e) | `surface-brand-primary-pressed` | `foreground-neutral-primary` |
| Alternative Action | Disabled | `surface-neutral-disabled` | `surface-neutral-disabled` | `foreground-neutral-disabled` |
| Outlined | Default | `surface-neutral-primary` (#ffffff) | `border-neutral-primary` (#dfdfdf) | `foreground-neutral-primary` |
| Outlined | Pressed | `surface-neutral-pressed` (#f3f3f5) | `border-neutral-primary` | `foreground-neutral-primary` |
| Outlined | Disabled | `surface-neutral-primary` | `border-neutral-primary` | `foreground-neutral-disabled` |
| Text | Default | 없음 (투명) | 없음 (투명) | `foreground-neutral-secondary` (#666666) |
| Text | Pressed | `surface-neutral-pressed` (#f3f3f5) | 없음 (투명) | `foreground-neutral-secondary` |
| Text | Disabled | 없음 (투명) | 없음 (투명) | `foreground-neutral-disabled` (#989898) |
| Danger | Default | `surface-danger-primary` (#fa5252) | `surface-danger-primary` | `foreground-inverse-primary` (#ffffff) |
| Danger | Pressed | `surface-danger-primary-pressed` (#d13e3f) | `surface-danger-primary-pressed` | `foreground-inverse-primary` |
| Danger | Disabled | `surface-neutral-disabled` (#f3f3f5) | `surface-neutral-disabled` | `foreground-neutral-disabled` |

> Text·Danger 값은 Figma 변형에 연결된 변수를 읽어 적었습니다(2026-12-09). Text 변형의 1px 테두리는 색 변수가 연결돼 있지 않아 투명으로 봤습니다.

---

## 4. 제대로 썼는지 확인하는 방법 (Checklist)

### 4-1. Figma 시안 리뷰

- [ ] 버튼이 `Button` 세트(2217:1171)의 **인스턴스**다. (레이어 패널 아이콘이 ◇ 인스턴스 모양, Detach 흔적 없음)
- [ ] `Type`·`Size`·`State`가 2장의 허용 값 중 하나다.
- [ ] 한 화면에 `Main Action`이 1개 이하다.
- [ ] 정적 시안에 `Pressed` 상태가 쓰이지 않았다. (인터랙션 설명용 스펙 화면은 예외)
- [ ] 라벨은 `Label` 속성으로 바꿨다. (텍스트 레이어를 직접 고치거나 글꼴·크기를 덮어쓰지 않음)
- [ ] 아이콘은 `Show Icon`/`Icon` 속성으로만 바꿨다. 12×12 아이콘 컴포넌트를 썼다.
- [ ] 인스턴스의 배경·테두리·글자 색, 패딩, 반경을 덮어쓴(override) 곳이 없다.
  - 확인법: 인스턴스 선택 → 오른쪽 패널에 "Reset all changes"가 뜨면 덮어쓴 것이 있음.
- [ ] `Disabled` 버튼 근처에 "왜 비활성인지" 안내가 있다.

### 4-2. 코드 리뷰

- [ ] 공용 `Button` 컴포넌트를 import 해서 썼다. `<div onClick>`이나 스타일만 입힌 `<a>`로 버튼을 흉내 내지 않았다.
- [ ] `type`/`size` prop에 2장의 값만 들어간다. (TypeScript라면 유니온 타입으로 강제)
- [ ] `state`는 prop으로 고정하지 않는다. Pressed는 `:active`, Disabled는 `disabled` 속성으로 표현한다.
- [ ] 색·간격·반경·글꼴은 3장의 토큰 변수로만 지정했다. 하드코딩 hex/px가 없다.
  - 확인법: 버튼 관련 파일에서 `#[0-9a-fA-F]{3,6}` 와 `[0-9]+px` 검색 → 결과 0건이어야 함.
- [ ] 아이콘에 `aria-hidden="true"`가 있다. (장식용 아이콘)
- [ ] 키보드로 Tab 이동·Enter/Space 실행·포커스 링이 모두 확인됐다. (5장)
- [ ] 라벨을 2배로 늘리거나 시스템 글자 크기를 200%로 키워도 깨지지 않는다. (5장)

---

## 5. 접근성 요구사항

### 5-1. 키보드

| 요구 | 기준 |
|---|---|
| 네이티브 `<button>` 요소를 쓴다 | 그래야 Tab 이동, Enter·Space 실행이 기본으로 된다 |
| 페이지 이동이면 `<a href>`에 버튼 스타일을 입힌다 | 동작은 `<button>`, 이동은 `<a>` |
| Tab 순서는 화면에서 읽는 순서와 같다 | `tabindex`에 양수를 쓰지 않는다 |
| `Disabled`는 네이티브 `disabled` 속성으로 | 포커스·클릭 모두 막힘. 단, 왜 비활성인지 알려야 하면 `aria-disabled="true"` + 클릭 무시 방식으로 포커스는 유지 |
| 폼 안의 버튼은 `type="button"` / `type="submit"`을 명시 | 의도치 않은 폼 제출 방지 |

### 5-2. 포커스

> Figma에 **Focus 변형이 없습니다.** 디자인이 추가되기 전까지 코드는 아래 규칙을 따릅니다.

- `:focus-visible`일 때 **2px 포커스 링 + 2px 간격(offset)**을 둡니다. 모양은 버튼과 같은 알약형.
- 포커스 링 색은 주변 배경과 **3:1 이상** 대비가 나야 합니다. 흰 배경에서는 `surface-neutral-inverse`(#2b3444) 계열을 권장합니다.
  - 브랜드 라임(#d1f043)은 흰 배경 대비 1.29:1이라 **포커스 링으로 쓰면 안 됩니다.**
- `outline: none`만 쓰고 대체 표시를 두지 않는 것은 금지입니다.
- 포커스 링이 부모의 `overflow: hidden`에 잘리지 않게 합니다.

### 5-3. 긴 텍스트

현재 라벨은 `whitespace-nowrap`(한 줄 고정)이고 가로 폭은 라벨 길이만큼 늘어납니다. 그래서 다음을 지킵니다.

- 라벨은 **짧은 동사형**으로 씁니다. 권장 2~8자 (예: "빌려주기", "채팅하기", "찜하기").
- 버튼이 들어가는 영역에 `max-width`를 두고, 넘치면 **말줄임(…)**보다 **문구를 줄이는 것**을 먼저 합니다.
- 말줄임을 쓸 수밖에 없다면, 전체 라벨이 스크린리더에 그대로 읽히도록 `aria-label`이나 원문 텍스트를 유지합니다.
- 시스템 글자 크기 200% 확대 시 높이가 32px에 고정되어 글자가 잘리면 안 됩니다. 코드에서는 `height` 대신 패딩(`spacing-scale-8`)으로 높이를 만듭니다.
- 아이콘은 라벨 옆에서 줄어들지 않게 `flex-shrink: 0`을 둡니다.

### 5-4. 그 밖의 기준 (참고)

| 항목 | 결과 |
|---|---|
| 글자 대비 — Main Default (#fff / #2b3444) | 12.5 : 1 ✅ |
| 글자 대비 — Main Pressed (#fff / #1a1b23) | 17.1 : 1 ✅ |
| 글자 대비 — Alternative Default (#1a1b23 / #d1f043) | 13.3 : 1 ✅ |
| 글자 대비 — Alternative Pressed (#1a1b23 / #b1cd2e) | 9.5 : 1 ✅ |
| 글자 대비 — Outlined (#1a1b23 / #fff) | 17.1 : 1 ✅ |
| 글자 대비 — Text Default (#666666 / #fff) | 5.7 : 1 ✅ |
| 글자 대비 — Danger Default (#fff / #fa5252) | 3.28 : 1 ❌ AA(4.5:1) 미달 |
| 글자 대비 — Danger Pressed (#fff / #d13e3f) | 4.7 : 1 ✅ |
| 글자 대비 — Disabled (#989898 / #f3f3f5) | 2.6 : 1 (비활성 요소는 WCAG 대비 기준 예외) |
| Outlined 테두리 (#dfdfdf / #fff) | 1.33 : 1 — 라벨 글자가 충분히 진해 버튼임은 알 수 있으나, 테두리만으로 경계를 구분하지 못함 ⚠️ |
| 터치 영역 | Medium은 높이 32px. WCAG 2.2 AA 최소(24px)는 통과. 모바일 권장(44~48px)에는 못 미침 → 코드에서 보이는 크기는 그대로 두고 **눌리는 영역을 44px 이상으로** 넓히는 것을 권장. Large는 48px로 모바일 권장(44~48px) 충족 |
| 아이콘 | 장식용 → `aria-hidden="true"`. 아이콘만 있는 버튼은 이 컴포넌트로 만들지 않음 |

---

## 6. 정상 예시와 반례

### 6-1. 정상 사용 예시 ✅

**Figma**
- 상품 상세 하단: `Button` 인스턴스, `Type=Main Action`, `Label=빌려주기`, `Show Icon=true` (Chevron Right).
- 같은 영역 보조 행동: `Type=Outlined`, `Label=찜하기`, `Show Icon=false`.
- 판매자가 아직 승인 전: `State=Disabled` + 아래에 "판매자 승인 후 빌릴 수 있어요" 안내 문구.

**코드 (React 예시)**
```tsx
<Button type="main" label="빌려주기" showIcon onClick={handleRent} />
<Button type="outlined" label="찜하기" showIcon={false} onClick={handleLike} />

<Button type="main" label="빌려주기" disabled aria-describedby="rent-hint" />
<p id="rent-hint">판매자 승인 후 빌릴 수 있어요</p>
```

```css
/* Button 내부 구현은 토큰만 사용 */
.button--main {
  background: var(--surface-neutral-inverse);
  border: 1px solid var(--surface-neutral-inverse);
  color: var(--foreground-inverse-primary);
  padding: var(--spacing-scale-8) var(--spacing-scale-12);
  gap: var(--spacing-scale-6);
  border-radius: var(--radius-scale-full);
}
.button--main:active { background: var(--surface-neutral-inverse-pressed); border-color: var(--surface-neutral-inverse-pressed); }
.button:focus-visible { outline: 2px solid var(--surface-neutral-inverse); outline-offset: 2px; }
```

### 6-2. 시스템을 우회하는 반례 ❌

| # | 반례 | 왜 문제인가 | 이렇게 고친다 |
|---|---|---|---|
| 1 | 인스턴스를 **Detach** 하고 색·크기를 바꿈 | 원본이 바뀌어도 반영 안 됨, 시스템 밖 버튼이 생김 | 인스턴스로 되돌리고 속성으로만 조정 |
| 2 | 인스턴스 배경을 빨간색(#ff4d4f)으로 덮어써 "삭제" 버튼을 만듦 | 없는 Type을 몰래 만든 것. 토큰에 없는 색 | `Type=Danger`를 `Dialog` 안에서 사용 |
| 3 | 한 화면에 `Main Action` 2~3개 | 무엇이 주 행동인지 알 수 없음 | 하나만 Main, 나머지는 Alternative/Outlined |
| 4 | 시안에 `State=Pressed`를 고정해 "선택됨"처럼 씀 | Pressed는 순간 상태지 선택 상태가 아님 | 선택/토글이 필요하면 Chip·Toggle 등 별도 컴포넌트 |
| 5 | 높이 40px 버튼이 필요해서 패딩을 직접 늘림 | `Size`에 없는 크기를 만든 것 | Size 추가를 디자인 시스템에 요청 |
| 6 | 텍스트 레이어를 직접 고쳐 글꼴을 Bold 14로 바꿈 | `Label/Strong/Small` 스타일 우회 | `Label` 속성으로 글자만 바꿈 |
| 7 | 아이콘 슬롯에 20×20 아이콘이나 이미지를 넣음 | 12×12 슬롯 규격 위반, 정렬 깨짐 | 12×12 아이콘 컴포넌트만 사용 |
| 8 | Main Action의 테두리를 지워 버림 | Type마다 크기가 2px 달라짐 (3-1 규칙 위반) | 테두리는 유지, 배경과 같은 토큰으로 칠함 |
| 9 | 코드: `<div className="btn" onClick={...}>빌려주기</div>` | 키보드로 못 누르고 스크린리더가 버튼으로 읽지 않음 | 공용 `Button`(네이티브 `<button>`) 사용 |
| 10 | 코드: `style={{ background: '#d1f043', borderRadius: 20 }}` | hex·px 하드코딩, 토큰 변경이 반영 안 됨 | `type="alternative"` 사용 |
| 11 | 코드: `.button:focus { outline: none; }` | 키보드 사용자가 현재 위치를 볼 수 없음 | 5-2의 `:focus-visible` 링 유지 |
| 12 | 코드: Disabled를 `opacity: 0.4`로 흉내 냄 | Disabled 토큰 우회, 실제로는 눌림 | `disabled` 속성 + Disabled 토큰 |
| 13 | 라벨에 "판매자에게 채팅으로 문의하고 빌리기" 같은 긴 문장 | 한 줄 고정이라 화면 밖으로 넘침 | "채팅하기"처럼 줄이고 설명은 버튼 밖에 |
| 14 | `Type=Danger`를 확인 창 없이 화면 하단에 바로 둠 | 한 번 눌러 되돌릴 수 없는 일이 생김 | 화면에는 Outlined(빨강 글자) 같은 보조 버튼을 두고, 누르면 `Dialog`에서 Danger로 확인 |

---

## 7. Figma에서 발견한 확인 필요 사항

읽는 중에 발견한 점이며, Figma는 수정하지 않았습니다.

1. **Focus 변형이 없음.** 키보드 포커스 디자인을 `State=Focus`로 추가하는 것을 권장합니다.
2. **`Label`·`Show Icon`·`Icon` 속성이 기본 변형(Main/Default)에만 연결된 것으로 보입니다.** 내보낸 코드 기준으로 Pressed·Disabled와 Alternative·Outlined 변형은 라벨이 "빌려주기"로 고정되어 있고, 아이콘도 속성과 연결되지 않은 별도 레이어였습니다. 그렇다면 State/Type을 바꾸는 순간 라벨이 "빌려주기"로 돌아갈 수 있습니다. Figma에서 각 변형의 텍스트·아이콘 레이어가 같은 속성에 연결되어 있는지 확인이 필요합니다.
3. ~~**`Size`가 Medium 하나뿐**이라 속성이 있어도 고를 값이 없습니다.~~ → `Size=Large`(높이 48) 9개가 추가되어 해결되었습니다. Large는 48px로 모바일 권장(44~48px) 충족.
4. **Outlined 테두리 대비가 1.33:1**로 낮습니다. 흰 배경 위에서 경계가 잘 안 보일 수 있습니다.
5. ~~**위험(삭제 등) 행동용 Type이 없습니다.**~~ → 2026-12-08 `Type=Danger` 추가로 해결.
6. **Danger 기본 글자 대비가 3.28:1**로 AA 미달입니다. 기본 면을 `surface-danger-primary-pressed`(Red600, 4.7:1)로 옮길지 결정 대기입니다.
