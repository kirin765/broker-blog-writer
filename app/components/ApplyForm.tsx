"use client";

import { useState } from "react";

const inputCls =
  "w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm focus:border-blue-500 focus:outline-none";

export default function ApplyForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [office, setOffice] = useState("");
  const [memo, setMemo] = useState("");
  const [consent, setConsent] = useState(false);
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [bankInfo, setBankInfo] = useState("");

  async function submit() {
    if (!name.trim() || !phone.trim()) {
      setErrorMsg("이름과 연락처를 입력해주세요.");
      setState("error");
      return;
    }
    if (!consent) {
      setErrorMsg("개인정보 수집·이용에 동의해주세요.");
      setState("error");
      return;
    }
    setState("sending");
    try {
      const res = await fetch("/api/apply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, phone, office, memo, consent }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error();
      setBankInfo(data.bankInfo);
      setState("done");
    } catch {
      setErrorMsg("전송에 실패했습니다. 잠시 후 다시 시도해주세요.");
      setState("error");
    }
  }

  if (state === "done") {
    return (
      <div className="rounded-xl bg-green-50 border border-green-200 p-6 text-center space-y-2">
        <p className="text-lg font-semibold text-green-800">신청이 접수됐습니다 ✓</p>
        <p className="text-sm text-green-700">
          {bankInfo || "입금 계좌를 입력하신 연락처로 안내드립니다."}
        </p>
        <p className="text-sm text-green-700">입금 확인 후 접속 코드를 보내드립니다. (영업일 1일 이내)</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <input className={inputCls} value={name} onChange={(e) => setName(e.target.value)} placeholder="이름 *" />
        <input className={inputCls} value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="연락처 *" />
      </div>
      <input className={inputCls} value={office} onChange={(e) => setOffice(e.target.value)} placeholder="중개사무소 상호 (선택)" />
      <textarea className={inputCls + " h-20"} value={memo} onChange={(e) => setMemo(e.target.value)} placeholder="문의 사항 (선택)" />
      <label className="flex items-start gap-2 rounded-lg border border-gray-200 bg-gray-50 p-3 text-xs text-gray-600 cursor-pointer">
        <input
          type="checkbox"
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          className="mt-0.5 shrink-0"
        />
        <span>
          <span className="font-medium text-gray-800">개인정보 수집·이용에 동의합니다. (필수)</span>
          <br />
          수집 항목: 이름, 연락처, 중개사무소 상호(선택) · 목적: 접속 코드 발급과 이용 안내
          연락 · 보유 기간: 서비스 이용 종료 또는 동의 철회 시까지. 동의를 거부하실 수 있으나,
          거부 시 이용 신청이 불가합니다.
        </span>
      </label>
      {state === "error" && (
        <p className="text-sm text-red-500">{errorMsg || "잠시 후 다시 시도해주세요."}</p>
      )}
      <button
        onClick={submit}
        disabled={state === "sending"}
        className="w-full rounded-lg bg-blue-600 py-3 text-white font-semibold hover:bg-blue-700 disabled:opacity-50"
      >
        {state === "sending" ? "전송 중…" : "이용 신청하기"}
      </button>
      <p className="text-xs text-gray-400 text-center">
        입력하신 정보는 코드 발급과 안내 연락에만 사용합니다.
      </p>
    </div>
  );
}
