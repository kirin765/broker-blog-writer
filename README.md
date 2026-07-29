# 매물글 — 중개사 네이버 블로그 작성기

공인중개사가 단지·매물 정보를 넣으면 네이버 블로그용 글이 나오는 도구.
발행은 중개사가 직접 한다(공인중개사법 제18조의2 제3항 — 대행 금지 구조).

- 프로덕션: https://maemulgeul.kr (www 포함. 가비아 등록 + Cloudflare DNS + Vercel. broker-blog-writer.vercel.app도 유지)
- 설계서: brain repo `reports/broker-blog-writer-design-2026-07-30.md`
- 원장: brain repo `wiki/projects.md` 중개사 블로그 작성기 베팅 (게이트 09-02)

## 구조

- `/` 랜딩 + 이용 신청 폼 (신청 → 텔레그램 알림)
- `/app` 접속 코드 게이트 + 글 생성 (단지·지역 글 / 매물 글)
- `/api/generate` OpenRouter(claude-sonnet-5) 호출. 입력에 없는 숫자 검사(1회 재시도),
  매물 글은 명시사항 블록을 코드가 생성해 부착
- 접속 코드: env `ACCESS_CODES` (콤마 구분). 로컬 사본 `tmp/access-codes.txt`
  - `DEV-TEST-01`은 로컬 `.env.local` 전용 — 프로덕션·프리뷰 env에 넣지 말 것
  - `JG-29A4FF`는 내부 스모크 테스트 전용 — 고객 발급 금지
- 코드당 하루 30건 소프트 캡 (`lib/access.ts`)

## 로컬 실행

```
npm run dev   # .env.local 필요 (.env.example 참고)
```

## 배포

zshrc가 `VERCEL_ORG_ID`를 전역 export하고 있어 CLI 실행 시 unset 필요:

```
env -u VERCEL_ORG_ID vercel deploy --prod
```

## 스모크 테스트

CDP Chrome(:9222) 필요. 랜딩→코드 게이트→실제 글 생성→복사→매물 필수항목 검증까지 돈다.

```
PREVIEW_URL=https://broker-blog-writer.vercel.app SMOKE_CODE=JG-29A4FF node scripts/smoke-test.mjs
```

프로덕션에는 `DEV-TEST-01`이 없으므로 `SMOKE_CODE`를 반드시 넘겨야 한다.

## 운영 (수동)

1. 신청 텔레그램 수신 → 계좌 안내 문자 발송
2. 입금 확인 → `tmp/access-codes.txt`에서 미사용 코드 1개를 문자로 발급
3. 코드 소진 시 `ACCESS_CODES` env에 추가 후 재배포
