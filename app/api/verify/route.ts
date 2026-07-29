import { NextRequest, NextResponse } from "next/server";
import { isValidCode } from "@/lib/access";

export async function POST(req: NextRequest) {
  const { code } = await req.json();
  if (!isValidCode(code ?? "")) {
    return NextResponse.json({ ok: false }, { status: 401 });
  }
  return NextResponse.json({ ok: true });
}
