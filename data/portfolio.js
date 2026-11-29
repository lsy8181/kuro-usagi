/* =========================================================
   포트폴리오
   categories : 필터 버튼. 추가 · 삭제하면 버튼도 따라 바뀝니다.
   works      : 작업물
     - category : categories 의 id
     - product  : (선택) products.js 의 상품 id. 적어 두면 패키지 화면의 최신 작업 슬라이드에서 그 상품의 작업으로 쓰입니다.
                  없으면 같은 카테고리의 가장 최근 작업을 보여 줍니다.
     - openDate : (선택) 공개 지정일 "YYYY-MM-DD". 그날 전에는 잠금 카드로만 보이고, 그날부터 자동으로 공개됩니다.
     - date     : 업로드 날짜 "YYYY-MM-DD". 카드 아래에 표시됩니다. 비워 두면 표시하지 않습니다.
     - visible  : false 이면 사이트에 표시하지 않습니다.
     - images   : [{ src, alt }]  여러 장이면 확대 보기에서 이전 · 다음으로 넘깁니다.
                  src 를 비워 두면 샘플 이미지가 대신 표시됩니다.
                  예) { src: "assets/portfolio/debut-thumb-01.webp", alt: "데뷔 방송 썸네일" }
   ========================================================= */
window.KU_DATA = window.KU_DATA || {};

KU_DATA.portfolio = {
  /* 처음에 보여 줄 개수. 그보다 많으면 "모든 포트폴리오 보기" 버튼이 생깁니다.
     works 는 위에 적은 것이 최근 작업입니다. 새 작업물은 맨 위에 추가하세요. */
  initialCount: 9,
  categories: [
    { id: "screen", name: "방송 화면", en: "SCREEN" },
    { id: "thumbnail", name: "썸네일", en: "THUMBNAIL" },
    { id: "poster", name: "포스터", en: "POSTER" },
    { id: "schedule", name: "스케줄", en: "SCHEDULE" },
    { id: "logo", name: "로고", en: "LOGO" },
    { id: "goods", name: "굿즈", en: "GOODS" }
  ],
  works: [
    { id: "w01", title: "방송 화면 레이아웃", date: "2026-11-20", category: "screen", visible: true, images: [{ src: "", alt: "" }, { src: "", alt: "" }, { src: "", alt: "" }] },
    { id: "w02", title: "데뷔 방송 썸네일", date: "2026-11-08", category: "thumbnail", visible: true, images: [{ src: "", alt: "" }] },
    { id: "w03", title: "데뷔 홍보 포스터", date: "2026-10-27", openDate: "2026-12-25", category: "poster", visible: true, images: [{ src: "", alt: "" }, { src: "", alt: "" }] },
    { id: "w04", title: "주간 방송 시간표", date: "2026-10-12", category: "schedule", visible: true, images: [{ src: "", alt: "" }] },
    { id: "w05", title: "엠블럼 방송 로고", date: "2026-09-30", category: "logo", visible: true, images: [{ src: "", alt: "" }, { src: "", alt: "" }] },
    { id: "w06", title: "버추얼 키 비주얼 포스터", date: "2026-09-14", category: "poster", visible: true, images: [{ src: "", alt: "" }] },
    { id: "w07", title: "고정틀 다시보기 썸네일", date: "2026-08-29", category: "thumbnail", visible: true, images: [{ src: "", alt: "" }, { src: "", alt: "" }] },
    { id: "w08", title: "채팅 UI 세트", date: "2026-08-11", category: "screen", visible: true, images: [{ src: "", alt: "" }] },
    { id: "w09", title: "아크릴 스탠드 도안", date: "2026-07-26", category: "goods", visible: true, images: [{ src: "", alt: "" }] },
    { id: "w10", title: "RT 공개 포스터", date: "2026-07-05", category: "poster", visible: true, images: [{ src: "", alt: "" }] },
    { id: "w11", title: "특수 콘텐츠 썸네일", date: "2026-06-18", category: "thumbnail", visible: true, images: [{ src: "", alt: "" }] },
    { id: "w12", title: "커스텀 주간 방송 시간표", date: "2026-05-30", category: "schedule", visible: true, images: [{ src: "", alt: "" }, { src: "", alt: "" }] },
    { id: "w13", title: "타이포 방송 로고", date: "2026-05-09", category: "logo", visible: true, images: [{ src: "", alt: "" }] },
    { id: "w14", title: "스티커 세트 도안", date: "2026-04-21", category: "goods", visible: true, images: [{ src: "", alt: "" }] }
  ]
};
