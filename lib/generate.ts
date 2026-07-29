import { SYSTEM_PROMPT } from "./prompts";

export type GenResult = {
  titles: string[];
  body: string;
  tags: string[];
  warnings: string[];
  usage?: { prompt_tokens: number; completion_tokens: number };
};

const MODEL = process.env.OPENROUTER_MODEL || "anthropic/claude-sonnet-5";

async function callLLM(userPrompt: string, feedback?: string) {
  const messages: { role: string; content: string }[] = [
    { role: "system", content: SYSTEM_PROMPT },
    { role: "user", content: userPrompt },
  ];
  if (feedback) messages.push({ role: "user", content: feedback });

  const res = await fetch("https://openrouter.ai/api/v1/chat/completions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ model: MODEL, messages, max_tokens: 3000, temperature: 0.7 }),
  });
  if (!res.ok) throw new Error(`LLM ${res.status}: ${(await res.text()).slice(0, 200)}`);
  const data = await res.json();
  return { text: data.choices[0].message.content as string, usage: data.usage };
}

function parseJson(text: string): { titles: string[]; body: string; tags: string[] } {
  const cleaned = text.replace(/^```(?:json)?\s*/m, "").replace(/```\s*$/m, "");
  const start = cleaned.indexOf("{");
  const end = cleaned.lastIndexOf("}");
  const obj = JSON.parse(cleaned.slice(start, end + 1));
  if (!Array.isArray(obj.titles) || typeof obj.body !== "string" || !Array.isArray(obj.tags)) {
    throw new Error("응답 형식 오류");
  }
  return obj;
}

// 입력에 없는 2자리 이상 숫자가 본문에 있으면 환각 의심으로 표시
export function findUnknownNumbers(body: string, inputText: string): string[] {
  const norm = (s: string) => s.replace(/,/g, "");
  const inputNums = new Set(norm(inputText).match(/\d{2,}/g) ?? []);
  const bodyNums = norm(body).match(/\d{2,}/g) ?? [];
  return [...new Set(bodyNums.filter((n) => !inputNums.has(n)))];
}

export async function generateArticle(userPrompt: string, inputText: string): Promise<GenResult> {
  let { text, usage } = await callLLM(userPrompt);
  let parsed = parseJson(text);
  let unknown = findUnknownNumbers(parsed.body, inputText);

  if (unknown.length > 0) {
    const retry = await callLLM(
      userPrompt,
      `방금 응답의 본문에 입력에 없는 숫자가 있었다: ${unknown.join(", ")}. 입력에 있는 수치만 사용해 같은 JSON 형식으로 다시 써라.`
    );
    try {
      const reparsed = parseJson(retry.text);
      const reUnknown = findUnknownNumbers(reparsed.body, inputText);
      if (reUnknown.length < unknown.length) {
        parsed = reparsed;
        unknown = reUnknown;
        usage = {
          prompt_tokens: (usage?.prompt_tokens ?? 0) + (retry.usage?.prompt_tokens ?? 0),
          completion_tokens: (usage?.completion_tokens ?? 0) + (retry.usage?.completion_tokens ?? 0),
        };
      }
    } catch {
      // 재시도 파싱 실패 시 1차 결과 유지
    }
  }

  const warnings = unknown.map(
    (n) => `본문의 숫자 "${n}"이(가) 입력값에 없습니다. 발행 전에 확인하세요.`
  );
  return { ...parsed, warnings, usage };
}
