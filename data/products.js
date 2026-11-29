/* =========================================================
   상품 · 가격 (단일 원본)
   패키지의 개별 구매 금액과 할인율은 이 파일의 price 를 기준으로 자동 계산됩니다.
   - id         : 패키지에서 참조하는 고유 값. 바꾸면 packages.js 도 함께 수정하세요.
   - variant    : 같은 이름의 상품을 구분하는 말 (고정틀, 자유형 …). 상품명 앞에 작은 꼬리표로 표시됩니다.
   - price      : 제작 금액 (원). 금액 대신 문구를 쓰려면 price 를 null 로 두고 priceLabel 을 적습니다.
   - options    : 추가 옵션 [{ name, desc, price }]. countable: true 를 주면 － ＋ 버튼으로 수량을 고를 수 있습니다 (unit 은 단위).
   - includes   : 제공 파일 및 구성 (있을 때만 표시)
   - temis / tokpi : 적용 여부
   - portfolio  : 관련 샘플로 연결할 포트폴리오 카테고리 id
   ========================================================= */
window.KU_DATA = window.KU_DATA || {};

(function () {
  const rtOptions = [
    { name: "공개 장수 추가", desc: "공개 단계 1장 추가", price: 10000, countable: true, unit: "장" },
    { name: "움직이는 RT 공개 포스터", desc: "움직임이 포함된 공개 포스터 제작", price: 20000 }
  ];
  const weeklyOptions = [
    { name: "다중 시간 옵션", desc: "하루 2회 방송 일정 표시", price: 40000 },
    { name: "메모 옵션", desc: "주간 공지 및 메모 공간 추가", price: 20000 },
    { name: "오프라인 메모 옵션", desc: "휴방 칸에 별도 메모 작성 가능", price: 20000 }
  ];

  KU_DATA.products = [
    {
      id: "screen", short: "방송 화면", name: "방송 화면 디자인", en: "STREAM OVERLAY", portfolio: "screen",
      items: [
        { id: "scr-chat-game", name: "저스트채팅 + 게임 화면", desc: "정규 방송에 필요한 저스트채팅 및 게임 화면 세트", price: 150000 },
        { id: "scr-special", name: "특수 콘텐츠 화면", desc: "노래, 쇼츠, ASMR 등 콘텐츠 맞춤형 방송 화면", price: 80000 },
        { id: "scr-chat-tokpi", name: "[TOKPI 콜라보] 채팅 뒷배경 + 채팅 UI", desc: "캐릭터 콘셉트에 맞춘 채팅 배경 및 UI 디자인", price: 70000, tokpi: true }
      ]
    },
    {
      id: "thumbnail", short: "썸네일", name: "방송 썸네일 디자인", en: "THUMBNAIL", portfolio: "thumbnail",
      items: [
        { id: "thumb-pv", name: "데뷔 PV 썸네일", desc: "데뷔 프로모션 영상용 썸네일", price: 35000 },
        { id: "thumb-debut", name: "데뷔 방송 썸네일", desc: "데뷔 방송 전용 썸네일", price: 35000 },
        { id: "thumb-special", name: "특수 콘텐츠 썸네일", desc: "생일, N주년, 신의상 공개, ASMR 등 특별 콘텐츠용 썸네일", price: 40000 },
        { id: "thumb-frame", variant: "고정틀", name: "다시보기 썸네일", desc: "고정된 디자인 틀을 활용하는 다시보기 썸네일", price: 30000, temis: true },
        { id: "thumb-free", variant: "자유형", name: "다시보기 썸네일", desc: "구성 요소를 자유롭게 배치할 수 있는 다시보기 썸네일", price: 50000, temis: true }
      ]
    },
    {
      id: "poster", short: "포스터", name: "방송 포스터 디자인", en: "POSTER", portfolio: "poster",
      items: [
        { id: "poster-rt", name: "RT 공개 포스터", desc: "단계별 캐릭터 공개 포스터 (기본 변화 4장)", price: 60000, options: rtOptions },
        { id: "poster-debut", name: "데뷔 홍보 포스터", desc: "데뷔 일정 및 방송 홍보용 포스터", price: 40000 },
        { id: "poster-kv", name: "버추얼 키 비주얼 포스터", desc: "캐릭터의 개성과 세계관을 강조하는 포스터", price: 40000 },
        { id: "poster-content", name: "콘텐츠 안내 포스터", desc: "방송 콘텐츠 및 기획 안내용 포스터", price: 50000 },
        { id: "poster-etc", name: "기타 포스터", desc: "원하는 기획에 맞춘 맞춤형 포스터", price: 50000 }
      ]
    },
    {
      id: "schedule", short: "스케줄", name: "스케줄 디자인", en: "SCHEDULE", portfolio: "schedule",
      items: [
        { id: "sch-basic", variant: "기본형", name: "주간 방송 시간표", desc: "규칙적인 칸 형태의 주간 방송 시간표", price: 85000, temis: true, options: weeklyOptions },
        { id: "sch-advanced", variant: "고급형", name: "주간 방송 시간표", desc: "다양한 칸 형태 및 자유로운 배치의 시간표", price: 110000, temis: true, options: weeklyOptions },
        { id: "sch-team", variant: "자동형", name: "팀 방송 시간표", desc: "팀 단위 방송 일정 관리를 위한 시간표", price: 140000, temis: true },
        { id: "sch-convert", name: "기존 시간표 TEMIS 변환", desc: "기존 시간표 디자인을 TEMIS에서 사용할 수 있도록 변환", price: 50000, temis: true }
      ]
    },
    {
      id: "logo", short: "로고", name: "로고 디자인", en: "LOGO & BRANDING", portfolio: "logo",
      items: [
        { id: "logo-typo", name: "타이포 방송 로고", desc: "캐릭터 이름과 콘셉트를 중심으로 제작하는 타이포그래피 로고", price: 80000 },
        { id: "logo-emblem", name: "브랜딩 엠블럼 로고", desc: "캐릭터의 상징과 세계관을 담은 심볼형 로고", price: 100000 }
      ]
    },
    {
      id: "goods", short: "굿즈", name: "굿즈 디자인", en: "MERCHANDISE", portfolio: "goods",
      items: [
        { id: "goods-info", name: "굿즈 인포", desc: "굿즈 구성, 가격 및 판매 안내 이미지 (기본 2장)", price: 50000,
          options: [{ name: "장수 추가", desc: "안내 이미지 1장 추가", price: 25000, countable: true, unit: "장" }] },
        { id: "goods-design", name: "굿즈 디자인", desc: "굿즈 종류 및 제작 규격에 맞춘 디자인 (1종 기준)", price: 40000 },
        { id: "goods-shop", name: "굿즈 판매처", desc: "굿즈 판매 관련 지원 서비스", price: null, priceLabel: "별도 상담" }
      ]
    }
  ];
})();
