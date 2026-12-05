/* =========================================================
   포트폴리오  (kuro-usagi-admin/admin.html 로 만든 파일)
   categories : 필터 버튼.  works : 작업물 (위에 있을수록 최근 작업)
     - category : categories 의 id
     - product  : (선택) products.js 의 상품 id
     - date     : 업로드 날짜 "YYYY-MM-DD"
     - openDate : (선택) 공개 지정일. 그날 전에는 잠금 카드로 보이고 그날부터 자동 공개됩니다.
     - visible  : false 이면 사이트에 표시하지 않습니다.
     - images   : [{ src, alt }]  src 를 비워 두면 샘플 이미지가 표시됩니다.
   ========================================================= */
window.KU_DATA = window.KU_DATA || {};

KU_DATA.portfolio = {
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
    { id: "w73", title: "[푸콩이] MV 썸네일", date: "2026-11-30", category: "thumbnail", product: "thumb-special", visible: true, images: [{ src: "assets/portfolio/2026-11-30-thumbnail-0bvd-1.webp", alt: "[푸콩이] MV 썸네일" }] },
    { id: "w65", title: "주간 방송 시간표", date: "2026-11-30", category: "schedule", product: "sch-advanced", visible: true, images: [{ src: "assets/portfolio/2026-11-30-schedule-pckb-1.webp", alt: "주간 방송 시간표" }] },
    { id: "w61", title: "주간 방송 시간표", date: "2026-11-30", category: "schedule", product: "sch-advanced", visible: true, images: [{ src: "assets/portfolio/2026-11-30-schedule-p0yz-1.webp", alt: "주간 방송 시간표" }] },
    { id: "w67", title: "[TOKPI] 엠블럼 로고 디자인", date: "2026-11-30", category: "logo", product: "logo-emblem", visible: true, images: [{ src: "assets/portfolio/2026-11-30-logo-233f-1.webp", alt: "[TOKPI] 엠블럼 로고 디자인" }] },
    { id: "w09", title: "[리피] 데뷔 방송 썸네일", date: "2026-11-30", category: "thumbnail", product: "thumb-debut", visible: true, images: [{ src: "assets/portfolio/2026-11-30-thumbnail-xdid-1.webp", alt: "[리피] 데뷔 방송 썸네일" }] },
    { id: "w59", title: "[마무 Mamuu] 주간 방송 시간표", date: "2026-11-30", category: "schedule", product: "sch-basic", visible: true, images: [{ src: "assets/portfolio/2026-11-30-schedule-lt4j-1.webp", alt: "[마무 Mamuu] 주간 방송 시간표" }] },
    { id: "w56", title: "[미치르] 주간 방송 시간표", date: "2025-12-30", category: "schedule", product: "sch-basic", visible: true, images: [{ src: "assets/portfolio/2025-12-30-schedule-k030-1.webp", alt: "[미치르] 주간 방송 시간표" }] },
    { id: "w71", title: "[시로우미 미루루] 바삭팝콘 홍보지", date: "2026-11-30", category: "poster", product: "poster-etc", visible: true, images: [{ src: "assets/portfolio/2026-11-30-poster-wfgi-1.webp", alt: "[시로우미 미루루] 바삭팝콘 홍보지" }] },
    { id: "w07", title: "[리피] 데뷔 PV 썸네일", date: "2026-11-30", category: "thumbnail", product: "thumb-pv", visible: true, images: [{ src: "assets/portfolio/2026-11-30-thumbnail-wuhq-1.webp", alt: "[리피] 데뷔 PV 썸네일" }] },
    { id: "w66", title: "[쿠로우사기] 엠블럼 로고 디자인", date: "2026-11-30", category: "logo", product: "logo-emblem", visible: true, images: [{ src: "assets/portfolio/2026-11-30-logo-s085-1.webp", alt: "[쿠로우사기] 엠블럼 로고 디자인" }] },
    { id: "w68", title: "[시루] 주간 방송 시간표", date: "2026-11-30", category: "schedule", product: "sch-basic", visible: true, images: [{ src: "assets/portfolio/2026-11-30-schedule-smht-1.webp", alt: "[시루] 주간 방송 시간표" }] },
    { id: "w70", title: "[시로우미 미루루] 아크릴스탠드 굿즈 디자인", date: "2026-11-30", category: "goods", product: "goods-design", visible: true, images: [{ src: "assets/portfolio/2026-11-30-goods-v30y-1.webp", alt: "[시로우미 미루루] 아크릴스탠드 굿즈 디자인 1" }, { src: "assets/portfolio/2026-11-30-goods-v30y-2.webp", alt: "[시로우미 미루루] 아크릴스탠드 굿즈 디자인 2" }, { src: "assets/portfolio/2026-11-30-goods-v30y-3.webp", alt: "[시로우미 미루루] 아크릴스탠드 굿즈 디자인 3" }] },
    { id: "w72", title: "주간 방송 시간표", date: "2026-11-30", category: "schedule", product: "sch-basic", visible: true, images: [{ src: "assets/portfolio/2026-11-30-schedule-xoyh-1.webp", alt: "주간 방송 시간표 1" }, { src: "assets/portfolio/2026-11-30-schedule-xoyh-2.webp", alt: "주간 방송 시간표 2" }, { src: "assets/portfolio/2026-11-30-schedule-xoyh-3.webp", alt: "주간 방송 시간표 3" }, { src: "assets/portfolio/2026-11-30-schedule-xoyh-4.webp", alt: "주간 방송 시간표 4" }] },
    { id: "w69", title: "[시로우미 미루루] 캔뱃지 디자인", date: "2026-11-30", category: "goods", product: "goods-design", visible: true, images: [{ src: "assets/portfolio/2026-11-30-goods-u5y9-1.webp", alt: "[시로우미 미루루] 캔뱃지 디자인 1" }, { src: "assets/portfolio/2026-11-30-goods-u5y9-2.webp", alt: "[시로우미 미루루] 캔뱃지 디자인 2" }, { src: "assets/portfolio/2026-11-30-goods-u5y9-3.webp", alt: "[시로우미 미루루] 캔뱃지 디자인 3" }] },
    { id: "w64", title: "주간 방송 시간표", date: "2026-11-30", category: "schedule", product: "sch-advanced", visible: true, images: [{ src: "assets/portfolio/2026-11-30-schedule-pa23-1.webp", alt: "주간 방송 시간표" }] },
    { id: "w63", title: "주간 방송 시간표", date: "2026-11-30", category: "schedule", product: "sch-advanced", visible: true, images: [{ src: "assets/portfolio/2026-11-30-schedule-p74r-1.webp", alt: "주간 방송 시간표" }] },
    { id: "w62", title: "주간 방송 시간표", date: "2026-11-30", category: "schedule", product: "sch-advanced", visible: true, images: [{ src: "assets/portfolio/2026-11-30-schedule-p41n-1.webp", alt: "주간 방송 시간표" }] },
    { id: "w60", title: "[도화비]주간 방송 시간표", date: "2026-11-30", category: "schedule", product: "sch-basic", visible: true, images: [{ src: "assets/portfolio/2026-11-30-schedule-om9n-1.webp", alt: "[도화비]주간 방송 시간표" }] },
    { id: "w58", title: "[정라봉] 주간 방송 시간표", date: "2026-11-30", category: "schedule", product: "sch-basic", visible: true, images: [{ src: "assets/portfolio/2026-11-30-schedule-l7z1-1.webp", alt: "[정라봉] 주간 방송 시간표" }] },
    { id: "w57", title: "[비공개] 주간 방송 시간표", date: "2025-12-30", category: "schedule", product: "sch-basic", visible: true, images: [{ src: "assets/portfolio/2025-12-30-schedule-kl6s-1.webp", alt: "[비공개] 주간 방송 시간표" }] },
    { id: "w08", title: "[푸콩이] 데뷔 PV 썸네일", date: "2026-11-30", category: "thumbnail", product: "thumb-pv", visible: true, images: [{ src: "assets/portfolio/2026-11-30-thumbnail-x2na-1.webp", alt: "[푸콩이] 데뷔 PV 썸네일" }] },
    { id: "w55", title: "고정틀 다시보기 썸네일", date: "2026-11-30", category: "thumbnail", product: "thumb-frame", visible: true, images: [{ src: "assets/portfolio/2026-11-30-thumbnail-fuwr-1.webp", alt: "고정틀 다시보기 썸네일" }] },
    { id: "w54", title: "고정틀 다시보기 썸네일", date: "2026-11-30", category: "thumbnail", product: "thumb-frame", visible: true, images: [{ src: "assets/portfolio/2026-11-30-thumbnail-ecir-1.webp", alt: "고정틀 다시보기 썸네일" }] },
    { id: "w53", title: "고정틀 다시보기 썸네일", date: "2026-11-30", category: "thumbnail", product: "thumb-frame", visible: true, images: [{ src: "assets/portfolio/2026-11-30-thumbnail-dedg-1.webp", alt: "고정틀 다시보기 썸네일" }] },
    { id: "w52", title: "고정틀 다시보기 썸네일", date: "2026-11-30", category: "thumbnail", product: "thumb-frame", visible: true, images: [{ src: "assets/portfolio/2026-11-30-thumbnail-d9pv-1.webp", alt: "고정틀 다시보기 썸네일" }] },
    { id: "w51", title: "고정틀 다시보기 썸네일", date: "2026-11-30", category: "thumbnail", product: "thumb-frame", visible: true, images: [{ src: "assets/portfolio/2026-11-30-thumbnail-d6qs-1.webp", alt: "고정틀 다시보기 썸네일" }] },
    { id: "w50", title: "고정틀 다시보기 썸네일", date: "2026-11-30", category: "thumbnail", product: "thumb-frame", visible: true, images: [{ src: "assets/portfolio/2026-11-30-thumbnail-d4fn-1.webp", alt: "고정틀 다시보기 썸네일" }] },
    { id: "w49", title: "고정틀 다시보기 썸네일", date: "2026-11-30", category: "thumbnail", product: "thumb-frame", visible: true, images: [{ src: "assets/portfolio/2026-11-30-thumbnail-d2cr-1.webp", alt: "고정틀 다시보기 썸네일" }] },
    { id: "w48", title: "고정틀 다시보기 썸네일", date: "2026-11-30", category: "thumbnail", product: "thumb-frame", visible: true, images: [{ src: "assets/portfolio/2026-11-30-thumbnail-czrf-1.webp", alt: "고정틀 다시보기 썸네일" }] },
    { id: "w47", title: "고정틀 다시보기 썸네일", date: "2026-11-30", category: "thumbnail", product: "thumb-frame", visible: true, images: [{ src: "assets/portfolio/2026-11-30-thumbnail-cwq3-1.webp", alt: "고정틀 다시보기 썸네일" }] },
    { id: "w46", title: "고정틀 다시보기 썸네일", date: "2026-11-30", category: "thumbnail", product: "thumb-frame", visible: true, images: [{ src: "assets/portfolio/2026-11-30-thumbnail-cu24-1.webp", alt: "고정틀 다시보기 썸네일" }] },
    { id: "w45", title: "고정틀 다시보기 썸네일", date: "2026-11-30", category: "thumbnail", product: "thumb-frame", visible: true, images: [{ src: "assets/portfolio/2026-11-30-thumbnail-crer-1.webp", alt: "고정틀 다시보기 썸네일" }] },
    { id: "w44", title: "고정틀 다시보기 썸네일", date: "2026-11-30", category: "thumbnail", product: "thumb-frame", visible: true, images: [{ src: "assets/portfolio/2026-11-30-thumbnail-com3-1.webp", alt: "고정틀 다시보기 썸네일" }] },
    { id: "w35", title: "[김모야] 주간 방송 시간표", date: "2026-11-30", category: "schedule", product: "sch-basic", visible: true, images: [{ src: "assets/portfolio/2026-11-30-schedule-sbu7-1.webp", alt: "[김모야] 주간 방송 시간표" }] },
    { id: "w43", title: "고정틀 다시보기 썸네일", date: "2026-11-30", category: "thumbnail", product: "thumb-frame", visible: true, images: [{ src: "assets/portfolio/2026-11-30-thumbnail-clum-1.webp", alt: "고정틀 다시보기 썸네일" }] },
    { id: "w41", title: "[비정상 스튜디오] 팀 방송 시간표", date: "2026-11-30", category: "schedule", product: "sch-team", visible: true, images: [{ src: "assets/portfolio/2026-11-30-schedule-vgvg-1.webp", alt: "[비정상 스튜디오] 팀 방송 시간표" }] },
    { id: "w40", title: "[ID:OL] 팀 방송 시간표", date: "2026-11-30", category: "schedule", product: "sch-team", visible: true, images: [{ src: "assets/portfolio/2026-11-30-schedule-v4ak-1.webp", alt: "[ID:OL] 팀 방송 시간표" }] },
    { id: "w39", title: "[오토하 치세] 주간 방송 시간표", date: "2026-11-30", category: "schedule", product: "sch-advanced", openDate: "2027-04-01", visible: true, images: [{ src: "assets/portfolio/2026-11-30-schedule-ubqs-1.webp", alt: "[오토하 치세] 주간 방송 시간표" }] },
    { id: "w38", title: "[쿠먀먀] 주간 방송 시간표", date: "2026-11-30", category: "schedule", product: "sch-advanced", visible: true, images: [{ src: "assets/portfolio/2026-11-30-schedule-tuvw-1.webp", alt: "[쿠먀먀] 주간 방송 시간표" }] },
    { id: "w37", title: "[코미야미] 주간 방송 시간표", date: "2026-11-30", category: "schedule", product: "sch-advanced", visible: true, images: [{ src: "assets/portfolio/2026-11-30-schedule-tne6-1.webp", alt: "[코미야미] 주간 방송 시간표" }] },
    { id: "w36", title: "[카니] 주간 방송 시간표", date: "2026-11-30", category: "schedule", product: "sch-basic", openDate: "2027-02-28", visible: true, images: [{ src: "assets/portfolio/2026-11-30-schedule-tcnw-1.webp", alt: "[카니] 주간 방송 시간표" }] },
    { id: "w34", title: "[세카 파프니르] 주간 방송 시간표", date: "2026-11-30", category: "schedule", product: "sch-basic", visible: true, images: [{ src: "assets/portfolio/2026-11-30-schedule-ronw-1.webp", alt: "[세카 파프니르] 주간 방송 시간표" }] },
    { id: "w33", title: "[한도이] 주간 방송 시간표", date: "2026-11-30", category: "schedule", product: "sch-basic", visible: true, images: [{ src: "assets/portfolio/2026-11-30-schedule-r6lw-1.webp", alt: "[한도이] 주간 방송 시간표" }] },
    { id: "w32", title: "[유마넨] 주간 방송 시간표", date: "2026-11-30", category: "schedule", product: "sch-basic", visible: true, images: [{ src: "assets/portfolio/2026-11-30-schedule-qy30-1.webp", alt: "[유마넨] 주간 방송 시간표" }] },
    { id: "w31", title: "[올빠미] 주간 방송 시간표", date: "2026-11-30", category: "schedule", product: "sch-basic", visible: true, images: [{ src: "assets/portfolio/2026-11-30-schedule-qkuc-1.webp", alt: "[올빠미] 주간 방송 시간표" }] },
    { id: "w30", title: "[여우연] 주간 방송 시간표", date: "2026-11-30", category: "schedule", product: "sch-basic", visible: true, images: [{ src: "assets/portfolio/2026-11-30-schedule-pj1g-1.webp", alt: "[여우연] 주간 방송 시간표" }] },
    { id: "w29", title: "[아카바네 유이] 주간 방송 시간표", date: "2026-11-30", category: "schedule", product: "sch-basic", visible: true, images: [{ src: "assets/portfolio/2026-11-30-schedule-pd0s-1.webp", alt: "[아카바네 유이] 주간 방송 시간표" }] },
    { id: "w28", title: "[아오이 히르] 주간 방송 시간표", date: "2026-11-30", category: "schedule", product: "sch-basic", visible: true, images: [{ src: "assets/portfolio/2026-11-30-schedule-o6j0-1.webp", alt: "[아오이 히르] 주간 방송 시간표" }] },
    { id: "w27", title: "[버찌] 주간 방송 시간표", date: "2026-11-30", category: "schedule", product: "sch-basic", visible: true, images: [{ src: "assets/portfolio/2026-11-30-schedule-nvdg-1.webp", alt: "[버찌] 주간 방송 시간표" }] },
    { id: "w26", title: "[미라 세티오어] 주간 방송 시간표", date: "2026-11-30", category: "schedule", product: "sch-basic", visible: true, images: [{ src: "assets/portfolio/2026-11-30-schedule-np9g-1.webp", alt: "[미라 세티오어] 주간 방송 시간표" }] },
    { id: "w25", title: "[도도리코] 주간 방송 시간표", date: "2026-11-30", category: "schedule", product: "sch-basic", visible: true, images: [{ src: "assets/portfolio/2026-11-30-schedule-nfrt-1.webp", alt: "[도도리코] 주간 방송 시간표" }] },
    { id: "w24", title: "[루가] 주간 방송 시간표", date: "2026-11-30", category: "schedule", product: "sch-basic", visible: true, images: [{ src: "assets/portfolio/2026-11-30-schedule-n7ck-1.webp", alt: "[루가] 주간 방송 시간표" }] },
    { id: "w23", title: "[다르] 주간 방송 시간표", date: "2026-11-30", category: "schedule", product: "sch-advanced", visible: true, images: [{ src: "assets/portfolio/2026-11-30-schedule-mvvo-1.webp", alt: "[다르] 주간 방송 시간표" }] },
    { id: "w22", title: "[리피] 주간 방송 시간표", date: "2026-11-30", category: "schedule", product: "sch-basic", visible: true, images: [{ src: "assets/portfolio/2026-11-30-schedule-mk9x-1.webp", alt: "[리피] 주간 방송 시간표" }] },
    { id: "w21", title: "[우드] 주간 방송 시간표", date: "2026-11-30", category: "schedule", product: "sch-advanced", visible: true, images: [{ src: "assets/portfolio/2026-11-30-schedule-m42l-1.webp", alt: "[우드] 주간 방송 시간표" }] },
    { id: "w20", title: "[아인스] 주간 방송 시간표", date: "2026-11-30", category: "schedule", product: "sch-basic", visible: true, images: [{ src: "assets/portfolio/2026-11-30-schedule-lpa4-1.webp", alt: "[아인스] 주간 방송 시간표 1" }, { src: "assets/portfolio/2026-11-30-schedule-lpa4-2.webp", alt: "[아인스] 주간 방송 시간표 2" }] },
    { id: "w19", title: "[베루밍] 주간 방송 시간표", date: "2026-11-30", category: "schedule", product: "sch-basic", visible: true, images: [{ src: "assets/portfolio/2026-11-30-schedule-hzwk-1.webp", alt: "[베루밍] 주간 방송 시간표" }] },
    { id: "w18", title: "[묵무키] 주간 방송 시간표", date: "2026-11-30", category: "schedule", product: "sch-advanced", visible: true, images: [{ src: "assets/portfolio/2026-11-30-schedule-hrg4-1.webp", alt: "[묵무키] 주간 방송 시간표" }] },
    { id: "w17", title: "팀 방송 시간표", date: "2026-11-30", category: "schedule", product: "sch-team", visible: true, images: [{ src: "assets/portfolio/2026-11-30-schedule-h5z0-1.webp", alt: "팀 방송 시간표" }] },
    { id: "w16", title: "[루빗] 주간 방송 시간표", date: "2026-11-30", category: "schedule", product: "sch-basic", visible: true, images: [{ src: "assets/portfolio/2026-11-30-schedule-ghcc-1.webp", alt: "[루빗] 주간 방송 시간표" }] },
    { id: "w15", title: "[푸콩이] 24시간 방송 대기화면", date: "2026-11-30", category: "screen", product: "scr-special", visible: true, images: [{ src: "assets/portfolio/2026-11-30-screen-50d9-1.webp", alt: "[푸콩이] 24시간 방송 대기화면 1" }, { src: "assets/portfolio/2026-11-30-screen-50d9-2.webp", alt: "[푸콩이] 24시간 방송 대기화면 2" }, { src: "assets/portfolio/2026-11-30-screen-50d9-3.webp", alt: "[푸콩이] 24시간 방송 대기화면 3" }] },
    { id: "w14", title: "[루미벨] 아이돌 로고", date: "2026-11-30", category: "logo", product: "logo-typo", visible: true, images: [{ src: "assets/portfolio/2026-11-30-logo-39od-1.webp", alt: "[루미벨] 아이돌 로고" }] },
    { id: "w13", title: "[시로우미 미루루] 휴방 일기 포스터", date: "2026-11-30", category: "poster", product: "poster-etc", visible: true, images: [{ src: "assets/portfolio/2026-11-30-poster-1zhp-1.webp", alt: "[시로우미 미루루] 휴방 일기 포스터" }] },
    { id: "w12", title: "[푸콩이] 콘텐츠 안내 포스터", date: "2026-11-30", category: "poster", product: "poster-content", visible: true, images: [{ src: "assets/portfolio/2026-11-30-poster-zg7y-1.webp", alt: "[푸콩이] 콘텐츠 안내 포스터" }] },
    { id: "w11", title: "[리피] RT 공개 포스터", date: "2026-11-30", category: "poster", product: "poster-rt", visible: true, images: [{ src: "assets/portfolio/2026-11-30-poster-ysym-1.webp", alt: "[리피] RT 공개 포스터" }] },
    { id: "w10", title: "[푸콩이] RT 공개 포스터", date: "2026-11-30", category: "poster", product: "poster-rt", visible: true, images: [{ src: "assets/portfolio/2026-11-30-poster-ymtq-1.webp", alt: "[푸콩이] RT 공개 포스터" }] },
    { id: "w06", title: "[리피] 데뷔 홍보 포스터", date: "2026-11-30", category: "poster", product: "poster-debut", visible: true, images: [{ src: "assets/portfolio/2026-11-30-poster-waxx-1.webp", alt: "[리피] 데뷔 홍보 포스터" }] },
    { id: "w05", title: "[푸콩이] 데뷔 홍보 포스터", date: "2026-11-30", category: "poster", product: "poster-debut", visible: true, images: [{ src: "assets/portfolio/2026-11-30-poster-w345-1.webp", alt: "[푸콩이] 데뷔 홍보 포스터" }] },
    { id: "w04", title: "[뮤리벨렌] 굿즈 인포", date: "2026-11-30", category: "goods", product: "goods-info", visible: true, images: [{ src: "assets/portfolio/2026-11-30-goods-vbst-1.webp", alt: "[뮤리벨렌] 굿즈 인포" }] },
    { id: "w03", title: "[비야무] 굿즈 인포", date: "2026-11-30", category: "goods", product: "goods-info", visible: true, images: [{ src: "assets/portfolio/2026-11-30-goods-umok-1.webp", alt: "[비야무] 굿즈 인포 1" }, { src: "assets/portfolio/2026-11-30-goods-umok-2.webp", alt: "[비야무] 굿즈 인포 2" }, { src: "assets/portfolio/2026-11-30-goods-umok-3.webp", alt: "[비야무] 굿즈 인포 3" }] },
    { id: "w02", title: "[푸콩이] 굿즈 인포", date: "2026-11-30", category: "goods", product: "goods-info", visible: true, images: [{ src: "assets/portfolio/2026-11-30-goods-u7dq-1.webp", alt: "[푸콩이] 굿즈 인포 1" }, { src: "assets/portfolio/2026-11-30-goods-u7dq-2.webp", alt: "[푸콩이] 굿즈 인포 2" }] },
    { id: "w01", title: "[시로우미 미루루] 굿즈 인포", date: "2026-11-30", category: "goods", product: "goods-info", visible: true, images: [{ src: "assets/portfolio/2026-11-30-goods-ta6m-1.webp", alt: "[시로우미 미루루] 굿즈 인포 1" }, { src: "assets/portfolio/2026-11-30-goods-ta6m-2.webp", alt: "[시로우미 미루루] 굿즈 인포 2" }, { src: "assets/portfolio/2026-11-30-goods-ta6m-3.webp", alt: "[시로우미 미루루] 굿즈 인포 3" }] }
  ]
};
