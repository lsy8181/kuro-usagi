/* =========================================================
   KURO USAGI — 사이트 공통 데이터
   브랜드 문구, 소개, 진행 과정, 신청 양식, 주의사항을 여기서 수정합니다.
   HTML은 건드리지 않아도 됩니다.
   ========================================================= */
window.KU_DATA = window.KU_DATA || {};

KU_DATA.brand = {
  name: "KURO USAGI",
  tagline: "BROADCAST DESIGN STUDIO",
  slogan: "당신은 방송에만 집중하세요.",
  sloganSub: "디자인에 대한 고민은 제가 맡겠습니다.",
  intro: "버튜버와 스트리머를 위한 방송 디자인 스튜디오. 방송 화면부터 썸네일, 포스터, 로고까지 캐릭터의 세계관에 맞춰 설계합니다.",
  motto: "DESIGN FIRST. EXPERIENCE ALWAYS.",
  model: "KU-2026",
  serial: "KU-2026-0001",

  /* 로고 파일 경로. 비워 두면 글자 워드마크가 대신 표시됩니다.
     예) crt: "assets/logo/kuro-usagi-crt.webp", basic: "assets/logo/kuro-usagi.svg" */
  logo: { crt: "", basic: "" },

  /* true 이면 가격·슬롯·정책 영역에 "SAMPLE DATA" 라벨이 표시됩니다.
     실제 내용으로 교체한 뒤 false 로 바꾸세요. */
  sampleMode: true,

  /* 신청서를 보낼 곳. url 이 있는 항목만 ORDER 영역에 표시됩니다.
     예) { label: "X (Twitter) DM", url: "https://x.com/..." } */
  contacts: []
};

KU_DATA.about = {
  lead: ["Hello,", "I'm Kuro Usagi."],
  /* 문단 안에서 줄을 바꾸려면 \n 을 넣습니다. */
  body: [
    "버튜버와 스트리머의 방송을 디자인하는 KURO USAGI입니다.\n10년 동안 방송 디자인과 일러스트를 함께 해 왔습니다.",
    "예쁜 화면보다 먼저, 방송을 켰을 때 시청자가 무엇을 보고\n스트리머가 무엇을 조작하는지부터 살핍니다."
  ],
  /* 소개 영역의 휴대 기기 안에 들어가는 캐릭터 이미지. src 를 비우면 표시하지 않습니다. */
  character: {
    src: "assets/logo/kuro-usagi-crt.webp", alt: "KURO USAGI 토끼 캐릭터 심볼",
    emboss: "KH", model: "USAGI-DEX · (A)", plateSub: "「 KURO USAGI 」", plateTitle: "PROFILE"
  },
  /* 하는 일. "menu" 로 두면 DESIGN MENU(products.js)의 상품명을 그대로 나열합니다.
     직접 적으려면 ["방송 화면", "로고"] 처럼 배열로 바꾸세요. */
  skills: "menu",
  /* 사용하는 툴. level 은 1~levelMax 칸으로 표시되며 0 이면 칸을 숨깁니다. */
  levelMax: 6,
  tools: [
    { abbr: "PS", name: "Photoshop", use: "합성 · 보정 · 최종 출력", level: 3 },
    { abbr: "FG", name: "Figma", use: "레이아웃 · UI · 템플릿", level: 5 },
    { abbr: "CSP", name: "Clip Studio Paint", use: "일러스트 · 채색", level: 6 },
    { abbr: "AE", name: "After Effects", use: "모션 · 영상 효과", level: 4 },
    { abbr: "AI", name: "Illustrator", use: "로고 · 벡터 작업", level: 3 }
  ],
  principles: [
    { title: "10년차 방송 디자인 · 일러스트", desc: "디자인과 일러스트를 함께 다뤄 캐릭터와 화면이 따로 놀지 않습니다." },
    { title: "사용자 경험 중심", desc: "시청자가 읽는 순서와 스트리머가 쓰는 동선을 기준으로 배치합니다." },
    { title: "방송 환경을 고려한 설계", desc: "채팅창, 캠 위치, 플랫폼 UI에 가려지는 영역까지 계산해 제작합니다." },
    { title: "캐릭터 맞춤 브랜딩", desc: "컬러, 서체, 모티브를 캐릭터의 개성과 세계관에서 가져옵니다." }
  ]
};

KU_DATA.process = [
  { title: "신청서 및 자료 확인", desc: "신청 양식과 캐릭터 자료를 보내 주세요." },
  { title: "작업 상담 및 결제", desc: "구성과 일정, 금액을 확정하고 결제합니다." },
  { title: "디자인 방향 설정 및 제작", desc: "콘셉트를 정리한 뒤 제작에 들어갑니다." },
  { title: "시안 확인 및 피드백", desc: "시안을 보고 수정할 부분을 알려 주세요." },
  { title: "최종 작업물 전달", desc: "완성 파일과 적용 안내를 전달합니다." }
];

KU_DATA.order = {
  title: "KURO USAGI 커미션 신청서",
  guide: "오른쪽 양식에 바로 적은 뒤 복사해서 아트머그 문의로 보내 주세요. 자료가 구체적일수록 첫 시안이 정확해집니다.",
  /* 신청 양식 항목
     input : "text" 한 줄 · "area" 여러 줄 · "date" 날짜 선택.  없으면 적는 칸이 없습니다.
     auto  : "cart" 장바구니 내용 · "disclosure" 아래 공개 옵션에서 고른 내용이 자동으로 들어갑니다.
     note  : 항목 아래 안내 문구.  placeholder : 칸 안의 예시 문구. */
  fields: [
    { label: "신청 상품 및 추가 옵션", auto: "cart" },
    { label: "캐릭터 이름", input: "text", placeholder: "예시) 쿠로 우사기 (KURO USAGI)" },
    { label: "캐릭터 이미지 및 설정 자료", note: "아트머그 문의에 첨부해 주세요." },
    { label: "원하는 디자인 콘셉트", input: "area", placeholder: "예시) 레트로 게임기 느낌, 귀엽지만 깔끔하게" },
    { label: "메인 컬러 및 포인트 컬러", input: "text", placeholder: "예시) 메인 검정 · 포인트 와인 레드 (#850D30)" },
    { label: "디자인 참고 사항", input: "area", placeholder: "예시) 포트폴리오 중 「데뷔 홍보 포스터」처럼 해 주세요", note: "별도로 참고 이미지가 있다면 아트머그 문의에 첨부해 주세요." },
    { label: "필수로 포함되어야 하는 요소", input: "area", placeholder: "예시) 캐릭터 이름 로고, 토끼 심볼, 데뷔 날짜와 방송 시간" },
    { label: "희망 마감일", input: "date" },
    { label: "포트폴리오 공개 여부", auto: "disclosure" },
    { label: "기타 요청 사항", input: "area", placeholder: "예시) 치지직 방송용입니다. 캠 위치는 오른쪽 아래예요." }
  ],
  /* 포트폴리오 공개 옵션: 하나만 고를 수 있고, 맨 위 항목이 기본 선택입니다.
     price 는 추가금(원), needsDate: true 이면 공개 가능 날짜를 적는 칸이 나옵니다. */
  disclosure: [
    { name: "전체 공개", desc: "작업물을 그대로 포트폴리오에 올립니다.", price: 0 },
    { name: "지정일 이후 공개", desc: "데뷔일 등 정해 주신 날짜 이후에 공개합니다.", price: 10000, needsDate: true },
    { name: "캐릭터 비공개 (실루엣 처리)", desc: "캐릭터를 실루엣으로 가리고 디자인만 공개합니다.", price: 15000 },
    { name: "전체 비공개", desc: "포트폴리오에 올리지 않습니다.", price: 30000 }
  ]

};

/* 주의사항. "추가금 발생 조건", "일러스트 및 자료 사용 권한", "TEMIS 및 TOKPI 이용 안내"는 아직 예시 문구입니다. */
KU_DATA.notices = [
  { title: "작업 기간 및 마감 안내", lines: [
    "결제를 확인한 순서대로 그달 슬롯에 들어갑니다. 그달 슬롯이 마감되면 다음 달 슬롯으로 잡힙니다.",
    "자료 전달이나 시안 확인이 늦어지면 전체 일정도 그만큼 늦어집니다.",
    "방송 날짜가 정해져 있으면 문의 때 알려 주세요. 빠른 마감은 일정에 따라 어려울 수 있습니다."] },
  { title: "수정 가능 횟수 및 범위", lines: [
    "오마카세 작업은 수정할 수 없습니다. 그 외에는 최대 3회까지 수정할 수 있고, 3회를 모두 쓴 뒤에는 1회당 10,000원의 추가금이 붙습니다.",
    "확정된 콘셉트를 바꾸는 수정은 새 작업으로 봅니다."] },
  { title: "추가금 발생 조건", lines: ["수정 횟수 초과, 구성 추가, 급한 일정은 추가금이 발생할 수 있습니다.", "추가금은 작업 전에 먼저 안내하고 동의를 받습니다."] },
  { title: "작업물 저작권 및 사용 범위", lines: [
    "작업물의 저작권은 KURO USAGI에 있으며, 의뢰인은 방송과 홍보 용도로 사용할 수 있습니다.",
    "굿즈 디자인을 제외한 상업적 2차 가공이나 재판매는 사전 협의가 필요합니다."] },
  { title: "포트폴리오 공개 정책", lines: [
    "디자인 저작권은 쿠로우사기에 있습니다. 완성작은 쿠로우사기의 포트폴리오로 공개할 수 있습니다.",
    "공개를 원하지 않으면 「전체 비공개」, 캐릭터만 가리고 싶으면 「캐릭터 비공개 (실루엣 처리)」, 공개 시기만 늦추고 싶으면 「지정일 이후 공개」 옵션을 골라 주세요.",
    "「지정일 이후 공개」를 고르면 정해 주신 날짜에 맞춰 바로 공개합니다."] },
  { title: "일러스트 및 자료 사용 권한", lines: ["전달하는 일러스트와 자료는 의뢰인이 사용 권한을 가진 것이어야 합니다.", "권한 문제로 생기는 분쟁은 의뢰인에게 책임이 있습니다."] },
  { title: "TEMIS 및 TOKPI 이용 안내", lines: ["TEMIS · TOKPI 적용 상품은 해당 서비스 이용 환경이 필요합니다.", "적용 방법은 작업물과 함께 안내합니다."] }
];
