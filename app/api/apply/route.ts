import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const { name, phone, office, memo, consent } = await req.json();
  if (!name?.trim() || !phone?.trim()) {
    return NextResponse.json({ error: "이름과 연락처를 입력해주세요." }, { status: 400 });
  }
  if (consent !== true) {
    return NextResponse.json(
      { error: "개인정보 수집·이용에 동의해주세요." },
      { status: 400 }
    );
  }

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (token && chatId) {
    const text = [
      "*블로그 작성기 신청* 📩",
      `이름: ${name}`,
      `연락처: ${phone}`,
      office ? `사무소: ${office}` : null,
      memo ? `메모: ${memo}` : null,
    ]
      .filter(Boolean)
      .join("\n");
    await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: chatId, text, parse_mode: "Markdown" }),
    }).catch((e) => console.error("[apply] telegram", e));
  } else {
    console.log("[apply]", { name, phone, office, memo });
  }

  return NextResponse.json({ ok: true, bankInfo: process.env.BANK_INFO || "" });
}
