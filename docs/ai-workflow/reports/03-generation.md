# 3단계 · 생성 (Generation) 보고서

- 프롬프트: [prompts/03-generation.md](../prompts/03-generation.md)
- 상세 보고: [08 홈 구현 결과](상세/08-홈-구현-결과.md) · [10 실행 · 기본 테스트](상세/10-웹-구현-실행-테스트.md) · [14 무료 사진 교체](상세/14-무료사진-교체.md)
- 증거: [최종 홈 402](../evidence/15-최종-홈-402.jpg) · [홈 펼침](../evidence/15-최종-홈펼침-402.jpg) · [새 사진 8장](../evidence/14-무료사진-8장.png)
- 승인 상태: ✅ 구현 승인 (08), 사진 교체 요청 (14)

## 만든 순서와 파일

| 순서 | 내용 | 파일 |
|---|---|---|
| 1 | 디자인 토큰 · 글자 스타일 | `src/styles/tokens.css`, `typography.css`, `base.css` |
| 2 | 공통 컴포넌트 | `src/components/` Button · Tag · Meta · IconButton · HeartToggle · MaskIcon · Card(급구 · 바로가기 · 매물) · SectionHeader · TabsCategory · Header · NavBar |
| 3 | 레이아웃 | `src/layout/PhoneFrame.tsx` (폰 틀 · 상태바 · 홈 바) |
| 4 | 페이지 | `src/pages/Home/HomeScreen.tsx` (홈 ↔ 펼침 전환, 끌기 · 휠 · 탭), `src/App.tsx` (주소) |
| 5 | 데이터 · 이미지 | `src/data/home.ts`, `src/assets/` (아이콘 26 · 이미지 13) |

## 기능

- 찜 하트 켜기/끄기, 카테고리 탭 선택, 하단바 선택 표시(Indicator 이동)
- 탭 누르기 · 위로 끌기 · 휠 → 펼침, 뒤로가기 · 브라우저 뒤로 → 홈
- 키보드(Tab · Space · Enter), 포커스 링, 펼침 때 가려진 영역 `inert`
- 360보다 좁은 화면은 줄어들게, PC · 태블릿은 가운데 폰 틀

## 실행

```bash
npm install
npm run dev      # 개발 서버
npm run build    # dist/ 생성
```

실행 결과: 개발 서버 · 빌드본 모두 화면 · 콘솔 오류 0 ([상세 10](상세/10-웹-구현-실행-테스트.md)).

## 사진 교체 (14)

처음 쓴 매물 사진 8장은 사용자가 중고거래 앱에서 캡처한 것이라 공개 전에 상업적 이용이 가능한 무료 사진(Unsplash 6 · Pexels 2)으로 바꿈. 작가 · 링크는 [상세 14](상세/14-무료사진-교체.md).

## 추가 · 17 하단바 작동 · Figma 화면 모두 연결 (2026-12-09)

- 하단바 5개 이동 + 선택 아이콘 채움, 판매 · 구매 · 급구 · 대여소 · 학교 인증 흐름 26개 화면 연결
- 상세: [보고 17](상세/17-화면-연결.md) (검사 결과 · Figma와 다른 점 W1~W12 포함)
