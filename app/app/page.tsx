"use client";

import { useEffect, useState } from "react";

type Result = {
  titles: string[];
  body: string;
  tags: string[];
  warnings: string[];
};

const inputCls =
  "w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none";
const labelCls = "block text-sm font-medium text-gray-700 mb-1";

function Field({
  label,
  value,
  onChange,
  placeholder,
  required,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className={labelCls}>
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <input
        className={inputCls}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
      />
    </div>
  );
}

const COMPLEX_INIT = {
  region: "",
  complexName: "",
  households: "",
  built: "",
  buildings: "",
  transit: "",
  schools: "",
  amenities: "",
  note: "",
  source: "",
};

const LISTING_INIT = {
  propertyType: "아파트",
  dealType: "매매",
  price: "",
  monthlyRent: "",
  complexName: "",
  location: "",
  areaExclusive: "",
  areaSupply: "",
  floor: "",
  totalFloors: "",
  rooms: "",
  baths: "",
  direction: "남향",
  directionBase: "거실",
  parkingTotal: "",
  parkingPerHousehold: "",
  mgmtFee: "",
  moveInDate: "",
  approvalDate: "",
  description: "",
};

const OFFICE_INIT = {
  officeName: "",
  officeAddress: "",
  officePhone: "",
  officeRegNo: "",
  officeCeo: "",
};

export default function AppPage() {
  const [code, setCode] = useState("");
  const [verified, setVerified] = useState(false);
  const [tab, setTab] = useState<"complex" | "listing">("complex");
  const [cf, setCf] = useState(COMPLEX_INIT);
  const [lf, setLf] = useState(LISTING_INIT);
  const [of, setOf] = useState(OFFICE_INIT);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<Result | null>(null);
  const [copied, setCopied] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem("jgg_code");
    if (saved) {
      setCode(saved);
      verify(saved);
    }
    const savedOffice = localStorage.getItem("jgg_office");
    if (savedOffice) setOf(JSON.parse(savedOffice));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function verify(c: string) {
    const res = await fetch("/api/verify", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ code: c }),
    });
    if (res.ok) {
      setVerified(true);
      localStorage.setItem("jgg_code", c);
      setError("");
    } else {
      setError("접속 코드가 올바르지 않습니다.");
    }
  }

  async function generate() {
    setLoading(true);
    setError("");
    setResult(null);
    if (tab === "listing") localStorage.setItem("jgg_office", JSON.stringify(of));
    try {
      const fields = tab === "complex" ? cf : { ...lf, ...of };
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code, type: tab, fields }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "생성에 실패했습니다.");
      } else {
        setResult(data);
      }
    } catch {
      setError("네트워크 오류입니다. 다시 시도해주세요.");
    } finally {
      setLoading(false);
    }
  }

  async function copy(text: string, which: string) {
    await navigator.clipboard.writeText(text);
    setCopied(which);
    setTimeout(() => setCopied(""), 1500);
  }

  if (!verified) {
    return (
      <main className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-sm space-y-4">
          <h1 className="text-xl font-bold text-center">매물글</h1>
          <p className="text-sm text-gray-500 text-center">
            발급받은 접속 코드를 입력해주세요.
          </p>
          <input
            className={inputCls}
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="접속 코드"
            onKeyDown={(e) => e.key === "Enter" && verify(code)}
          />
          {error && <p className="text-sm text-red-500">{error}</p>}
          <button
            onClick={() => verify(code)}
            className="w-full rounded-lg bg-blue-600 py-2.5 text-white font-medium hover:bg-blue-700"
          >
            시작하기
          </button>
          <p className="text-xs text-gray-400 text-center">
            코드가 없으시면 <a href="/" className="underline">신청 페이지</a>에서 신청해주세요.
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className="flex-1 max-w-3xl w-full mx-auto p-4 sm:p-6 space-y-6">
      <header className="flex items-center justify-between">
        <h1 className="text-lg font-bold">매물글</h1>
        <div className="flex rounded-lg border border-gray-200 overflow-hidden text-sm">
          <button
            onClick={() => setTab("complex")}
            className={`px-4 py-2 ${tab === "complex" ? "bg-blue-600 text-white" : "bg-white text-gray-600"}`}
          >
            단지·지역 글
          </button>
          <button
            onClick={() => setTab("listing")}
            className={`px-4 py-2 ${tab === "listing" ? "bg-blue-600 text-white" : "bg-white text-gray-600"}`}
          >
            매물 글
          </button>
        </div>
      </header>

      {tab === "complex" ? (
        <section className="space-y-4">
          <p className="text-sm text-gray-500">
            아는 정보만 채우면 됩니다. 비워둔 항목은 글에서 다루지 않습니다.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Field label="지역" required value={cf.region} onChange={(v) => setCf({ ...cf, region: v })} placeholder="예: 인천 연수구 송도동" />
            <Field label="단지명" value={cf.complexName} onChange={(v) => setCf({ ...cf, complexName: v })} placeholder="예: 송도 더샵 퍼스트월드" />
            <Field label="세대수" value={cf.households} onChange={(v) => setCf({ ...cf, households: v })} placeholder="예: 2,654세대" />
            <Field label="준공·입주" value={cf.built} onChange={(v) => setCf({ ...cf, built: v })} placeholder="예: 2009년 입주" />
            <Field label="동수·층수" value={cf.buildings} onChange={(v) => setCf({ ...cf, buildings: v })} placeholder="예: 지상 64층 4개 동" />
            <Field label="교통" value={cf.transit} onChange={(v) => setCf({ ...cf, transit: v })} placeholder="예: 인천 1호선 도보권" />
            <Field label="학군" value={cf.schools} onChange={(v) => setCf({ ...cf, schools: v })} placeholder="예: 단지 인접 초등학교" />
            <Field label="주변 시설" value={cf.amenities} onChange={(v) => setCf({ ...cf, amenities: v })} placeholder="예: 센트럴파크 도보 거리" />
            <Field label="강조하고 싶은 점" value={cf.note} onChange={(v) => setCf({ ...cf, note: v })} />
            <Field label="자료 출처" value={cf.source} onChange={(v) => setCf({ ...cf, source: v })} placeholder="예: 위키백과, 단지 홈페이지" />
          </div>
        </section>
      ) : (
        <section className="space-y-6">
          <div>
            <h2 className="font-semibold mb-3">매물 정보</h2>
            <p className="text-sm text-gray-500 mb-3">
              <span className="text-red-500">*</span> 표시는 인터넷 표시·광고 명시사항이라 전부
              필요합니다. 비어 있으면 글이 생성되지 않습니다.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={labelCls}>
                  매물 종류 <span className="text-red-500">*</span>
                </label>
                <select className={inputCls} value={lf.propertyType} onChange={(e) => setLf({ ...lf, propertyType: e.target.value })}>
                  {["아파트", "오피스텔", "빌라·다세대", "단독주택", "상가", "사무실"].map((o) => (
                    <option key={o}>{o}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className={labelCls}>
                  거래 형태 <span className="text-red-500">*</span>
                </label>
                <select className={inputCls} value={lf.dealType} onChange={(e) => setLf({ ...lf, dealType: e.target.value })}>
                  {["매매", "전세", "월세"].map((o) => (
                    <option key={o}>{o}</option>
                  ))}
                </select>
              </div>
              <Field label={lf.dealType === "매매" ? "매매가" : "보증금"} required value={lf.price} onChange={(v) => setLf({ ...lf, price: v })} placeholder="예: 4억 5,000만원" />
              {lf.dealType === "월세" && (
                <Field label="월세" required value={lf.monthlyRent} onChange={(v) => setLf({ ...lf, monthlyRent: v })} placeholder="예: 120만원" />
              )}
              <Field label="단지명" value={lf.complexName} onChange={(v) => setLf({ ...lf, complexName: v })} />
              <Field label="소재지" required value={lf.location} onChange={(v) => setLf({ ...lf, location: v })} placeholder="예: 경기 수원시 영통구 이의동" />
              <Field label="전용면적(㎡)" required value={lf.areaExclusive} onChange={(v) => setLf({ ...lf, areaExclusive: v })} placeholder="예: 84.9" />
              <Field label="공급면적(㎡)" value={lf.areaSupply} onChange={(v) => setLf({ ...lf, areaSupply: v })} placeholder="예: 112.4" />
              <Field label="해당 층" required value={lf.floor} onChange={(v) => setLf({ ...lf, floor: v })} placeholder="예: 12" />
              <Field label="총 층수" required value={lf.totalFloors} onChange={(v) => setLf({ ...lf, totalFloors: v })} placeholder="예: 25" />
              <Field label="방 수" required value={lf.rooms} onChange={(v) => setLf({ ...lf, rooms: v })} placeholder="예: 3" />
              <Field label="욕실 수" required value={lf.baths} onChange={(v) => setLf({ ...lf, baths: v })} placeholder="예: 2" />
              <div>
                <label className={labelCls}>
                  방향 <span className="text-red-500">*</span>
                </label>
                <select className={inputCls} value={lf.direction} onChange={(e) => setLf({ ...lf, direction: e.target.value })}>
                  {["남향", "동향", "서향", "북향", "남동향", "남서향", "북동향", "북서향"].map((o) => (
                    <option key={o}>{o}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className={labelCls}>
                  방향 기준 <span className="text-red-500">*</span>
                </label>
                <select className={inputCls} value={lf.directionBase} onChange={(e) => setLf({ ...lf, directionBase: e.target.value })}>
                  {["거실", "안방", "주 출입구"].map((o) => (
                    <option key={o}>{o}</option>
                  ))}
                </select>
              </div>
              <Field label="총 주차대수" required value={lf.parkingTotal} onChange={(v) => setLf({ ...lf, parkingTotal: v })} placeholder="예: 2,100" />
              <Field label="세대당 주차" value={lf.parkingPerHousehold} onChange={(v) => setLf({ ...lf, parkingPerHousehold: v })} placeholder="예: 1.19" />
              <Field label="관리비(월 평균)" required value={lf.mgmtFee} onChange={(v) => setLf({ ...lf, mgmtFee: v })} placeholder="예: 25만원 내외" />
              <Field label="입주 가능일" required value={lf.moveInDate} onChange={(v) => setLf({ ...lf, moveInDate: v })} placeholder="예: 즉시입주 / 9월 초 협의" />
              <Field label="사용승인일" required value={lf.approvalDate} onChange={(v) => setLf({ ...lf, approvalDate: v })} placeholder="예: 2012년 6월 15일" />
            </div>
            <div className="mt-4">
              <label className={labelCls}>매물 특징 (자유 입력)</label>
              <textarea
                className={inputCls + " h-20"}
                value={lf.description}
                onChange={(e) => setLf({ ...lf, description: e.target.value })}
                placeholder="예: 광교호수공원 조망, 올수리 완료, 역 도보 10분"
              />
            </div>
          </div>
          <div>
            <h2 className="font-semibold mb-1">중개사무소 정보</h2>
            <p className="text-sm text-gray-500 mb-3">한 번 입력하면 이 브라우저에 저장됩니다.</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Field label="사무소 명칭" required value={of.officeName} onChange={(v) => setOf({ ...of, officeName: v })} />
              <Field label="대표자 성명" required value={of.officeCeo} onChange={(v) => setOf({ ...of, officeCeo: v })} />
              <Field label="사무소 소재지" required value={of.officeAddress} onChange={(v) => setOf({ ...of, officeAddress: v })} />
              <Field label="연락처" required value={of.officePhone} onChange={(v) => setOf({ ...of, officePhone: v })} />
              <Field label="등록번호" required value={of.officeRegNo} onChange={(v) => setOf({ ...of, officeRegNo: v })} />
            </div>
          </div>
        </section>
      )}

      {error && <p className="text-sm text-red-500">{error}</p>}

      <button
        onClick={generate}
        disabled={loading}
        className="w-full rounded-lg bg-blue-600 py-3 text-white font-medium hover:bg-blue-700 disabled:opacity-50"
      >
        {loading ? "글을 쓰는 중입니다… (약 15초)" : "글 생성하기"}
      </button>

      {result && (
        <section className="space-y-5 border-t pt-6">
          {result.warnings.length > 0 && (
            <div className="rounded-lg bg-amber-50 border border-amber-200 p-3 text-sm text-amber-800 space-y-1">
              {result.warnings.map((w, i) => (
                <p key={i}>⚠️ {w}</p>
              ))}
            </div>
          )}

          <div>
            <h2 className="font-semibold mb-2">제목 후보 — 하나를 골라 복사하세요</h2>
            <ul className="space-y-2">
              {result.titles.map((t, i) => (
                <li key={i} className="flex items-center gap-2">
                  <button
                    onClick={() => copy(t, `title${i}`)}
                    className="shrink-0 rounded border border-gray-300 px-2 py-1 text-xs hover:bg-gray-50"
                  >
                    {copied === `title${i}` ? "복사됨 ✓" : "복사"}
                  </button>
                  <span className="text-sm">{t}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <h2 className="font-semibold">본문</h2>
              <button
                onClick={() => copy(result.body, "body")}
                className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white hover:bg-blue-700"
              >
                {copied === "body" ? "복사됨 ✓" : "본문 복사"}
              </button>
            </div>
            <textarea
              readOnly
              className="w-full h-96 rounded-lg border border-gray-300 p-3 text-sm leading-relaxed"
              value={result.body}
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <h2 className="font-semibold">태그</h2>
              <button
                onClick={() => copy(result.tags.map((t) => `#${t}`).join(" "), "tags")}
                className="rounded border border-gray-300 px-3 py-1.5 text-sm hover:bg-gray-50"
              >
                {copied === "tags" ? "복사됨 ✓" : "태그 복사"}
              </button>
            </div>
            <p className="text-sm text-gray-600">{result.tags.map((t) => `#${t}`).join(" ")}</p>
          </div>

          <div className="rounded-lg bg-gray-50 p-4 text-sm text-gray-600 space-y-1">
            <p className="font-medium text-gray-800">발행 전 확인</p>
            <p>① 발행은 반드시 본인 네이버 블로그에서 직접 해주세요.</p>
            <p>② 매물 글은 하단 명시사항 블록을 지우거나 수정하지 마세요.</p>
            <p>③ 숫자(가격·면적·층)가 실제 매물과 맞는지 마지막으로 확인해주세요.</p>
          </div>
        </section>
      )}
    </main>
  );
}
