# AI 작업 기록 (캠퍼스마켓 코드 구현)

> 각 단계마다 **프롬프트 원문 → 보고(결과 · 근거 · 미해결 · 승인 상태) → 증거 파일**을 같은 번호로 남깁니다.
> 마지막 갱신: 2026-12-17 (KST)

## 과제 제출 형식 (4단계)

| 단계 | 프롬프트 원문 | 보고서 | 포함한 상세 번호 |
|---|---|---|---|
| 1. 조사 | [prompts/01-research.md](prompts/01-research.md) | [reports/01-research.md](reports/01-research.md) | 01 · 02 · 03 |
| 2. 결정 | [prompts/02-decision.md](prompts/02-decision.md) | [reports/02-decision.md](reports/02-decision.md) | 04 · 05 · 06 · 07 · 09 |
| 3. 생성 | [prompts/03-generation.md](prompts/03-generation.md) | [reports/03-generation.md](reports/03-generation.md) | 08 · 10 · 14 · 17 |
| 4. 검증 | [prompts/04-verification.md](prompts/04-verification.md) | [reports/04-verification.md](reports/04-verification.md) (PASS · FAIL · WARNING · NOT TESTED · N/A) | 11 · 12 · 13 · 15 · 16 |

- 4단계 파일은 아래 번호별 기록(`상세/`)을 단계로 묶은 것입니다. 번호별 원본은 그대로 보존합니다.
- 증거 파일은 [evidence/](evidence/)에 있습니다. 옛 예시 사진이 찍힌 캡처(01 · 07 · 08 · 11 · 13)는 저작권 문제로 저장소에 올리지 않았습니다.
- 배포 사이트: https://annyeong4746-byte.github.io/campus-resales-app/

## 기록 규칙

| 규칙 | 내용 |
|---|---|
| 번호 | `상세/NN-제목.md`. prompts와 reports는 같은 번호. 4단계 묶음은 `01-research` ~ `04-verification` |
| prompts/ | 사용자가 입력한 원문 그대로 |
| reports/ | 결과 · 근거 · 미해결 사항 · 승인 상태 |
| evidence/ | 캡처, 측정값 등 근거 파일. 이름 앞에 같은 번호 |
| 보존 | 기존 기록은 지우거나 덮어쓰지 않음 |
| 비밀 정보 | 비밀키 · 토큰 · 이메일 · 개인정보 저장 금지 |
| 조사 · 결정 단계 | 문서 기록만. 구현 코드 수정 금지 |
| GitHub | 최종 검증 후 사용자 승인을 받아 업로드 (보고 15) |

## 진행 상태

| 번호 | 단계 | 프롬프트 | 보고 | 증거 | 상태 |
|---|---|---|---|---|---|
| 01 | 코드 구현 준비 (자료 · 규칙 확인) | [01](prompts/상세/01-구현준비.md) | [01](reports/상세/01-구현준비.md) | [홈 캡처](evidence/01-figma-home-2241-1248.png) | ✅ 보고 완료 · ✅ 범위 승인 (04 D1) |
| 02 | 작업 기록 체계 만들기 | [02](prompts/상세/02-작업기록-체계.md) | [02](reports/상세/02-작업기록-체계.md) | — | ✅ 완료 |
| 03 | Figma 디자인 · 폴더 조사 | [03](prompts/상세/03-디자인-폴더-조사.md) | [03](reports/상세/03-디자인-폴더-조사.md) | [측정값 · 인터랙션](evidence/03-figma-측정값.md) | ✅ 보고 완료 · ⏳ 확인 대기 |
| 04 | 구현 계획 제안 | [04](prompts/상세/04-구현-계획.md) | [04](reports/상세/04-구현-계획.md) | — | ✅ D1~D8 승인 (07 · 08) |
| 05 | Node.js 설치 | [05](prompts/상세/05-Node-설치.md) | [05](reports/상세/05-Node-설치.md) | — | ✅ 완료 (v26.14.0, npm 11.21.3) |
| 06 | 사진 출처 답변 | [06](prompts/상세/06-사진-출처.md) | [04 D8에 반영](reports/상세/04-구현-계획.md) | — | ✅ → 08에서 변경: Figma 사진 사용 |
| 07 | 진행 승인 · 홈 구현 전 보고 | [07](prompts/상세/07-진행-승인.md) | [07](reports/상세/07-홈-구현전-보고.md) | [홈 펼침 캡처](evidence/07-figma-home-expanded-2639-5731.png) | ✅ 04 계획 승인 · ✅ 07 확인 (08) |
| 08 | 홈 · 홈 펼침 구현 | [08](prompts/상세/08-구현-시작.md) | [08](reports/상세/08-홈-구현-결과.md) | [홈](evidence/08-구현-홈-402.jpg) · [펼침](evidence/08-구현-홈펼침-402.jpg) · [360](evidence/08-구현-홈-360.jpg) · [PC](evidence/08-구현-PC-폰틀.jpg) | ✅ 구현 · 검증 완료 · ⏳ 사용자 화면 확인 대기 |
| 09 | 사진 사용 허락 | [09](prompts/상세/09-사진-사용-허락.md) | [08 U3에 반영](reports/상세/08-홈-구현-결과.md) | — | ✅ 사진 사용 허락 |
| 10 | 웹 구현 확인 · 실행 · 기본 테스트 | [10](prompts/상세/10-웹-구현-실행-테스트.md) | [10](reports/상세/10-웹-구현-실행-테스트.md) | 보고 안 테스트 표 | ✅ 23/23 통과 · ⏳ 미완료 N1~N7 결정 대기 |
| 11 | 요구사항 ↔ 구현 비교 검증 | [11](prompts/상세/11-비교-검증.md) | [11](reports/상세/11-비교-검증.md) | [홈 비교](evidence/11-비교-홈.png) · [펼침 비교](evidence/11-비교-홈펼침.png) · 반응형 캡처 4 | ✅ 오류 6건 수정 · 재검증 · ⏳ 결정 D-1~D-4 대기 |
| 12 | 빨강 진하게 (D-1) | [12](prompts/상세/12-빨강-진하게.md) | [12](reports/상세/12-빨강-진하게.md) | [캡처](evidence/12-빨강-진하게-후.png) | ✅ #d13e3f 반영 · D-2 안 함 ("빨강만") · D-3 · D-4는 보고 13 |
| 13 | 검사 도구 · 좁은 화면 (D-3 · D-4) | [13](prompts/상세/13-검사도구-좁은화면.md) | [13](reports/상세/13-검사도구-좁은화면.md) | [344](evidence/13-좁은화면-344-폴드.jpg) · [320](evidence/13-좁은화면-320.jpg) | ✅ Lint · 테스트 20/20 · axe 위반 0 · 좁은 화면 잘림 없음 |
| 14 | 매물 사진 무료 사진으로 교체 | [14](prompts/상세/14-무료사진-교체.md) | [14](reports/상세/14-무료사진-교체.md) | [8장](evidence/14-무료사진-8장.png) · [화면](evidence/14-무료사진-홈펼침.jpg) | ✅ 8장 교체 · 출처 기록 · ⏳ Figma 반영 · 캠퍼스 배경 출처 확인 |
| 15 | GitHub 업로드 | [15](prompts/상세/15-GitHub-업로드.md) | [15](reports/상세/15-GitHub-업로드.md) | [검사 결과](evidence/15-검사-결과.md) · 최종 캡처 5장 | ✅ Push 완료 (3f549e5, 133개 파일) |
| 16 | GitHub Pages 배포 · 과제 형식 정리 | [16](prompts/상세/16-Pages-배포-과제형식.md) | [4단계 검증 보고](reports/04-verification.md) | [폰](evidence/16-배포사이트-폰-402.jpg) · [PC](evidence/16-배포사이트-PC-1920.jpg) | ✅ 배포 · 사이트 확인 |
| 17 | 하단바 작동 · Figma 화면 모두 연결 | [17](prompts/상세/17-화면-연결.md) | [17](reports/상세/17-화면-연결.md) | `17-구현-*` 21장 | ✅ 구현 · 검사 (테스트 22/22) · ✅ Push · 재배포 (73d55b1) |
| 18 | 찜 하트 빨강 · 급구/카테고리 좌우 스크롤 | [18](prompts/상세/18-하트-빨강-좌우스크롤.md) | [18](reports/상세/18-하트-빨강-좌우스크롤.md) | 보고 안 검사 표 | ✅ 사이트 · Figma 수정 · ✅ Push · 재배포 (b21b24e) |
| 19 | 상세 하트 빨강 · 채팅 표시 키움 · 상단 위치 통일 | [19](prompts/상세/19-상세하트-채팅표시-상단통일.md) | [19](reports/상세/19-상세하트-채팅표시-상단통일.md) | 보고 안 측정 표 | ✅ 사이트 · Figma 수정 · 배포 |
| 20 | 급구 보증금 · 캠퍼스 직거래 결제 문구 | [20](prompts/상세/20-보증금-결제문구.md) | [20](reports/상세/20-보증금-결제문구.md) | 보고 안 검사 표 | ✅ 사이트 · 문서 수정 · 검사 (테스트 25/25) · 배포 |

이전 기록(보존): [작업기록/01-구현준비-보고.md](../../작업기록/01-구현준비-보고.md)

## 참고 문서

| 문서 | 링크 |
|---|---|
| 작업 규칙 | [CLAUDE.md](../../CLAUDE.md) |
| 디자인 규칙 | [DESIGN.md](../../DESIGN.md) |
| 컴포넌트 목차 | [contracts/index.md](../../contracts/index.md) |
| Button 계약 | [contracts/Button.contract.md](../../contracts/Button.contract.md) |
| Figma | `중고거래 앱` 페이지 (파일 `Cey1gMsEttmVymiCJlpdeU`, node 2063:2267) |

## 다음 단계

1. 보고 11의 결정 D-1~D-4는 모두 처리됨 ([보고 12](reports/상세/12-빨강-진하게.md), [보고 13](reports/상세/13-검사도구-좁은화면.md)). 남은 것: DESIGN.md · Figma 빨강 값 갱신(사용자), 실제 기기 확인, 다음 화면 범위. 검증은 `npm run check` 한 번으로 실행
2. 실제 폰에서 확인 (NT4)
3. 다음 화면 범위 정하기
4. ✅ GitHub 업로드 (보고 15) · GitHub Pages 배포 (16) 완료

## 검증 기준

| 영역 | 기준 | 확인 방법 |
|---|---|---|
| 화면 일치 | Figma 화면과 크기 · 배치 · 색 · 글자가 같음 (402×874) | Figma 캡처와 구현 캡처를 나란히 evidence/에 저장 |
| 토큰 | 색 · 간격 · 반경 · 글꼴은 토큰 변수로만. 하드코딩 hex/px 0건 (OS 영역 제외) | `#[0-9a-fA-F]{3,6}`, `[0-9]+px` 검색 |
| 폰트 | 모든 글자가 Pretendard로 보임 | 브라우저 개발자 도구 Computed font |
| Button 계약 | 계약에 있는 Type · Size만, 한 화면에 Main 1개 이하, 라임은 핵심 전환 행동 하나 | 계약 4-2 체크리스트 |
| 접근성 | 네이티브 `<button>`, Tab 이동 · Enter/Space · 포커스 링, 글자 대비 4.5:1 이상 | 키보드로 직접 조작, 대비 측정 |
| 인터랙션 | 하단바 Indicator 300ms ease-out, 홈 펼침 350ms, 상단 · 하단바 고정 | 화면 녹화 또는 캡처 |
| 기록 | 단계마다 prompts · reports 같은 번호, 승인 상태 표시 | 이 README 표 |
| 보안 | 비밀키 · 개인정보 없음 | 파일 검색 |
