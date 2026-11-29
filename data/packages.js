/* =========================================================
   특가 패키지
   - items   : products.js 의 상품 id 목록
   - extends : 다른 패키지의 구성을 통째로 포함할 때 그 패키지 id
   - price   : 패키지 판매 금액 (원)
   개별 구매 합계와 할인 금액은 자동 계산됩니다.
   - group   : 같은 group 의 패키지는 장바구니에 하나만 담깁니다 (BASIC 과 FULL 중 하나).
   ========================================================= */
window.KU_DATA = window.KU_DATA || {};

KU_DATA.packages = [
  { id: "basic-debut", tier: "BASIC", group: "debut", name: "DEBUT PACK", desc: "데뷔에 꼭 필요한 네 가지",
    items: ["poster-rt", "thumb-debut", "poster-debut", "sch-basic"], price: 200000 },
  { id: "full-debut", tier: "FULL", group: "debut", name: "DEBUT PACK", desc: "데뷔부터 정규 방송까지 한 번에",
    extends: "basic-debut",
    items: ["logo-typo", "thumb-frame", "poster-kv", "scr-chat-tokpi"], price: 390000 },
  { id: "event", tier: "EVENT", name: "EVENT PACK", desc: "기념 방송과 이벤트 준비",
    items: ["thumb-special", "poster-etc"], price: 75000 }
];
