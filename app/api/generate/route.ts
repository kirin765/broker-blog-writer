import { NextRequest, NextResponse } from "next/server";
import {
  buildComplexPrompt,
  buildListingPrompt,
  buildDisclosureBlock,
  COMPLEX_DISCLAIMER,
  LISTING_REQUIRED,
  ComplexFields,
  ListingFields,
} from "@/lib/prompts";
import { generateArticle } from "@/lib/generate";
import { isValidCode, checkAndCount } from "@/lib/access";

export const maxDuration = 120;

export async function POST(req: NextRequest) {
  const { code, type, fields } = await req.json();

  if (!isValidCode(code ?? "")) {
    return NextResponse.json({ error: "접속 코드가 올바르지 않습니다." }, { status: 401 });
  }
  if (!checkAndCount(code)) {
    return NextResponse.json(
      { error: "오늘 생성 한도에 도달했습니다. 내일 다시 이용해주세요." },
      { status: 429 }
    );
  }

  try {
    if (type === "complex") {
      const f = fields as ComplexFields;
      if (!f.region?.trim()) {
        return NextResponse.json({ error: "지역은 필수입니다." }, { status: 400 });
      }
      const inputText = Object.values(f).filter((v) => typeof v === "string").join(" ");
      const result = await generateArticle(buildComplexPrompt(f), inputText);
      result.body = `${result.body}\n\n${COMPLEX_DISCLAIMER}`;
      return NextResponse.json(result);
    }

    if (type === "listing") {
      const f = fields as ListingFields;
      const missing = LISTING_REQUIRED.filter(({ key }) => {
        const v = f[key];
        return typeof v !== "string" || !v.trim();
      });
      if (f.dealType === "월세" && !f.monthlyRent?.trim()) {
        missing.push({ key: "monthlyRent", label: "월세" });
      }
      if (missing.length > 0) {
        return NextResponse.json(
          {
            error: `명시사항 필수 항목이 비어 있습니다: ${missing.map((m) => m.label).join(", ")}`,
            missing: missing.map((m) => m.key),
          },
          { status: 400 }
        );
      }
      const inputText = Object.values(f).filter((v) => typeof v === "string").join(" ");
      const result = await generateArticle(buildListingPrompt(f), inputText);
      result.body = `${result.body}\n\n${buildDisclosureBlock(f)}`;
      return NextResponse.json(result);
    }

    return NextResponse.json({ error: "알 수 없는 글 유형입니다." }, { status: 400 });
  } catch (e) {
    console.error("[generate]", e);
    return NextResponse.json(
      { error: "글 생성에 실패했습니다. 잠시 후 다시 시도해주세요." },
      { status: 500 }
    );
  }
}
