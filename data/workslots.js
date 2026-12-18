/* =========================================================
   작업 슬롯 (월별)
   - month : "YYYY-MM"
   - slots : 그 달의 슬롯. 배열 길이가 전체 슬롯 수입니다.
     status : "available"   신청 가능
              "reserved"    예약 완료
              "in-progress" 작업 중
              "closed"      신청 마감
   개인정보 보호를 위해 고객명 · 캐릭터 정보는 넣지 않습니다.

   적는 방법 예)
   months: [
     { month: "2026-12", slots: [{ status: "in-progress" }, { status: "reserved" }, { status: "available" }] },
     { month: "2027-01", slots: [{ status: "available" }, { status: "available" }, { status: "available" }] }
   ]
   ========================================================= */
window.KU_DATA = window.KU_DATA || {};

KU_DATA.workslots = {
  updated: "2026-12-18",      // 최근 업데이트 날짜 "YYYY-MM-DD"

  /* 월 카드는 방문한 날짜 기준으로 "이번 달부터 monthsShown 개월"이 자동으로 표시됩니다.
     달이 바뀌면 지난 달은 사라지고 맨 오른쪽에 새 달이 생깁니다. (11월이 끝나면 12월 ~ 4월)
     아래 months 에 적지 않은 달은 slotsPerMonth 칸이 전부 "신청 가능"으로 열립니다.
     예약 · 작업 중인 슬롯이 생긴 달만 months 에 적으면 됩니다. */
  monthsShown: 5,
  slotsPerMonth: 6,
  months: [
    { month: "2026-12", slots: [{ status: "reserved" }, { status: "reserved" }, { status: "reserved" }, { status: "reserved" }, { status: "reserved" }, { status: "reserved" }] },
    { month: "2027-01", slots: [{ status: "reserved" }, { status: "reserved" }, { status: "available" }, { status: "available" }, { status: "available" }, { status: "available" }] }
  ]
};
