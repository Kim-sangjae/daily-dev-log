// 67단계부터의 화면 리뉴얼. 모든 변경은 stage 조건 안에서만 적용된다.
export const renewalStages = [
  ["디자인 기본", "style: introduce a refined design system", "글꼴 크기·색·버튼·입력창의 기본 디자인을 차분한 흑백 톤으로 다시 잡았다.", "버튼과 입력창의 모양이 모든 화면에서 같은지 확인한다."],
  ["헤더", "style: redesign the storefront header", "안내 띠와 상단에 고정되는 헤더, 정돈된 메뉴를 추가했다.", "스크롤해도 메뉴가 따라오는지 확인한다."],
  ["메인 비주얼", "style: build an editorial hero", "메인 배너를 문구와 상품 그림이 함께 보이는 화보형 구성으로 바꿨다.", "배너를 앞뒤로 넘겨 본다."],
  ["상품 이미지", "style: unify product artwork", "상품 그림을 같은 조명과 비율의 일러스트로 통일했다.", "목록과 상세 화면의 상품 그림을 비교한다."],
  ["상품 카드", "style: restyle the product grid", "테두리 없는 세로형 카드와 여백 중심의 상품 목록으로 바꿨다.", "휴대폰 너비에서 두 줄로 보이는지 확인한다."],
  ["필터 바", "style: tidy catalog filters", "검색·분류·정렬을 한 줄의 도구 막대로 정리했다.", "검색과 분류를 함께 바꿔 본다."],
  ["상품 추가", "feat: expand the catalog to eight products", "가방·주방·문구 상품 5개를 추가해 8개로 늘렸다.", "새 상품을 상세 화면에서 담고 주문서를 확인한다."],
  ["화면 전환", "feat: open shop pages as separate views", "상세·로그인·공지 화면이 메인 대신 단독으로 열리게 했다.", "상품을 눌러 상세만 보이는지 확인하고 홈으로 돌아온다."],
  ["상세 화면", "style: redesign product details", "상품 상세를 큰 이미지와 구매 정보의 두 단 구성으로 다듬었다.", "옵션과 수량을 골라 담는다."],
  ["장바구니", "style: redesign the cart", "장바구니를 구분선 목록과 합계 중심으로 정리했다.", "수량을 바꾸고 삭제를 취소한다."],
  ["주문과 계정", "style: polish account and checkout forms", "로그인·마이페이지·주문서의 입력 화면을 정돈했다.", "샘플 로그인 후 모의 주문을 완료한다."],
  ["고객센터와 푸터", "style: finish support pages and footer", "공지·문의·이벤트 화면과 여러 단의 하단 정보를 다듬었다.", "하단 링크로 공지와 문의를 연다."],
];

export const extraProducts = [
  { name: "캔버스 크로스백", price: 32000, category: "가방", description: "가볍게 걸치는 작은 캔버스 가방.", options: ["차콜", "카키"], alternate: "에크루", spec: ["면 캔버스", "24 × 18cm"] },
  { name: "코튼 파우치", price: 12000, category: "가방", description: "작은 소지품을 나눠 담는 지퍼 파우치.", options: ["에크루", "그레이"], alternate: "올리브", spec: ["면", "20 × 13cm"] },
  { name: "유리 텀블러", price: 15000, category: "주방", description: "음료의 색이 비치는 가벼운 유리컵.", options: ["클리어", "스모크"], alternate: "앰버", spec: ["내열 유리", "400mL"] },
  { name: "스톤 플레이트", price: 21000, category: "주방", description: "잔잔한 점 무늬가 있는 원형 접시.", options: ["샌드", "차콜"], alternate: "화이트", spec: ["세라믹", "지름 22cm"] },
  { name: "브라스 펜", price: 16000, category: "문구", description: "손에 묵직하게 잡히는 황동 볼펜.", options: ["브라스", "블랙"], alternate: "실버", spec: ["황동", "13cm"] },
];

const shadow = (cx, cy, rx) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="12" fill="#000" opacity=".07"/>`;
const artwork = [
  `${shadow(200, 404, 122)}<path d="M150 208c0-118 100-118 100 0" fill="none" stroke="#a98d68" stroke-width="13"/><path d="M98 196h204l-16 202H114z" fill="#cdb48f"/><path d="M98 196h204l-2 24H100z" fill="#b99d76"/><rect x="176" y="286" width="48" height="26" fill="#efe6d6"/>`,
  `${shadow(196, 390, 100)}<path d="M268 232c66-4 62 100-6 96" fill="none" stroke="#d9d3c8" stroke-width="22"/><path d="M118 196h156v150q0 40-40 40h-76q-40 0-40-40z" fill="#f4f1ea"/><ellipse cx="196" cy="196" rx="78" ry="16" fill="#d9d3c8"/><ellipse cx="196" cy="199" rx="66" ry="10" fill="#5b4231"/>`,
  `${shadow(206, 408, 100)}<g transform="rotate(6 200 260)"><rect x="128" y="124" width="150" height="272" rx="8" fill="#2f4438"/><rect x="128" y="124" width="18" height="272" fill="#24352c"/><rect x="250" y="124" width="8" height="272" fill="#1b2620"/><rect x="172" y="180" width="60" height="3" fill="#c9ad78"/></g>`,
  `${shadow(200, 398, 112)}<path d="M128 232C120 70 290 70 272 232" fill="none" stroke="#2c2c2a" stroke-width="9"/><rect x="98" y="224" width="204" height="166" rx="28" fill="#44443f"/><path d="M98 252q102 50 204 0v-2q0-26-28-26H126q-28 0-28 28z" fill="#383834"/><rect x="178" y="304" width="44" height="6" fill="#c9c4b8"/>`,
  `${shadow(200, 376, 120)}<path d="M92 236h216l-10 120q-2 18-20 18H122q-18 0-20-18z" fill="#e6ddcb"/><rect x="92" y="236" width="216" height="14" fill="#c8bda6"/><path d="M262 243l26 44" stroke="#8f8570" stroke-width="5"/><circle cx="290" cy="292" r="8" fill="#8f8570"/>`,
  `${shadow(200, 408, 70)}<path d="M138 140h124l-16 250q-2 14-16 14h-60q-14 0-16-14z" fill="#dbe4e4" opacity=".75"/><path d="M147 236h106l-9 150q-1 8-9 8h-70q-8 0-9-8z" fill="#c58b4e" opacity=".8"/><ellipse cx="200" cy="140" rx="62" ry="11" fill="none" stroke="#aebcbc" stroke-width="4"/><path d="M160 160l10 210" stroke="#fff" stroke-width="7" opacity=".7"/>`,
  `${shadow(204, 366, 140)}<ellipse cx="200" cy="276" rx="148" ry="90" fill="#b9ac97"/><ellipse cx="200" cy="268" rx="148" ry="88" fill="#d8ccb6"/><ellipse cx="200" cy="270" rx="106" ry="60" fill="#cdbfa7"/><g fill="#8d8170"><circle cx="150" cy="255" r="3"/><circle cx="232" cy="292" r="2"/><circle cx="256" cy="246" r="3"/><circle cx="188" cy="310" r="2"/><circle cx="110" cy="280" r="2"/></g>`,
  `${shadow(214, 402, 96)}<g transform="rotate(34 200 260)"><rect x="188" y="100" width="24" height="270" rx="5" fill="#b8975a"/><rect x="194" y="100" width="6" height="270" fill="#d9bd83"/><path d="M188 370h24l-12 38z" fill="#77705f"/><rect x="212" y="120" width="7" height="92" rx="3" fill="#8f7444"/></g>`,
];
const tones = ["#eee9e0", "#e7e5e1", "#e4e7e2", "#e9e7e3", "#efede8", "#e5e8e9", "#ebe7e0", "#e8e6e1"];

export function productArt(product, index) {
  return `<div class="product-art" style="background:${tones[index]}" role="img" aria-label="${product.name} 제품 일러스트"><svg viewBox="0 0 400 500" aria-hidden="true">${artwork[index]}</svg></div>`;
}

export function announcementBar(stage) {
  return stage >= 68 ? '<p class="announce">5만 원 이상 무료배송 · 결제와 배송이 없는 체험용 스토어</p>' : "";
}

export function editorialHero() {
  return `<section class="hero hero-editorial" data-banner><div class="hero-copy"><p class="eyebrow">WINTER SELECTION</p><h1>매일의 결을<br>고르다</h1><p>오래 곁에 두고 쓰는 가방과 주방, 문구.</p><a href="#catalog">컬렉션 보기</a></div><div class="hero-art" aria-hidden="true"><svg viewBox="0 0 400 500">${artwork[0]}</svg><svg viewBox="0 0 400 500">${artwork[1]}</svg></div></section>`;
}

export function richFooter() {
  return `<footer class="shop-footer footer-rich">
    <div><strong>일상의 물건</strong><p>매일 손이 가는 물건을 고르는 체험용 스토어입니다. 실제 결제와 배송은 없습니다.</p></div>
    <div><h3>SHOP</h3><a href="#catalog">전체 상품</a><a href="#cart-title">장바구니</a><a href="#account">마이페이지</a></div>
    <div><h3>HELP</h3><a href="#notices">공지</a><a href="#inquiries">문의</a><a href="#events">이벤트</a></div>
  </footer>`;
}

const rules = [
  [67, `
    body { background: #fff; color: #161616; font-family: "Pretendard", "Apple SD Gothic Neo", "Malgun Gothic", system-ui, sans-serif; font-size: .9375rem; letter-spacing: -.01em; }
    main { max-width: 80rem; }
    a { color: #161616; text-decoration: none; }
    a:hover { text-decoration: underline; }
    :focus-visible { outline-color: #161616; }
    button { background: #161616; border: 1px solid #161616; border-radius: 0; padding: .6rem 1.1rem; font-size: .85rem; }
    button:hover { opacity: .8; }
    button:disabled { opacity: .35; cursor: default; }
    input, select, textarea { font: inherit; border: 1px solid #d6d6d6; border-radius: 0; padding: .55rem .7rem; background: #fff; }
    h2 { letter-spacing: -.02em; }
    small { background: none; padding: 0; color: #8a8a8a; }
  `],
  [68, `
    body { padding-top: 0; }
    .announce { margin: 0 -1.25rem; padding: .5rem; background: #161616; color: #fff; text-align: center; font-size: .75rem; }
    .store-header { position: sticky; top: 0; z-index: 5; max-width: none; margin: 0 -1.25rem 1.5rem; padding: 1rem max(1.25rem, calc((100% - 80rem) / 2)); background: #fff; border-bottom: 1px solid #ececec; }
    .wordmark { font-family: inherit; font-size: 1.35rem; font-weight: 800; letter-spacing: -.04em; }
    .shop-panel, #cart-title, #catalog, #products li { scroll-margin-top: 7rem; }
    .store-header nav { gap: 1.5rem; font-size: .85rem; font-weight: 500; }
  `],
  [69, `
    .hero-editorial { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 22rem), 1fr)); align-items: center; padding: 0; overflow: hidden; }
    .hero { border-radius: 0; background: #efebe4; color: #161616; margin-bottom: 0; min-height: 26rem; }
    .hero h1, .hero h2 { font-family: inherit; font-size: clamp(2.2rem, 5vw, 3.75rem); line-height: 1.15; font-weight: 700; letter-spacing: -.045em; }
    .hero-copy { padding: clamp(2rem, 6vw, 5rem); }
    .eyebrow { font-size: .72rem; letter-spacing: .2em; margin-bottom: 1rem; }
    .hero a { border-radius: 0; background: #161616; color: #fff; padding: .85rem 1.8rem; font-size: .85rem; }
    .hero-art { display: flex; align-self: stretch; align-items: center; background: #e3ddd2; }
    .hero-art svg { width: 50%; }
    [data-banner-turn] { background: #fff; color: #161616; border-color: #d6d6d6; margin-top: .75rem; padding: .35rem .8rem; font-size: .75rem; }
    .featured { display: flex; flex-wrap: wrap; align-items: baseline; gap: .5rem 1.5rem; margin: 2.5rem 0; padding: 1rem 0; background: none; border: 0; border-block: 1px solid #ececec; }
    .featured h2 { margin: 0; font-size: .85rem; }
    .featured a { margin: 0; font-size: .85rem; }
  `],
  [70, `
    .product-art { overflow: hidden; aspect-ratio: 4 / 5; }
    .product-art svg { display: block; width: 100%; height: 100%; }
  `],
  [71, `
    #products { grid-template-columns: repeat(auto-fill, minmax(min(46%, 15rem), 1fr)); gap: 2.5rem 1rem; }
    #products li { display: flex; flex-direction: column; align-items: flex-start; padding: 0; border: 0; border-radius: 0; background: none; }
    #products li > :first-child { width: 100%; border-radius: 0; }
    #products h2 { margin: .8rem 0 .15rem; font-size: .9rem; font-weight: 500; }
    #products small { order: -1; position: absolute; margin: .6rem; font-size: .7rem; }
    #products li { position: relative; }
    #products li p { font-weight: 700; }
    #products button { width: 100%; margin: .6rem 0 0; background: #fff; color: #161616; border-color: #d6d6d6; }
    #products button:hover { background: #161616; color: #fff; opacity: 1; }
  `],
  [72, `
    label[for="search"] { font-size: .8rem; margin-right: .5rem; }
    #search { min-width: min(100%, 18rem); border: 0; border-bottom: 1px solid #161616; }
    .catalog-controls { justify-content: flex-end; margin: .5rem 0 1.5rem; padding-block: .75rem; border-block: 1px solid #ececec; font-size: .8rem; }
    .catalog-controls label { margin-left: .75rem; }
    .catalog-controls select { border: 0; font-weight: 600; }
    #filter-reset { margin: 0; background: none; color: #777; border: 0; text-decoration: underline; }
  `],
  [74, `
    main:has(> .shop-panel:target) > :not(.shop-panel:target):not(dialog):not(footer) { display: none !important; }
    .shop-panel { margin-block: 0; border: 0; border-radius: 0; padding: 1rem 0 3rem; }
  `],
  [75, `
    .shop-panel > a:first-child { font-size: .8rem; color: #777; }
    .detail-grid { grid-template-columns: repeat(auto-fit, minmax(min(100%, 24rem), 1fr)); gap: clamp(1.5rem, 5vw, 4rem); align-items: start; margin-top: 1rem; }
    .detail-image { border-radius: 0; }
    .detail-grid h2 { margin: 0 0 .75rem; font-size: 1.6rem; }
    .detail-grid h2 ~ p { margin-bottom: .5rem; }
    .detail-grid h2 + p + p { font-size: 1.35rem; font-weight: 800; margin-block: 1rem; }
    .detail-grid label, .detail-grid form { max-width: 30rem; }
    .detail-grid form { padding-block: 1.25rem; border-block: 1px solid #ececec; margin-block: 1.25rem; }
    [data-add-detail] button { padding: .95rem; margin: 0; }
    [data-zoom-image], [data-view-image], [data-wish], [data-share] { background: #fff; color: #161616; border-color: #d6d6d6; }
    .shop-extra ul { display: flex; flex-wrap: wrap; gap: 1rem; }
    .shop-extra li { padding: 0; border: 0; }
  `],
  [76, `
    section[aria-labelledby="cart-title"], section[aria-labelledby="recent-title"] { margin-top: 4rem; }
    #cart-title, #recent-title { padding-bottom: .75rem; border-bottom: 2px solid #161616; }
    #cart-items { grid-template-columns: 1fr; gap: 0; }
    #cart-items li { display: flex; flex-wrap: wrap; align-items: center; gap: .25rem; border: 0; border-bottom: 1px solid #ececec; border-radius: 0; padding: .9rem 0; }
    #cart-items button { margin: 0; padding: .3rem .7rem; background: #fff; color: #161616; border-color: #d6d6d6; }
    #cart-items button:first-of-type { margin-left: auto; }
    #cart-total { margin-block: 1rem; text-align: right; font-size: 1.15rem; font-weight: 800; }
    #checkout-link { display: block; background: #161616; color: #fff; text-align: center; padding: .95rem; }
    #recent-list { display: flex; flex-wrap: wrap; gap: 1rem; }
    #recent-list li { border-radius: 0; }
    #recent-clear { background: none; color: #777; border: 0; padding-left: 0; text-decoration: underline; }
  `],
  [77, `
    #login, #account, #checkout { max-width: 34rem; margin-inline: auto; }
    #login h2, #account h2, #checkout h2 { text-align: center; margin-bottom: 1.5rem; }
    #login form, #checkout form { max-width: none; }
    .shop-panel label { display: grid; gap: .35rem; font-size: .8rem; font-weight: 600; }
    #checkout-items, #order-history, #wish-list { grid-template-columns: 1fr; gap: .5rem; }
    #checkout-items li, #order-history li, #wish-list li { border-radius: 0; border-width: 0 0 1px; padding: .8rem 0; }
    #checkout-total { padding-block: .9rem; border-block: 2px solid #161616; margin-block: .75rem; font-size: 1.1rem; font-weight: 800; }
    #checkout form button { padding: .95rem; margin: 0; }
  `],
  [78, `
    #notices, #inquiries, #events, [id^="notice-"].shop-panel { max-width: 52rem; margin-inline: auto; }
    #notice-list, #inquiry-list { grid-template-columns: 1fr; gap: 0; border-top: 2px solid #161616; }
    #notice-list li, #inquiry-list li { display: flex; flex-wrap: wrap; justify-content: space-between; gap: .5rem; border-radius: 0; border-width: 0 0 1px; padding: 1.1rem .25rem; }
    .shop-panel details { border-bottom: 1px solid #ececec; padding-block: .9rem; }
    .shop-panel nav { display: flex; align-items: center; justify-content: center; gap: 1rem; }
    .shop-panel nav button { margin: 0; background: #fff; color: #161616; border-color: #d6d6d6; }
    dialog { border: 0; padding: 2rem; box-shadow: 0 1rem 3rem #0003; }
    .footer-rich { max-width: none; margin-top: 5rem; padding-block: 3rem; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 11rem), 1fr)); gap: 2rem; border-top: 1px solid #161616; font-size: .8rem; }
    .footer-rich h3 { margin: 0 0 .5rem; font-size: .72rem; letter-spacing: .15em; }
    .footer-rich a { display: block; padding-block: .2rem; }
    .footer-rich p { color: #777; max-width: 20rem; }
  `],
];

export function renewalStyles(stage) {
  return rules.filter(([from]) => stage >= from).map(([, css]) => css).join("");
}
