# KURO USAGI

정적 사이트입니다. 폴더째 호스팅에 올리거나 index.html 을 브라우저로 열면 됩니다.

## 내용 수정 (HTML 수정 불필요)
- data/site.js       브랜드 문구, 로고 경로, 소개, 진행 과정, 신청 양식, 주의사항, 문의 채널
- data/products.js   상품 · 가격 · 옵션 (가격의 단일 원본)
- data/packages.js   패키지 구성과 판매 금액 (개별 합계 · 할인율은 자동 계산)
- data/portfolio.js  포트폴리오 카테고리와 작업물
- data/workslots.js  작업 슬롯 상태, 작업 가능일, 업데이트 날짜

## 실제 운영 전에
1. assets/logo/ 에 로고를 넣고 site.js 의 brand.logo 경로를 채웁니다.
2. assets/portfolio/ 에 이미지를 넣고 portfolio.js 의 src 를 채웁니다 (WebP 권장).
3. 가격 · 슬롯 · 주의사항을 실제 내용으로 바꾼 뒤 site.js 의 sampleMode 를 false 로 바꿉니다.
4. site.js 의 contacts 에 신청서를 받을 채널을 넣습니다.
5. 본문 폰트 Pretendard 는 assets/fonts/PretendardVariable.woff2 로 함께 들어 있습니다 (SIL OFL 1.1).

## 신청서 폰트 (Mona10x12)
신청서와 날짜 선택 버튼은 Mona10x12 (Monad ABXY, SIL OFL 1.1) 를 씁니다.
지금은 제작자의 CDN 에서 불러옵니다. https://github.com/MonadABXY/mona-font 의 web 폴더에서
Mona10x12.woff2, Mona10x12-Bold.woff2 를 받아 assets/fonts/ 에 넣으면 그 파일을 우선 사용합니다.
