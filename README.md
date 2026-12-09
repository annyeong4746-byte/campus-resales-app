# 캠퍼스마켓 · 대학생 중고거래 앱 (웹 구현)

대학생끼리 중고 물건을 사고팔고 빌리는 모바일 앱 **캠퍼스마켓**의 홈 화면을 Figma 디자인 그대로 웹으로 구현한 프로젝트입니다.
디자인 시스템(토큰 · 컴포넌트 계약)을 먼저 정하고, AI(Claude)와 함께 **조사 → 결정 → 생성 → 검증** 4단계로 작업한 과정을 모두 기록했습니다.

| 링크 | 주소 |
|---|---|
| 사이트 (GitHub Pages) | https://annyeong4746-byte.github.io/campus-resales-app/ |
| 저장소 | https://github.com/annyeong4746-byte/campus-resales-app |

![홈 화면 (아이폰 17 · 402×874)](docs/ai-workflow/evidence/15-최종-홈-402.jpg)

## 구현한 화면

| 화면 | 주소 | 내용 |
|---|---|---|
| 홈 | `#/` | 학교 선택 헤더, 급구 요청 카드(좌우 슬라이드), 무료나눔 · 대여소 바로가기, 카테고리 탭, 오늘의 알뜰 매물, 추천 매물, 하단 메뉴 |
| 홈 · 펼침 | `#/home/expanded` | 매물 목록을 위로 끌어올리거나 탭을 누르면 펼쳐지는 화면, 뒤로가기 |

- 기준 기기: 아이폰 17 (402×874). 360 이상 폰에서는 Figma와 같은 크기, 360보다 좁은 화면(폴드 접힘 등)은 잘리지 않게 줄어듭니다.
- PC · 태블릿에서는 가운데 폰 모양 틀 안에 보입니다.
- 찜 하트, 카테고리 탭, 하단 메뉴 선택, 끌어올리기 · 휠로 펼치기, 키보드 조작을 지원합니다.

## 기술

- React 19 · TypeScript · Vite · React Router (해시 주소)
- CSS Modules + 디자인 토큰(`src/styles/tokens.css`, 이름은 [DESIGN.md](DESIGN.md) 그대로)
- 검사: oxlint(Lint), Vitest + Testing Library(자동 테스트), axe-core(접근성)

## 실행 방법

[Node.js](https://nodejs.org) 20 이상이 필요합니다.

```bash
npm install        # 처음 한 번
npm run dev        # 개발 서버 → 터미널에 나온 주소(보통 http://localhost:5173)를 브라우저로 열기
```

| 명령 | 하는 일 |
|---|---|
| `npm run dev` | 개발 서버 |
| `npm run build` | 배포용 파일을 `dist/`에 만들기 |
| `npm run preview` | 만든 배포 파일 미리보기 |
| `npm run check` | 타입 검사 → Lint → 자동 테스트(20개, 접근성 포함) → 빌드를 한 번에 |

## 폴더 구조

```
src/
  styles/        디자인 토큰 · 글자 스타일
  components/    Button, Card(급구 · 바로가기 · 매물), Header, NavBar, Tabs, Tag 등 공통 컴포넌트
  layout/        폰 틀 · 상태바 · 홈 바
  pages/Home/    홈 · 홈 펼침 화면
  data/home.ts   화면에 보이는 예시 데이터
  assets/        아이콘 · 3D 일러스트 · 매물 사진
  test/          자동 테스트 · 접근성 검사
DESIGN.md        디자인 규칙 (색 · 글자 · 간격 · 컴포넌트)
contracts/       컴포넌트 계약 (허용 값 · 상태 · 접근성)
docs/ai-workflow/  단계별 프롬프트 원문 · 보고서 · 검증 증거
```

## 작업 기록 (4단계)

모든 단계의 **프롬프트 원문 → 보고서(결과 · 근거 · 미해결 · 승인 상태) → 증거**를 같은 번호로 남겼습니다. 전체 표는 [docs/ai-workflow/README.md](docs/ai-workflow/README.md)에 있습니다.

| 단계 | 프롬프트 원문 | 보고서 |
|---|---|---|
| 1. 조사 | [01-research](docs/ai-workflow/prompts/01-research.md) | [01-research](docs/ai-workflow/reports/01-research.md) |
| 2. 결정 | [02-decision](docs/ai-workflow/prompts/02-decision.md) | [02-decision](docs/ai-workflow/reports/02-decision.md) |
| 3. 생성 | [03-generation](docs/ai-workflow/prompts/03-generation.md) | [03-generation](docs/ai-workflow/reports/03-generation.md) |
| 4. 검증 | [04-verification](docs/ai-workflow/prompts/04-verification.md) | [04-verification](docs/ai-workflow/reports/04-verification.md) (PASS · FAIL · WARNING · NOT TESTED) |

### 검증 결과 요약 ([전체 표](docs/ai-workflow/reports/04-verification.md))

- 최종 판정: PASS 41 · FAIL 0 · WARNING 6 · NOT TESTED 2 · N/A 4

- `npm run check`: 타입 · Lint 오류 0, 자동 테스트 20/20, 접근성(axe, WCAG 2.1 A · AA) 위반 0 → [결과](docs/ai-workflow/evidence/15-검사-결과.md)
- Figma 원본과 위치 · 크기 1px 이내 ([보고 11](docs/ai-workflow/reports/상세/11-비교-검증.md))
- 글자 대비: 빨강 글자를 #d13e3f로 바꿔 4.70:1 ([보고 12](docs/ai-workflow/reports/상세/12-빨강-진하게.md))
- 화면 크기: 320 · 360 · 402 · 768 · 1024 · 1920에서 잘림 없음

| 360 | 홈 펼침 | 태블릿 |
|---|---|---|
| ![360](docs/ai-workflow/evidence/15-최종-홈-360.jpg) | ![펼침](docs/ai-workflow/evidence/15-최종-홈펼침-402.jpg) | ![태블릿](docs/ai-workflow/evidence/15-최종-태블릿-768x1024.jpg) |

## 사진 출처

매물 사진 8장은 상업적 이용이 가능한 무료 사진(Unsplash · Pexels)입니다. 사진별 작가 · 링크는 [보고 14](docs/ai-workflow/reports/상세/14-무료사진-교체.md)에 있습니다.

> 처음 작업 때 쓴 예시 사진이 찍힌 캡처(상세 보고 01 · 07 · 08 · 11 · 13의 이미지)는 저작권 문제로 저장소에 올리지 않았습니다. 해당 보고서의 이미지 링크는 열리지 않으며, 같은 내용의 최종 캡처는 `15-최종-*` 파일로 대신합니다.
