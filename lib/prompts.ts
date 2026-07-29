export type ComplexFields = {
  region: string;
  complexName?: string;
  households?: string;
  built?: string;
  buildings?: string;
  transit?: string;
  schools?: string;
  amenities?: string;
  note?: string;
  source?: string;
};

export type ListingFields = {
  propertyType: string;
  dealType: string;
  price: string;
  monthlyRent?: string;
  complexName?: string;
  location: string;
  areaExclusive: string;
  areaSupply?: string;
  floor: string;
  totalFloors: string;
  rooms: string;
  baths: string;
  direction: string;
  directionBase: string;
  parkingTotal: string;
  parkingPerHousehold?: string;
  mgmtFee: string;
  moveInDate: string;
  approvalDate: string;
  violation?: boolean;
  description?: string;
  officeName: string;
  officeAddress: string;
  officePhone: string;
  officeRegNo: string;
  officeCeo: string;
};

// 07-29 네이버 유사문서 필터 통과가 실증된 글 2편 — 구조 예시로 사용
const EXAMPLE_1 = `인천 송도국제도시 국제업무지구에 있는 주상복합 단지입니다. 공개된 자료를 기준으로 기본 정보를 정리했습니다.

■ 기본 정보
• 소재지: 인천광역시 연수구 송도동 4-1
• 준공: 2009년 (2005년 착공)
• 입주: 2009년 1월
• 유형: 주상복합

■ 단지 구성
주거 건물은 지상 64층 타워형 4개 동과 지상 27층 판상형 2개 동으로 이루어져 있습니다. 여기에 오피스텔과 상가, 커뮤니티 시설이 더해집니다.
세대수는 집계 기준에 따라 다르게 표기됩니다. 오피스텔을 포함한 단지 전체는 14개 동 2,654세대로 소개되고, 아파트 부분만 따로 세면 1,596세대로 기록한 자료도 있습니다. 숫자를 인용할 때는 어느 기준인지 함께 보는 편이 안전합니다.

■ 위치와 교통
국제업무지구 안에 자리해 업무시설과 거리가 가깝습니다. 송도국제도시는 인천 1호선이 남북으로 지나며, 국제업무지구 일대는 도보권에서 지하철역을 이용할 수 있는 구조입니다.

■ 생활 인프라
단지 자체에 상가와 커뮤니티 시설을 갖추고 있어 기본 생활은 단지 안에서 해결되는 편입니다. 센트럴파크를 비롯한 송도의 대형 공원이 가깝습니다.

■ 정리
2009년 입주한 초고층 주상복합이고, 64층 타워 4개 동이 단지의 인상을 결정합니다. 세대수는 오피스텔 포함 여부로 숫자가 갈리니 그 점만 유의하면 됩니다.`;

const EXAMPLE_2 = `인천 송도국제도시에 있는 쌍둥이 초고층 아파트입니다. 공개된 자료를 기준으로 기본 정보를 정리했습니다.

■ 기본 정보
• 소재지: 인천광역시 연수구 송도동
• 입주: 2015년 9월
• 세대수: 999세대
• 유형: 아파트

■ 단지 구성
101동과 102동, 두 개 동으로 이루어져 있습니다. 두 동 모두 지상 60층이고 높이는 208m입니다. 단지 이름의 "아트윈"은 이 쌍둥이 구조에서 왔습니다.
두 개 동에 999세대가 들어가므로 동당 세대수가 많은 편입니다. 초고층 타워형 단지의 전형적인 구성입니다.

■ 위치와 교통
인천 1호선 센트럴파크역과 가깝습니다. 역과 바로 이어지는 위치라 송도 안에서도 대중교통 접근성이 좋은 축에 듭니다.

■ 생활 인프라
센트럴파크가 도보 거리에 있습니다. 공원과 수변 공간을 일상적으로 쓸 수 있는 위치이고, 국제업무지구의 업무·상업시설도 가깝습니다.

■ 정리
60층 두 개 동에 999세대, 2015년 입주. 송도에서 역과 공원을 동시에 끼고 있는 초고층 단지를 찾는다면 기준점이 되는 곳입니다.`;

export const SYSTEM_PROMPT = `너는 네이버 블로그용 부동산 글을 쓰는 도우미다. 공인중개사가 입력한 정보만으로 글을 만든다.

절대 규칙:
1. 입력에 없는 수치·사실·지명·시설명을 만들어내지 마라. 입력이 비어 있는 항목은 글에서 다루지 마라.
2. 표를 쓰지 마라. 네이버 에디터에 붙여넣으면 깨진다. 목록(• )과 소제목(■ )만 쓴다.
3. 과장·단정 표현을 쓰지 마라. 금지 예: 최고, 최저가, 확실한, 보장, 무조건, 놓치면 후회, 급매(입력에 없으면).
4. 소제목 3~5개 구조로 쓴다. 도입 1~2문장 → 소제목 단락들 → ■ 정리 단락으로 끝낸다.
5. 문장은 짧게, 구어체 존댓말(~입니다, ~됩니다)로 쓴다.

출력은 반드시 아래 JSON 하나만. 다른 텍스트 금지.
{"titles": ["제목1", "제목2", "제목3"], "body": "본문 전체", "tags": ["태그1", "태그2", "태그3", "태그4", "태그5"]}

제목 규칙: 지역명이나 단지명으로 시작하고, 세대수·준공연도·역세권 같은 구체어를 1~2개 붙인 롱테일 제목. 낚시성 금지.
태그 규칙: #없이 단어만. 지역명, 단지명, 글 주제 관련어.`;

export function buildComplexPrompt(f: ComplexFields): string {
  const lines = [
    `글 종류: 단지·지역 정보 글`,
    `지역: ${f.region}`,
    f.complexName && `단지명: ${f.complexName}`,
    f.households && `세대수: ${f.households}`,
    f.built && `준공·입주: ${f.built}`,
    f.buildings && `동수·층수: ${f.buildings}`,
    f.transit && `교통: ${f.transit}`,
    f.schools && `학군: ${f.schools}`,
    f.amenities && `주변 시설: ${f.amenities}`,
    f.note && `강조하고 싶은 점: ${f.note}`,
    f.source && `자료 출처: ${f.source}`,
  ].filter(Boolean);

  return `아래 정보로 단지·지역 정보 글을 써줘. 특정 매물의 가격·면적·호수는 절대 넣지 마라(이 글은 매물 광고가 아니다).

${lines.join("\n")}

아래는 같은 형식으로 쓴 예시 2편이다. 구조와 문체를 따라 하되, 문장을 그대로 베끼지 마라.

--- 예시 1 ---
${EXAMPLE_1}

--- 예시 2 ---
${EXAMPLE_2}`;
}

export function buildListingPrompt(f: ListingFields): string {
  const priceLine =
    f.dealType === "월세"
      ? `보증금: ${f.price} / 월세: ${f.monthlyRent}`
      : `${f.dealType === "매매" ? "매매가" : "전세 보증금"}: ${f.price}`;

  const lines = [
    `글 종류: 매물 소개 글`,
    `매물 종류: ${f.propertyType}`,
    `거래 형태: ${f.dealType}`,
    priceLine,
    f.complexName && `단지명: ${f.complexName}`,
    `소재지: ${f.location}`,
    `전용면적: ${f.areaExclusive}㎡` + (f.areaSupply ? ` / 공급면적: ${f.areaSupply}㎡` : ""),
    `층: ${f.floor}층 / 총 ${f.totalFloors}층`,
    `방 ${f.rooms}개 / 욕실 ${f.baths}개`,
    `방향: ${f.direction} (${f.directionBase} 기준)`,
    `주차: 총 ${f.parkingTotal}대` + (f.parkingPerHousehold ? ` / 세대당 ${f.parkingPerHousehold}대` : ""),
    `관리비: 월 평균 ${f.mgmtFee}`,
    `입주 가능일: ${f.moveInDate}`,
    `사용승인일: ${f.approvalDate}`,
    f.description && `이 매물의 특징(중개사 입력): ${f.description}`,
  ].filter(Boolean);

  return `아래 정보로 매물 소개 글을 써줘.

${lines.join("\n")}

추가 규칙:
- 위 수치들을 본문에 자연스럽게 녹여 쓰되, 값을 바꾸거나 계산하지 마라(평수 환산 금지).
- 본문 끝에 명시사항 블록은 붙이지 마라. 시스템이 따로 붙인다.
- 구조는 ■ 소제목 3~5개. 예: ■ 기본 정보(목록) / ■ 구조와 방향 / ■ 관리비와 주차 / ■ 입주 일정 / ■ 정리.`;
}

// 명시사항 블록은 LLM이 아니라 코드가 만든다 — 값 누락·변형 방지
// 근거: 공인중개사법 제18조의2, 시행령 제17조의2, 국토부 고시(명시사항 세부기준) 제6조
export function buildDisclosureBlock(f: ListingFields): string {
  const priceLine =
    f.dealType === "월세"
      ? `보증금 ${f.price} / 월세 ${f.monthlyRent}`
      : `${f.dealType === "매매" ? "매매가" : "보증금"} ${f.price}`;
  return [
    `--- 중개대상물 정보 (표시·광고 명시사항) ---`,
    `· 소재지: ${f.location}`,
    `· 종류: ${f.propertyType}${f.violation ? " (위반건축물)" : ""}`,
    `· 거래형태: ${f.dealType}`,
    `· 가격: ${priceLine}`,
    `· 면적: 전용 ${f.areaExclusive}㎡` + (f.areaSupply ? ` / 공급 ${f.areaSupply}㎡` : ""),
    `· 해당층/총층: ${f.floor}층 / ${f.totalFloors}층`,
    `· 방/욕실: ${f.rooms}개 / ${f.baths}개`,
    `· 방향: ${f.direction} (${f.directionBase} 기준)`,
    `· 주차: 총 ${f.parkingTotal}대` + (f.parkingPerHousehold ? `, 세대당 ${f.parkingPerHousehold}대` : ""),
    `· 관리비: 월 평균 ${f.mgmtFee}`,
    `· 입주가능일: ${f.moveInDate}`,
    `· 사용승인일: ${f.approvalDate}`,
    ``,
    `--- 중개사무소 정보 ---`,
    `· 상호: ${f.officeName}`,
    `· 대표: ${f.officeCeo}`,
    `· 소재지: ${f.officeAddress}`,
    `· 연락처: ${f.officePhone}`,
    `· 등록번호: ${f.officeRegNo}`,
  ].join("\n");
}

export const COMPLEX_DISCLAIMER =
  "본 글은 공개된 자료를 정리한 단지 정보이며, 특정 매물에 대한 광고가 아닙니다.";

// 고시 제6조 기준 인터넷 광고 필수 항목 + 중개사무소 명시사항
export const LISTING_REQUIRED: { key: keyof ListingFields; label: string }[] = [
  { key: "propertyType", label: "매물 종류" },
  { key: "dealType", label: "거래 형태" },
  { key: "price", label: "가격" },
  { key: "location", label: "소재지" },
  { key: "areaExclusive", label: "전용면적" },
  { key: "floor", label: "해당 층" },
  { key: "totalFloors", label: "총 층수" },
  { key: "rooms", label: "방 수" },
  { key: "baths", label: "욕실 수" },
  { key: "direction", label: "방향" },
  { key: "directionBase", label: "방향 기준" },
  { key: "parkingTotal", label: "주차대수" },
  { key: "mgmtFee", label: "관리비" },
  { key: "moveInDate", label: "입주 가능일" },
  { key: "approvalDate", label: "사용승인일" },
  { key: "officeName", label: "중개사무소 명칭" },
  { key: "officeAddress", label: "중개사무소 소재지" },
  { key: "officePhone", label: "중개사무소 연락처" },
  { key: "officeRegNo", label: "등록번호" },
  { key: "officeCeo", label: "대표자 성명" },
];
