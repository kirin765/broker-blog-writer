import { chromium } from "playwright";

const BASE = process.env.PREVIEW_URL || "http://localhost:3000";
const CODE = process.env.SMOKE_CODE || "DEV-TEST-01";

const browser = await chromium.connectOverCDP("http://localhost:9222");
const ctx = browser.contexts()[0];
const page = await ctx.newPage();

function fail(msg) {
  console.error("FAIL:", msg);
  process.exitCode = 1;
}

try {
  // 1. 랜딩
  await page.goto(BASE, { waitUntil: "networkidle" });
  if (!(await page.locator("h1").textContent()).includes("블로그 글")) fail("랜딩 히어로 없음");
  const proofLinks = await page.locator('a[href*="blog.naver.com/kwan765"]').count();
  if (proofLinks !== 3) fail(`증거 링크 ${proofLinks}/3`);
  if ((await page.locator("#apply").count()) !== 1) fail("신청 섹션 없음");
  await page.screenshot({ path: "tmp/smoke-1-landing.png", fullPage: true });

  // 2. 코드 게이트 — 오답 거부
  await page.goto(`${BASE}/app`, { waitUntil: "networkidle" });
  await page.evaluate(() => localStorage.clear());
  await page.reload({ waitUntil: "networkidle" });
  await page.getByPlaceholder("접속 코드").fill("WRONG-CODE");
  await page.getByRole("button", { name: "시작하기" }).click();
  await page.waitForSelector("text=올바르지 않습니다", { timeout: 5000 });
  await page.screenshot({ path: "tmp/smoke-2-gate-reject.png" });

  // 3. 코드 게이트 — 정답 통과
  await page.getByPlaceholder("접속 코드").fill(CODE);
  await page.getByRole("button", { name: "시작하기" }).click();
  await page.waitForSelector("text=단지·지역 글", { timeout: 5000 });

  // 4. 단지 글 생성 (실 LLM 호출)
  await page.getByPlaceholder("예: 인천 연수구 송도동").fill("경기 성남시 분당구 정자동");
  await page.getByPlaceholder("예: 송도 더샵 퍼스트월드").fill("정자동 상록마을");
  await page.getByPlaceholder("예: 2,654세대", { exact: true }).fill("1,762세대");
  await page.getByPlaceholder("예: 2009년 입주").fill("1995년 입주");
  await page.getByPlaceholder("예: 인천 1호선 도보권").fill("분당선 정자역 도보권");
  await page.getByRole("button", { name: "글 생성하기" }).click();
  await page.waitForSelector("text=제목 후보", { timeout: 90000 });
  const body = await page.locator("textarea[readonly]").inputValue();
  if (!body.includes("1,762")) fail("본문에 입력 세대수 없음");
  if (!body.includes("특정 매물에 대한 광고가 아닙니다")) fail("단지 글 디스클레이머 없음");
  if (body.includes("|")) fail("본문에 표 문자 존재");
  await page.screenshot({ path: "tmp/smoke-3-result.png", fullPage: true });

  // 5. 복사 버튼 — writeText 성공 시에만 "복사됨" 표시가 뜬다 (readText는 권한 프롬프트로 자동화 불가)
  await page.getByRole("button", { name: "본문 복사" }).click();
  await page.waitForSelector("text=복사됨", { timeout: 3000 });

  // 6. 매물 글 탭 — 필수 항목 검증 동작
  await page.getByRole("button", { name: "매물 글" }).click();
  await page.waitForSelector("text=중개사무소 정보", { timeout: 5000 });
  await page.getByRole("button", { name: "글 생성하기" }).click();
  await page.waitForSelector("text=필수 항목이 비어 있습니다", { timeout: 10000 });
  await page.screenshot({ path: "tmp/smoke-4-listing-validation.png" });

  console.log(process.exitCode ? "SMOKE FAILED" : "SMOKE PASS");
} finally {
  await page.close();
}
process.exit(process.exitCode ?? 0);
