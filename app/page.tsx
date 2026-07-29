import ApplyForm from "./components/ApplyForm";

const PROOF_POSTS = [
  {
    title: "송도 더샵 퍼스트월드 단지 정보 정리",
    url: "https://blog.naver.com/kwan765/224359245667",
  },
  {
    title: "송도 아트윈 푸르지오 단지 정보 정리",
    url: "https://blog.naver.com/kwan765/224359246306",
  },
  {
    title: "송도 자이하버뷰 단지 정보 정리",
    url: "https://blog.naver.com/kwan765/224359247033",
  },
];

export default function Home() {
  return (
    <main className="flex-1">
      {/* 히어로 */}
      <section className="max-w-2xl mx-auto px-6 pt-16 pb-12 text-center space-y-5">
        <p className="text-sm font-semibold text-blue-600">공인중개사 전용 · 네이버 블로그</p>
        <h1 className="text-3xl sm:text-4xl font-bold leading-snug">
          블로그 글 쓸 시간에
          <br />
          손님 한 분 더 만나세요
        </h1>
        <p className="text-gray-600 leading-relaxed">
          단지 정보나 매물 정보를 넣으면 네이버 블로그에 바로 붙여넣을 수 있는 글이 나옵니다.
          <br className="hidden sm:block" />
          쓰는 데 3분, 발행은 중개사님 블로그에서 직접.
        </p>
        <a
          href="#apply"
          className="inline-block rounded-xl bg-blue-600 px-8 py-3.5 text-white font-semibold hover:bg-blue-700"
        >
          월 39,000원으로 시작하기
        </a>
        <p className="text-sm text-gray-400">글 수 제한 없음 · 블로그 대행 1건 값이면 한 달입니다</p>
      </section>

      {/* 실제 결과물 */}
      <section className="bg-gray-50 py-12">
        <div className="max-w-2xl mx-auto px-6 space-y-4">
          <h2 className="text-xl font-bold text-center">이 툴로 만든 글, 직접 확인하세요</h2>
          <p className="text-sm text-gray-600 text-center">
            아래 3편은 전부 이 툴과 같은 방식으로 만들어 발행한 글입니다.
            <br />
            발행 이틀 안에 네이버 블로그 검색에서 제목 검색 1위, 단지명 상세 검색 1~2위에 올랐습니다.
          </p>
          <ul className="space-y-2">
            {PROOF_POSTS.map((p) => (
              <li key={p.url}>
                <a
                  href={p.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block rounded-lg bg-white border border-gray-200 px-4 py-3 text-sm hover:border-blue-400"
                >
                  <span className="text-blue-600 font-medium">{p.title}</span>
                  <span className="text-gray-400 ml-2">네이버에서 보기 →</span>
                </a>
              </li>
            ))}
          </ul>
          <p className="text-xs text-gray-400 text-center">
            네이버 블로그 검색(블로그 탭) 기준 · 발행 시점에 따라 순위는 달라질 수 있습니다.
          </p>
        </div>
      </section>

      {/* 무엇을 주는지 */}
      <section className="max-w-2xl mx-auto px-6 py-12 space-y-6">
        <h2 className="text-xl font-bold text-center">이렇게 씁니다</h2>
        <ol className="space-y-4">
          {[
            ["1", "정보를 넣습니다", "단지·지역 글은 아는 것만 넣으면 됩니다. 매물 글은 가격·면적 같은 표시·광고 명시사항을 폼이 챙깁니다."],
            ["2", "글이 나옵니다", "제목 후보 3개, 본문, 태그까지. 입력하지 않은 숫자는 글에 넣지 않습니다."],
            ["3", "복사해서 발행합니다", "중개사님 네이버 블로그에 붙여넣고 발행 버튼만 누르면 끝. 발행은 언제나 중개사님이 직접 합니다."],
          ].map(([n, t, d]) => (
            <li key={n} className="flex gap-4">
              <span className="shrink-0 w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">
                {n}
              </span>
              <div>
                <p className="font-semibold">{t}</p>
                <p className="text-sm text-gray-600">{d}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="rounded-xl border border-gray-200 p-5 text-sm text-gray-600 space-y-2">
          <p className="font-semibold text-gray-800">챗GPT와 뭐가 다른가요?</p>
          <p>
            같은 템플릿으로 여러 편을 찍어내면 네이버가 유사문서로 묶어 검색에서 빼는 경우가
            많습니다. 이 툴의 글 구조는 실제 발행 시험에서 그 필터를 통과한 구조입니다.
          </p>
          <p>
            매물 글에는 인터넷 표시·광고 명시사항(소재지·면적·가격·층수·관리비 등)이 자동으로
            붙습니다. 명시사항이 빠진 광고는 과태료 대상입니다.
          </p>
        </div>
      </section>

      {/* 가격 */}
      <section className="bg-gray-50 py-12">
        <div className="max-w-md mx-auto px-6 text-center space-y-3">
          <h2 className="text-xl font-bold">가격</h2>
          <div className="rounded-2xl bg-white border border-gray-200 p-8 space-y-2">
            <p className="text-4xl font-bold">
              39,000<span className="text-lg font-medium text-gray-500">원 / 월</span>
            </p>
            <p className="text-sm text-gray-600">글 수 제한 없음 · 단지 글 + 매물 글 전부 포함</p>
            <p className="text-xs text-gray-400">블로그 대행은 통상 글 1건에 4만원 안팎입니다.</p>
          </div>
        </div>
      </section>

      {/* 신청 */}
      <section id="apply" className="max-w-md mx-auto px-6 py-12 space-y-4">
        <h2 className="text-xl font-bold text-center">이용 신청</h2>
        <p className="text-sm text-gray-600 text-center">
          신청하시면 입금 계좌를 안내드리고, 입금 확인 후 접속 코드를 보내드립니다.
        </p>
        <ApplyForm />
      </section>

      {/* 환불 규정 */}
      <section className="max-w-2xl mx-auto px-6 pb-12">
        <div className="rounded-xl border border-gray-200 p-5 text-sm text-gray-600 space-y-2">
          <p className="font-semibold text-gray-800">환불 규정</p>
          <ul className="space-y-1 list-disc pl-5">
            <li>입금 후 접속 코드를 받기 전이면 전액 환불해드립니다.</li>
            <li>코드를 받은 날부터 7일 안에 글을 한 번도 생성하지 않았으면 전액 환불해드립니다.</li>
            <li>그 외에는 이용 기간을 일 단위로 계산해 남은 기간만큼 환불해드립니다.</li>
            <li>
              환불 요청은 문자(010-8555-8219) 또는 이메일(kwan765@naver.com)로 해주세요. 확인 후
              영업일 3일 안에 처리합니다.
            </li>
          </ul>
        </div>
      </section>

      <footer className="border-t py-8 text-center text-xs text-gray-400 space-y-2 px-6">
        <p>
          이 서비스는 글 작성 도구이며, 중개대상물 표시·광고의 주체는 개업공인중개사 본인입니다.
        </p>
        <p>발행 전 내용과 명시사항을 확인해주세요. 이미 이용 중이시면 <a href="/app" className="underline">여기서 시작</a>하세요.</p>
        <div className="pt-2 border-t border-gray-100 max-w-2xl mx-auto space-y-0.5">
          <p>상호: 온누리문방구 · 대표: 김기완 · 사업자등록번호: 892-02-03657</p>
          <p>통신판매업신고: 제2025-경기광명-0525호 · 주소: 경기도 광명시 소하로56 302동 902호</p>
          <p>연락처: 010-8555-8219 · 이메일: kwan765@naver.com</p>
        </div>
      </footer>
    </main>
  );
}
