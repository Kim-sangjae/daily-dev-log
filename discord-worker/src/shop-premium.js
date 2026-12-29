// 79~100단계. 기존 화면 위에 stage 조건으로 기능과 스타일을 더한다.
export const premiumStages = [
  ["글꼴", "style: adopt Pretendard typography", "한글 글꼴을 Pretendard로 바꾸고 줄 간격을 다듬었다.", "제목과 본문의 글꼴이 바뀌었는지 확인한다."],
  ["색상 정리", "style: unify colors with readable contrast", "색상을 한곳에서 관리하고 흐린 글씨의 대비를 높였다.", "회색 안내 글씨가 잘 읽히는지 확인한다."],
  ["배치 정돈", "style: align layout and spacing", "모든 화면의 좌우 폭과 여백, 제목 크기를 같은 기준으로 맞췄다.", "PC와 휴대폰에서 좌우 선이 맞는지 확인한다."],
  ["메인 슬라이드", "feat: refine the hero carousel", "배너에 화살표와 위치 표시 점을 넣고 두 번째 배너를 새로 꾸몄다.", "점과 화살표로 배너를 넘긴다."],
  ["분류 버튼", "feat: add category chips and item count", "분류 선택을 버튼으로 바꾸고 보이는 상품 수를 표시했다.", "가방 버튼을 눌러 상품 수가 바뀌는지 확인한다."],
  ["카드 찜하기", "feat: toggle wishlist from product cards", "상품 목록에서 바로 찜할 수 있는 하트 버튼을 추가했다.", "하트를 누른 뒤 마이페이지의 찜 목록을 확인한다."],
  ["색상 미리보기", "feat: show color options on product cards", "상품 카드에 고를 수 있는 색상을 점으로 표시했다.", "카드마다 색상 점이 보이는지 확인한다."],
  ["검색 결과", "feat: improve the empty search state", "검색 결과가 없을 때 전체 상품으로 돌아가는 버튼을 추가했다.", "없는 상품을 검색한 뒤 버튼을 누른다."],
  ["색상 선택", "feat: choose options with color swatches", "상세 화면에 위치 경로와 색상 선택 버튼을 넣고 확대 버튼을 하나로 합쳤다.", "품절 색상을 눌러 담기 버튼이 막히는지 확인한다."],
  ["색상별 이미지", "feat: update artwork by selected color", "선택한 색상에 맞춰 상품 그림이 바뀌게 했다.", "색상을 바꾸며 그림을 확인한다."],
  ["수량 조절", "feat: add a quantity stepper with subtotal", "수량을 버튼으로 조절하고 선택 금액을 바로 보여준다.", "수량을 3개로 늘려 금액을 확인한다."],
  ["바로 구매", "feat: add buy now to product details", "상세 화면에서 담고 곧바로 주문서로 가는 버튼을 추가했다.", "바로 구매를 눌러 주문서를 확인한다."],
  ["체험 후기", "feat: write demo product reviews", "이 브라우저에만 저장되는 별점 후기를 작성하고 지울 수 있게 했다.", "후기를 남긴 뒤 새로고침해 확인한다."],
  ["장바구니 상품 정보", "feat: show thumbnails and unit prices in cart", "장바구니에 상품 그림과 개당 가격을 표시했다.", "색상이 다른 상품을 담아 그림을 비교한다."],
  ["무료배송 안내", "feat: show free shipping progress and empty cart", "무료배송까지 남은 금액과 빈 장바구니 안내를 추가했다.", "5만 원 전후로 담아 안내 문구를 확인한다."],
  ["주문서 배치", "style: arrange checkout in two columns", "주문서를 입력 영역과 결제 요약의 두 단으로 배치했다.", "PC에서 두 단, 휴대폰에서 한 단인지 확인한다."],
  ["주문 완료 화면", "feat: add an order confirmation page", "모의 주문 후 주문 번호를 보여주는 완료 화면으로 이동한다.", "주문을 완료하고 주문 번호를 확인한다."],
  ["마이페이지 요약", "feat: summarize the demo account", "주문·찜·최근 본 상품 수와 주문 날짜를 표시했다.", "주문 후 마이페이지의 숫자와 날짜를 확인한다."],
  ["공지 정리", "fix: list five notices per page", "한 건씩 넘기던 공지를 다섯 건씩 보여주고 안내 글을 보강했다.", "공지 두 번째 페이지를 연다."],
  ["자주 묻는 질문", "feat: expand frequently asked questions", "주문·교환·적립 관련 자주 묻는 질문을 추가했다.", "문의 화면에서 질문을 펼친다."],
  ["이용 안내", "feat: add brand story and shopping guide", "브랜드 소개와 이용 안내, 저장 정보 안내 화면을 추가했다.", "하단 링크로 두 화면을 연다."],
  ["마무리", "feat: finish accessibility and navigation details", "본문 바로가기, 맨 위로 버튼, 움직임 줄이기 설정과 팝업 디자인을 적용했다.", "Tab 키로 본문 바로가기를 확인한다."],
];

export const moreNotices = [
  { title: "무료배송 기준 안내", date: "2026-11-28", text: "상품 금액 5만 원 이상이면 배송비가 0원으로 계산됩니다. 체험 주문에는 실제 배송이 없습니다.", pinned: false },
  { title: "체험 쿠폰 DEMO5 사용 방법", date: "2026-11-24", text: "주문서의 체험 쿠폰 칸에 DEMO5를 입력하면 5,000원이 할인됩니다.", pinned: false },
  { title: "새 상품 입고 소식", date: "2026-11-20", text: "가방, 주방, 문구 분류에 새 상품 다섯 가지를 들였습니다.", pinned: false },
  { title: "저장 정보 안내", date: "2026-11-15", text: "장바구니와 주문 내역은 사용 중인 브라우저에만 저장됩니다.", pinned: false },
  { title: "상품 색상 표현 안내", date: "2026-11-10", text: "상품 이미지는 일러스트이며 실제 색상을 나타내지 않습니다.", pinned: false },
];

export function fontLink(stage) {
  return stage >= 79 ? '\n  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/pretendard@1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.css">' : "";
}

export function moreQuestions(stage) {
  if (stage < 98) return "";
  return [
    ["주문을 취소할 수 있나요?", "마이페이지의 주문 상세에서 모의 취소를 요청할 수 있습니다."],
    ["교환이나 환불은 어떻게 하나요?", "체험 주문은 상품이 발송되지 않아 교환과 환불이 없습니다."],
    ["쿠폰은 어디에 입력하나요?", "주문서의 체험 쿠폰 칸에 입력한 뒤 적용을 누릅니다."],
    ["로그인 코드는 무엇인가요?", "체험 코드는 demo입니다. 개인정보를 입력하지 않습니다."],
  ].map(([question, answer]) => `<details><summary>${question}</summary><p>${answer}</p></details>`).join("");
}

export function premiumMarkup(stage) {
  return `${stage >= 95 ? '<section class="shop-panel" id="order-complete" aria-labelledby="complete-title"><h2 id="complete-title">주문이 완료되었습니다</h2><p id="complete-number"></p><p>체험 주문이라 결제와 배송은 진행되지 않습니다.</p><div class="complete-actions"><a href="#account">주문 내역 보기</a><a href="#catalog">계속 둘러보기</a></div></section>' : ""}${stage >= 99 ? '<section class="shop-panel info-page" id="about" aria-labelledby="about-title"><h2 id="about-title">브랜드 소개</h2><p>일상의 물건은 매일 손이 가는 가방, 주방용품, 문구를 고르는 가상의 편집숍입니다.</p><h3>고르는 기준</h3><p>오래 써도 질리지 않는 형태, 손질하기 쉬운 소재, 과하지 않은 색을 우선합니다.</p></section><section class="shop-panel info-page" id="guide" aria-labelledby="guide-title"><h2 id="guide-title">이용 안내</h2><h3>주문과 배송</h3><p>모든 주문은 모의 주문입니다. 5만 원 미만은 배송비 3,000원이 계산됩니다.</p><h3>저장되는 정보</h3><p>장바구니, 찜, 주문, 문의, 후기는 이 브라우저의 저장소에만 남고 서버로 보내지 않습니다. 브라우저 데이터를 지우면 함께 사라집니다.</p></section>' : ""}${stage >= 100 ? '<button type="button" id="to-top" aria-label="맨 위로" hidden>↑</button>' : ""}`;
}

export function skipLink(stage) {
  return stage >= 100 ? '<a class="skip-link" href="#catalog">본문 바로가기</a>' : "";
}

const styles = [
  [79, `
    body { font-family: "Pretendard Variable", Pretendard, "Apple SD Gothic Neo", "Malgun Gothic", system-ui, sans-serif; line-height: 1.65; word-break: keep-all; -webkit-font-smoothing: antialiased; }
  `],
  [80, `
    :root { --ink: #171717; --sub: #6b6b6b; --line: #e8e8e8; --tile: #f4f4f2; --accent: #a5442a; }
    body, a { color: var(--ink); }
    .section-title p, .catalog-controls label, label[for="search"], #filter-reset, #cart-count, .footer-rich p, [data-banner-turn], #recent-clear, small { color: var(--sub); }
    .product-art, .hero { background: var(--tile); }
    .hero-art { background: #ecebe7; }
    #nav-cart-count { background: var(--accent); }
    #checkout-total { background: var(--tile); border-radius: 0; padding: .7rem; }
    .shop-panel [role="alert"] { color: var(--accent); }
  `],
  [81, `
    html { scroll-padding-top: 8.5rem; }
    main { max-width: 76rem; }
    h2 { line-height: 1.35; }
    .store-header { padding-inline: max(1.25rem, calc((100% - 76rem) / 2)); }
    .shop-panel h2 { font-size: 1.5rem; font-weight: 600; }
    .shop-panel h3 { font-size: 1rem; margin: 2rem 0 .6rem; }
    .shop-panel h2:focus { outline: none; }
    .shop-panel h2 { margin-bottom: 1.25rem; }
    #inquiries form { max-width: none; }
    .section-title { margin: 4.5rem 0 2rem; }
    .section-title h2 { font-size: 1.5rem; font-weight: 500; letter-spacing: .06em; }
    .footer-rich { margin-top: 6rem; }
  `],
  [82, `
    div[aria-label="배너 전환"] { align-items: center; gap: .75rem; margin-top: .9rem; }
    [data-banner-turn] { width: 2rem; height: 2rem; margin: 0; padding: 0; font-size: 1.1rem; }
    .banner-dot { width: .5rem; height: .5rem; margin: 0; padding: 0; border: 0; border-radius: 1rem; background: #d0d0d0; }
    .banner-dot[aria-current="true"] { width: 1.4rem; background: var(--ink); }
    section.hero:not(.hero-editorial) { display: flex; flex-direction: column; justify-content: center; align-items: flex-start; padding: clamp(2rem, 8vw, 6rem); background: #262b28; color: #fff; min-height: 26rem; }
    section.hero:not(.hero-editorial) a { background: #fff; color: #171717; }
    .hero-editorial { min-height: 26rem; }
  `],
  [83, `
    .catalog-controls label[for="category"], .catalog-controls #category { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
    .category-chips { display: flex; flex-wrap: wrap; justify-content: center; gap: .4rem; width: 100%; margin-bottom: 1.5rem; }
    .category-chips button { margin: 0; padding: .45rem 1.1rem; border-radius: 2rem; background: #fff; color: var(--ink); border-color: var(--line); }
    #filter-reset { min-height: 2.2rem; }
    .category-chips button[aria-pressed="true"] { background: var(--ink); color: #fff; border-color: var(--ink); }
    #result-count { width: 100%; font-size: .75rem; color: var(--sub); border-bottom: 1px solid var(--line); padding-bottom: .5rem; }
  `],
  [84, `
    #products li { position: relative; }
    #wish-list li { display: flex; justify-content: space-between; align-items: center; gap: 1rem; }
    #products button.heart { position: absolute; top: .6rem; right: .6rem; width: 2.3rem; height: 2.3rem; margin: 0; padding: 0; border: 0; border-radius: 50%; background: #ffffffd9; color: var(--ink); font-size: 1.15rem; line-height: 1; opacity: 1; }
    #products button.heart[aria-pressed="true"] { color: var(--accent); }
    #products li > :first-child { transition: filter .25s; }
    #products li:hover > :first-child { filter: brightness(.96); }
  `],
  [85, `
    .color-dots { display: flex; gap: .3rem; margin-top: .45rem; }
    .color-dots span { width: .7rem; height: .7rem; border-radius: 50%; border: 1px solid #0002; }
  `],
  [86, `
    #no-results { text-align: center; padding: 4rem 0; color: var(--sub); }
    #no-results button { display: block; margin: 1rem auto 0; }
  `],
  [87, `
    .breadcrumbs { display: flex; gap: .5rem; font-size: .75rem; color: var(--sub); margin-bottom: .5rem; }
    .breadcrumbs a { color: var(--sub); }
    .breadcrumbs + a { display: none; }
    .detail-grid select[data-option] { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
    #product-viewer { width: min(92vw, 36rem); border: 0; padding: 1rem; text-align: center; }
    #product-viewer::backdrop { background: #000a; }
    #viewer-image > * { width: 100%; }
    #product-viewer button { margin-top: 1rem; }
    .swatches { display: flex; flex-wrap: wrap; gap: .5rem; margin: .25rem 0 .5rem; }
    .swatches button { display: flex; align-items: center; gap: .45rem; margin: 0; padding: .5rem .85rem; background: #fff; color: var(--ink); border-color: var(--line); }
    .swatches button::before { content: ""; width: .9rem; height: .9rem; border-radius: 50%; border: 1px solid #0002; background: var(--swatch); }
    .swatches button[aria-pressed="true"] { border-color: var(--ink); }
    .swatches button[data-value="sold-out"] { color: var(--sub); text-decoration: line-through; }
  `],
  [89, `
    .detail-grid form label { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
    .stepper { display: flex; align-items: center; justify-content: space-between; max-width: 30rem; margin-top: 1rem; }
    .stepper div { display: flex; align-items: center; border: 1px solid var(--line); }
    .stepper button { width: 2.5rem; height: 2.5rem; margin: 0; padding: 0; background: #fff; color: var(--ink); border: 0; font-size: 1.1rem; }
    .stepper output { min-width: 2.5rem; text-align: center; }
    .stepper strong { font-size: 1.15rem; }
    .stepper button:disabled { opacity: .3; cursor: default; }
  `],
  [90, `
    .buy-now { background: #fff; color: var(--ink); border-color: var(--ink); padding: .95rem; margin: 0; }
  `],
  [91, `
    .reviews { max-width: 44rem; margin: 4rem auto 0; border-top: 1px solid var(--ink); padding-top: 1.5rem; }
    .reviews form { max-width: none; }
    .reviews ul { grid-template-columns: 1fr; gap: 0; }
    .reviews li { display: flex; justify-content: space-between; gap: 1rem; border: 0; border-bottom: 1px solid var(--line); border-radius: 0; padding: .9rem 0; }
    .reviews li button { margin: 0; padding: .2rem .6rem; background: #fff; color: var(--sub); border-color: var(--line); white-space: nowrap; }
  `],
  [92, `
    #cart-items li { gap: .5rem 1rem; }
    .thumb { width: 4.5rem; flex: none; }
    @media (max-width: 600px) { #cart-items li .line-name { flex-basis: calc(100% - 6rem); } #cart-items li button:first-of-type { margin-left: auto; } }
    .line-name { display: grid; margin-right: auto; }
    .line-name small { font-size: .8rem; }
    #cart-items button:first-of-type { margin-left: 0; }
    .shop-panel a[href="#checkout"] { text-decoration: none; }
  `],
  [93, `
    .shipping-meter { margin: 1.5rem 0; font-size: .85rem; }
    .shipping-meter progress { display: block; width: 100%; height: .3rem; margin-top: .5rem; accent-color: var(--ink); }
    .cart-empty { text-align: center; padding: 4rem 0; }
    .cart-empty a { display: inline-block; margin-top: 1rem; padding: .8rem 2rem; border: 1px solid var(--ink); }
    main:has(#cart-items:empty) #cart-total, main:has(#cart-items:empty) .shipping-meter, main:has(#cart-items:empty) #cart-count, main:has(#cart-items:not(:empty)) .cart-empty { display: none; }
  `],
  [94, `
    .checkout-empty { text-align: center; padding: 3rem 0; }
    #checkout:has(#checkout-items:not(:empty)) .checkout-empty, #checkout:has(#checkout-items:empty) > :not(h2):not(.checkout-empty) { display: none !important; }
    #checkout:has(#checkout-items:empty) { display: block; }
    @media (min-width: 860px) {
      #checkout:target { display: grid; grid-template-columns: 1.3fr 1fr; align-items: start; column-gap: 4rem; max-width: 60rem; }
      #checkout > h2, #checkout > a { grid-column: 1 / -1; }
      #checkout > #checkout-form { grid-column: 1; grid-row: 3; }
      #checkout > .order-summary { grid-column: 2; grid-row: 3; }
    }
  `],
  [95, `
    #order-complete { text-align: center; padding: 5rem 1rem; }
    #complete-number { font-size: 1.3rem; font-weight: 700; margin-block: 1rem; }
    .complete-actions { display: flex; flex-wrap: wrap; justify-content: center; gap: .75rem; margin-top: 2rem; }
    .complete-actions a { padding: .85rem 1.6rem; border: 1px solid var(--ink); }
  `],
  [96, `
    .account-summary { display: grid; grid-template-columns: repeat(3, 1fr); margin-block: 1.5rem; border: 1px solid var(--line); text-align: center; }
    .account-summary p { padding: 1rem .5rem; font-size: .8rem; color: var(--sub); }
    #login:has(#logout[hidden]) .login-next { display: none; }
    #login:has(#logout:not([hidden])) > p:not(.login-next) { display: none; }
    .login-next { margin-block: 1rem; }
    .account-summary strong { display: block; font-size: 1.4rem; color: var(--ink); }
  `],
  [97, `
    #notice-list li { display: flex; align-items: center; gap: .75rem; }
    #notice-list li > p { margin-left: auto; }
  `],
  [99, `
    .info-page { max-width: 40rem; margin-inline: auto; }
  `],
  [100, `
    .skip-link { position: absolute; left: -999rem; }
    .skip-link:focus { left: 1rem; top: 1rem; z-index: 20; background: #fff; padding: .6rem 1rem; }
    #to-top { position: fixed; z-index: 8; right: 1.25rem; bottom: 1.25rem; width: 2.8rem; height: 2.8rem; margin: 0; padding: 0; border-radius: 50%; }
    #event-dialog { width: min(90vw, 24rem); text-align: center; padding: 2.5rem 1.5rem; }
    #event-dialog::backdrop { background: #0007; }
    #event-dialog form { display: flex; justify-content: center; gap: .5rem; margin-top: 1.5rem; }
    #event-dialog a { display: inline-block; margin-top: .75rem; padding: .2rem .4rem; text-underline-offset: .25em; }
    #event-dialog button { background: #fff; color: var(--ink); border-color: var(--line); }
    @media (prefers-reduced-motion: reduce) { * { transition: none !important; } }
  `],
];

export function premiumStyles(stage) {
  return styles.filter(([from]) => stage >= from).map(([, css]) => css).join("");
}

// 브라우저에서 실행되는 코드. 각 조각은 자기 블록 안에서만 변수를 만든다.
const helpers = String.raw`
    const make = (tag, props = {}, ...children) => {
      const node = Object.assign(document.createElement(tag), props);
      node.append(...children);
      return node;
    };
    const krw = value => won.format(value) + "원";
    const swatchColors = [["#cdb48f", "#e6dcc6"], ["#f4f1ea", "#e9dfc4"], ["#2f4438", "#e4e0d6"], ["#44443f", "#d9d0bb"], ["#e6ddcb", "#7b7d55"], ["#dbe4e4", "#c9872f"], ["#d8ccb6", "#eceae4"], ["#b8975a", "#b9bdc0"]];
    const soldColors = ["#3f3f3c", "#a9b8a0", "#cdb48f", "#6d6f4c", "#a3a3a0", "#77777a", "#4a4a47", "#242424"];
    const repaint = [
      [["#cdb48f", "#e6dcc6"], ["#b99d76", "#d3c7ab"], ["#a98d68", "#bfae8e"]],
      [["#f4f1ea", "#eadfc4"], ["#d9d3c8", "#d0c3a2"]],
      [["#2f4438", "#e4e0d6"], ["#24352c", "#cdc8bb"], ["#1b2620", "#b7b1a2"]],
      [["#44443f", "#d9d0bb"], ["#383834", "#c6bca4"]],
      [["#e6ddcb", "#7b7d55"], ["#c8bda6", "#66683f"]],
      [["#c58b4e", "#a9622a"], ["#dbe4e4", "#ecdcc2"]],
      [["#d8ccb6", "#eceae4"], ["#cdbfa7", "#e0ddd5"], ["#b9ac97", "#cbc7bd"]],
      [["#b8975a", "#b9bdc0"], ["#d9bd83", "#dde0e2"], ["#8f7444", "#8b9094"]],
    ];
    const paint = (art, index, value) => {
      const svg = art.querySelector("svg");
      if (!svg) return;
      svg.dataset.original = svg.dataset.original || svg.innerHTML;
      let html = svg.dataset.original;
      if (value === "alternate") for (const [from, to] of repaint[index]) html = html.split(from).join(to);
      svg.innerHTML = html;
    };
    const artOf = index => document.querySelector("#detail-" + index + " .detail-image > *");
    const panels = () => products.map((product, index) => ({ product, index, panel: document.querySelector("#detail-" + index) })).filter(item => item.panel);`;

const chunks = [
  [82, String.raw`
    const nav = document.querySelector('[aria-label="배너 전환"]');
    const [previous, next] = nav.querySelectorAll("[data-banner-turn]");
    const slides = [...document.querySelectorAll("[data-banner]")];
    previous.textContent = "‹"; previous.setAttribute("aria-label", "이전 배너");
    next.textContent = "›"; next.setAttribute("aria-label", "다음 배너");
    const dots = slides.map((slide, index) => make("button", { type: "button", className: "banner-dot", ariaLabel: (index + 1) + "번째 배너" }));
    next.before(...dots);
    const mark = () => dots.forEach((dot, index) => dot.setAttribute("aria-current", String(!slides[index].hidden)));
    dots.forEach((dot, index) => dot.addEventListener("click", () => { if (slides[index].hidden) next.click(); }));
    nav.addEventListener("click", mark);
    mark();`],
  [83, String.raw`
    const chips = make("div", { className: "category-chips" });
    const count = make("p", { id: "result-count" });
    count.setAttribute("role", "status");
    for (const [value, label] of [["", "전체"], ["가방", "가방"], ["주방", "주방"], ["문구", "문구"]]) {
      const chip = make("button", { type: "button", textContent: label });
      chip.dataset.value = value;
      chip.addEventListener("click", () => { category.value = value; filterCatalog(); });
      chips.append(chip);
    }
    document.querySelector('label[for="search"]').before(chips, count);
    const update = () => {
      count.textContent = "상품 " + cards.filter(card => !card.hidden).length + "개";
      for (const chip of chips.children) chip.setAttribute("aria-pressed", String(chip.dataset.value === category.value));
    };
    new MutationObserver(update).observe(document.querySelector("#products"), { subtree: true, attributes: true, attributeFilter: ["hidden"] });
    document.addEventListener("click", () => setTimeout(update));
    category.addEventListener("change", update);
    update();`],
  [84, String.raw`
    const hearts = cards.map(card => {
      const index = Number(card.id.split("-")[1]);
      const heart = make("button", { type: "button", className: "heart", ariaLabel: products[index].name + " 찜하기" });
      heart.addEventListener("click", () => toggleWishlist(index));
      card.append(heart);
      return { heart, index };
    });
    const sync = () => {
      for (const { heart, index } of hearts) {
        const active = wished.includes(index);
        heart.textContent = active ? "♥" : "♡";
        heart.setAttribute("aria-pressed", String(active));
      }
    };
    document.addEventListener("click", sync);
    sync();`],
  [85, String.raw`
    for (const card of cards) {
      const index = Number(card.id.split("-")[1]);
      const dots = make("div", { className: "color-dots", ariaLabel: "색상 2가지" });
      for (const color of swatchColors[index]) {
        const dot = make("span");
        dot.style.background = color;
        dots.append(dot);
      }
      card.querySelector("p").after(dots);
    }`],
  [86, String.raw`
    const reset = make("button", { type: "button", textContent: "전체 상품 보기" });
    reset.addEventListener("click", () => document.querySelector("#filter-reset").click());
    document.querySelector("#no-results").append(reset);`],
  [87, String.raw`
    for (const { product, index, panel } of panels()) {
      panel.prepend(make("nav", { className: "breadcrumbs", ariaLabel: "현재 위치" }, make("a", { href: "#home", textContent: "홈" }), "/", make("a", { href: "#catalog", textContent: product.category }), "/", make("span", { textContent: product.name })));
      const select = panel.querySelector("[data-option]");
      const swatches = make("div", { className: "swatches", role: "group", ariaLabel: "색상" });
      const colors = { available: swatchColors[index][0], "sold-out": soldColors[index], alternate: swatchColors[index][1] };
      const mark = () => { for (const button of swatches.children) button.setAttribute("aria-pressed", String(button.dataset.value === select.value)); };
      for (const option of select.options) {
        const button = make("button", { type: "button", textContent: option.textContent });
        button.dataset.value = option.value;
        button.style.setProperty("--swatch", colors[option.value]);
        button.addEventListener("click", () => { select.value = option.value; select.dispatchEvent(new Event("change", { bubbles: true })); });
        swatches.append(button);
      }
      select.addEventListener("change", mark);
      select.parentElement.after(swatches);
      mark();
      const view = panel.querySelector("[data-view-image]");
      view.textContent = "이미지 크게 보기";
      panel.querySelector("[data-zoom-image]").replaceWith(view);
    }`],
  [88, String.raw`
    for (const { index, panel } of panels()) {
      const select = panel.querySelector("[data-option]");
      select.addEventListener("change", () => paint(artOf(index), index, select.value));
    }`],
  [89, String.raw`
    for (const { product, panel } of panels()) {
      const form = panel.querySelector("[data-add-detail]");
      const input = form.elements.quantity;
      const value = make("output", { textContent: "1" });
      const total = make("strong");
      let minus, plus;
      const render = () => { value.textContent = input.value; total.textContent = krw(product.price * Number(input.value)); minus.disabled = Number(input.value) <= 1; plus.disabled = Number(input.value) >= 99; };
      const step = (label, text, change) => {
        const button = make("button", { type: "button", textContent: text, ariaLabel: label });
        button.addEventListener("click", () => { input.value = Math.min(99, Math.max(1, Number(input.value) + change)); render(); });
        return button;
      };
      minus = step("수량 줄이기", "−", -1);
      plus = step("수량 늘리기", "+", 1);
      form.before(make("div", { className: "stepper" }, make("div", {}, minus, value, plus), total));
      form.noValidate = true;
      render();
    }`],
  [90, String.raw`
    for (const { panel } of panels()) {
      const form = panel.querySelector("[data-add-detail]");
      const select = panel.querySelector("[data-option]");
      const buy = make("button", { type: "button", className: "buy-now", textContent: "바로 구매" });
      buy.addEventListener("click", () => { form.requestSubmit(); location.hash = "checkout"; });
      select.addEventListener("change", () => { buy.disabled = select.value === "sold-out"; });
      form.querySelector("button").after(buy);
    }`],
  [91, String.raw`
    const reviewKey = "daily-dev-log:shop-demo-reviews";
    const stored = loadDemo(reviewKey, []);
    let reviews = Array.isArray(stored) ? stored : [];
    for (const { index, panel } of panels()) {
      const list = make("ul");
      const heading = make("h3");
      const rating = make("select", { name: "rating", ariaLabel: "별점" });
      for (let star = 5; star >= 1; star--) rating.append(make("option", { value: String(star), textContent: "★".repeat(star) }));
      const text = make("input", { name: "text", required: true, maxLength: 100, placeholder: "사용해 본 느낌을 남겨 주세요", ariaLabel: "후기 내용" });
      const form = make("form", {}, rating, text, make("button", { textContent: "후기 등록" }));
      const render = () => {
        const mine = reviews.filter(review => review.product === index);
        heading.textContent = "체험 후기 " + mine.length;
        list.replaceChildren(...mine.map(review => {
          const remove = make("button", { type: "button", textContent: "삭제" });
          remove.addEventListener("click", () => { reviews = reviews.filter(other => other !== review); saveDemo(reviewKey, reviews); render(); });
          return make("li", {}, make("span", { textContent: "★".repeat(review.rating) + "  " + review.text }), remove);
        }));
      };
      form.addEventListener("submit", event => {
        event.preventDefault();
        if (!text.value.trim()) return;
        reviews.unshift({ product: index, rating: Number(rating.value), text: text.value.trim() });
        saveDemo(reviewKey, reviews);
        form.reset();
        render();
      });
      panel.append(make("div", { className: "reviews" }, heading, make("p", { textContent: "후기는 이 브라우저에만 저장됩니다." }), form, list));
      render();
    }`],
  [92, String.raw`
    const list = document.querySelector("#cart-items");
    const decorate = () => {
      const lines = cartLines();
      [...list.children].forEach((item, position) => {
        const line = lines[position];
        if (!line || item.querySelector(".thumb")) return;
        const source = document.querySelector("#product-" + line.index + " .product-art");
        const thumb = source.cloneNode(true);
        thumb.classList.add("thumb");
        paint(thumb, line.index, line.variant === 1 ? "alternate" : "available");
        item.firstChild.remove();
        item.prepend(thumb, make("span", { className: "line-name" }, line.name + " × " + line.quantity, make("small", { textContent: "개당 " + krw(products[line.index].price) })));
      });
    };
    new MutationObserver(decorate).observe(list, { childList: true });
    decorate();`],
  [93, String.raw`
    const section = document.querySelector('[aria-labelledby="cart-title"]');
    const message = make("span");
    const bar = make("progress", { max: 50000, ariaLabel: "무료배송까지의 진행" });
    document.querySelector("#cart-total").before(make("div", { className: "shipping-meter" }, message, bar));
    section.append(make("div", { className: "cart-empty" }, make("p", { textContent: "장바구니에 담은 상품이 없어요." }), make("a", { href: "#catalog", textContent: "상품 보러 가기" })));
    const update = () => {
      const subtotal = cartLines().reduce((sum, line) => sum + line.amount, 0);
      message.textContent = subtotal >= 50000 ? "무료배송 적용 대상입니다." : krw(50000 - subtotal) + " 더 담으면 무료배송";
      bar.value = Math.min(50000, subtotal);
    };
    window.addEventListener("shop-cart-change", update);
    update();`],
  [94, String.raw`
    const form = document.querySelector("#checkout-form");
    const summary = make("div", { className: "order-summary" });
    summary.append(...[...document.querySelector("#checkout").children].filter(node => !node.matches("h2, a, form")));
    form.before(summary);
    document.querySelector("#checkout").append(make("div", { className: "checkout-empty" }, make("p", { textContent: "주문할 상품이 없어요." }), make("a", { href: "#catalog", textContent: "상품 보러 가기" })));`],
  [95, String.raw`
    const heading = document.querySelector("#complete-title");
    heading.textContent = "완료한 주문이 없어요";
    heading.nextElementSibling.nextElementSibling.textContent = "상품을 담고 주문하면 여기에서 주문 번호를 확인할 수 있어요.";
    document.querySelector("#place-order").addEventListener("click", () => {
      const message = document.querySelector("#checkout-message").textContent;
      if (!message.startsWith("모의 주문 완료")) return;
      document.querySelector("#complete-number").textContent = "주문 번호 " + orders[0].id;
      heading.textContent = "주문이 완료되었습니다";
      heading.nextElementSibling.nextElementSibling.textContent = "체험 주문이라 결제와 배송은 진행되지 않습니다.";
      location.hash = "order-complete";
    });`],
  [96, String.raw`
    const history = document.querySelector("#order-history");
    const summary = make("div", { className: "account-summary" });
    document.querySelector("#account-signed-in > p").after(summary);
    const inside = document.querySelector("#account-signed-in");
    inside.append(make("p", {}, make("a", { href: "#login", textContent: "로그아웃" })));
    document.querySelector("#logout").before(make("p", { className: "login-next" }, make("a", { href: "#account", textContent: "마이페이지로 이동" })));
    history.addEventListener("click", event => {
      if (event.target.textContent === "모의 취소 요청" && !confirm("이 주문의 취소를 요청할까요?")) { event.stopPropagation(); event.preventDefault(); }
    }, true);
    const stamp = () => {
      let changed = false;
      for (const order of orders) if (!order.date) { order.date = new Date().toLocaleDateString("sv-SE", { timeZone: "Asia/Seoul" }); changed = true; }
      if (changed) saveDemo(ordersKey, orders);
    };
    const menu = document.querySelector('#shop-navigation a[href="#login"]');
    const render = () => {
      if (menu) menu.textContent = document.querySelector("#account-signed-in").hidden ? "샘플 로그인" : "로그인 정보";
      summary.replaceChildren(...[["주문", orders.length], ["찜", wished.length], ["최근 본 상품", visited.length]].map(([label, value]) => make("p", {}, make("strong", { textContent: String(value) }), label)));
      const shown = orders.filter(order => !orderFilter?.value || (order.status || "placed") === orderFilter.value);
      [...history.children].forEach((item, position) => {
        if (item.querySelector("time") || !shown[position]?.date) return;
        item.prepend(make("time", { textContent: shown[position].date + " · " }));
      });
    };
    document.querySelector("#place-order").addEventListener("click", () => { stamp(); renderAccount(); render(); });
    new MutationObserver(render).observe(history, { childList: true });
    window.addEventListener("hashchange", render);
    document.addEventListener("click", render);
    new MutationObserver(render).observe(inside, { attributes: true, attributeFilter: ["hidden"] });
    render();`],
  [100, String.raw`
    const top = document.querySelector("#to-top");
    window.addEventListener("scroll", () => { top.hidden = window.scrollY < 600; }, { passive: true });
    top.addEventListener("click", () => window.scrollTo({ top: 0 }));
    window.addEventListener("hashchange", () => {
      document.querySelector("#shop-navigation").setAttribute("data-collapsed", "");
      document.querySelector("#shop-menu").setAttribute("aria-expanded", "false");
    });`],
];

export function premiumScript(stage) {
  const active = chunks.filter(([from]) => stage >= from);
  if (!active.length) return "";
  return "\n    {" + helpers + active.map(([, code]) => "\n    {" + code + "\n    }").join("") + "\n    }";
}
