# 보고 15 · GitHub 업로드

- 프롬프트: [prompts/15-GitHub-업로드.md](../../prompts/상세/15-GitHub-업로드.md)
- 기록: 2026-12-09 (KST)
- 증거: [검사 결과](../../evidence/15-검사-결과.md) · 최종 캡처 `15-최종-*`

## 승인 상태

| 항목 | 상태 |
|---|---|
| 업로드 준비 (README · .gitignore · 캡처 · 검사) | ✅ 완료 |
| Commit · Push | ✅ 사용자 승인("올려줘") → 완료
| Git 설치 | ✅ 3차 시도에서 사용자가 UAC 승인 (Git 2.56.1) |

## 1. 저장소 확인

| 항목 | 결과 |
|---|---|
| 주소 | https://github.com/annyeong4746-byte/campus-resales-app |
| 공개 여부 | **공개(Public)** — 누구나 모든 파일과 이력을 볼 수 있음 |
| 기존 파일 · 브랜치 | 없음 (빈 저장소, 기본 브랜치 이름 main) → 충돌 · 덮어쓰기 없음 |
| 쓰기 권한 | Push 때 GitHub 로그인으로 확인 (사용자가 브라우저에서 로그인) |

## 2. 올릴 파일 (132개, 약 9MB)

| 묶음 | 파일 |
|---|---|
| 소개 · 설정 | README.md(새로 씀), .gitignore, package.json, package-lock.json, tsconfig.json, vite.config.ts, .oxlintrc.json, index.html |
| 디자인 리소스 | DESIGN.md, CLAUDE.md, contracts/ (2), Button.contract.md · index.md (맨 위 옛 복사본) |
| 웹 소스 | src/ 전체 (컴포넌트 · 레이아웃 · 페이지 · 토큰 · 아이콘 26 · 이미지 13 · 테스트 4) |
| 프롬프트 | docs/ai-workflow/prompts/ 01–15 |
| 보고서 | docs/ai-workflow/reports/ 01–15(이 파일), 작업기록/01 |
| 검증 증거 | 03 측정값, 12 · 14 캡처, 15 최종 캡처 5장, 15 검사 결과 |

## 3. 올리지 않는 것

| 제외 | 이유 |
|---|---|
| node_modules/, dist/, *.tsbuildinfo | 설치 · 빌드로 다시 만들어지는 파일 |
| _백업-번개장터사진-업로드금지/ | 번개장터 캡처 사진 (저작권 · 개인정보) |
| evidence 01 · 07 · 08 · 11 · 13 이미지 21장 | 옛 매물 사진이 찍힘. PC에만 보존. 해당 보고서 이미지 링크는 GitHub에서 열리지 않음 |

## 4. 업로드 전 검사

| 항목 | 결과 | 판정 |
|---|---|---|
| API 키 · 토큰 · 비밀번호 | `api key`, `secret`, `password`, `token`, `ghp_`, `figd_`, `sk-` 검색 → 디자인 토큰 단어 외 없음 | PASS |
| 이메일 · 이름 | 없음 | PASS |
| PC 사용자 폴더 경로 | 2곳에 있어 `<PC 바탕화면>`으로 가림 (보고 02, 작업기록 01) | PASS (수정) |
| .env 파일 | 없음, .gitignore에도 추가 | PASS |
| 기존 파일과 충돌 | 저장소가 비어 있어 없음 | PASS |
| 출처 모르는 이미지 | `campus-bg.png`(홈 배경), 3D 일러스트 5장 | WARNING (사용자 확인) |
| Figma 파일 주소 | 보고서에 Figma 파일 키가 있음. 파일이 비공개면 다른 사람은 열 수 없음 | WARNING (참고) |
| `npm run check` | 타입 · Lint 0, 테스트 20/20, 빌드 성공 | PASS |

## 5. 업로드 결과 (2026-12-09 15:30 KST)

| 항목 | 결과 |
|---|---|
| 저장소 | https://github.com/annyeong4746-byte/campus-resales-app |
| 브랜치 | main (새로 만듦, 강제 푸시 없음) |
| Commit ID | `3f549e537853a52bc968feedb91b9578b0445c9b` |
| Commit 메시지 | 캠퍼스마켓 홈 화면 웹 구현과 작업 기록 업로드 |
| 작성자 | annyeong4746-byte (이메일은 GitHub noreply 주소) |
| 로그인 | Git Credential Manager 기기 코드 방식 (사용자가 직접 승인) |

| 확인 | 결과 | 판정 |
|---|---|---|
| GitHub의 main 커밋 = 로컬 커밋 | 둘 다 3f549e5 | PASS |
| 파일 수 | 로컬 133 = GitHub 133, 빠진 파일 0 | PASS |
| 올리면 안 되는 파일 | 번개장터 사진 · node_modules · dist · 옛 캡처 0개 | PASS |
| 저장소 페이지 | HTTP 200 | PASS |

이 섹션은 업로드 뒤에 쓴 것이라 GitHub에는 아직 없음 (다음 커밋 때 같이 올라감).