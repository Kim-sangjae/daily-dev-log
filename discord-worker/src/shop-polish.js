import { richFooter } from "./shop-renewal.js";

var polishStages = [
  ["소재와 크기", "feat: show product specifications", "상세 화면에 상품별 소재와 크기를 표시했다.", "토트백의 소재와 크기를 확인한다."],
  ["배송과 교환 안내", "feat: add delivery and returns information", "상세 화면에서 배송·교환 안내를 펼칠 수 있게 했다.", "배송·교환 안내를 열고 닫는다."],
  ["관련 상품", "feat: recommend related catalog items", "상세 화면에서 다른 상품 두 개를 바로 열 수 있게 했다.", "관련 상품을 선택해 상세 화면으로 이동한다."],
  ["최근 본 상품", "feat: track recently viewed products", "최근 본 상품을 브라우저에 기억하고 목록을 비울 수 있게 했다.", "상세를 두 개 열고 상품 목록에서 최근 기록을 비운다."],
  ["상품 찜", "feat: add product wishlist toggles", "상품을 찜하고 찜 상태를 브라우저에 저장할 수 있게 했다.", "상품 상세에서 찜한 뒤 새로고침한다."],
  ["마이페이지 찜 목록", "feat: show wishlist in demo account", "마이페이지에서 찜한 상품을 열거나 목록에서 지울 수 있게 했다.", "로그인 후 마이페이지에서 찜을 한 개 지운다."],
  ["장바구니 수량 표시", "feat: show cart quantity in storefront navigation", "상단 메뉴에서 장바구니의 전체 상품 수를 보여준다.", "상품을 담고 상단 수량이 바뀌는지 확인한다."],
  ["장바구니 주문 버튼", "feat: guide cart to checkout", "장바구니에 상품이 있을 때 주문하기 버튼을 표시한다.", "빈 장바구니와 상품을 담은 상태를 비교한다."],
  ["옵션별 장바구니", "feat: separate cart lines by product option", "같은 상품의 다른 옵션을 장바구니와 주문서에서 별도 항목으로 구분했다.", "머그의 화이트와 아이보리 옵션을 각각 담는다."],
  ["삭제 취소와 수량 안내", "feat: undo cart removals and show quantity limits", "장바구니 항목 삭제를 되돌리고 수량 한도를 알 수 있게 했다.", "상품을 삭제한 뒤 삭제 취소를 누른다."],
  ["모의 쿠폰", "feat: apply sample checkout coupon", "주문서에 체험 쿠폰 DEMO5와 잘못된 쿠폰 안내를 추가했다.", "DEMO5를 적용한 뒤 할인액을 확인한다."],
  ["주문 후 장바구니 비우기", "fix: reset cart after demo checkout", "모의 주문이 끝나면 구매한 상품을 장바구니에서 비운다.", "모의 주문 후 장바구니 수량이 0인지 확인한다."],
  ["샘플 배송지 목록", "feat: list demo shipping addresses", "마이페이지에서 두 개의 샘플 배송지를 확인할 수 있게 했다.", "샘플 로그인 후 배송지 목록을 연다."],
  ["기본 배송지", "feat: use preferred demo shipping address", "선택한 기본 배송지를 다음 주문서에서 불러온다.", "부산을 기본으로 지정한 뒤 주문서를 연다."],
  ["주문 상태 필터", "feat: filter order history by status", "주문 내역을 접수·취소 요청 상태로 필터링할 수 있게 했다.", "아직 취소 요청이 없으면 해당 필터에 빈 안내가 보이는지 확인한다."],
  ["모의 취소 요청", "feat: request demo order cancellation", "주문 상세에서 모의 취소를 요청하고 상태를 확인할 수 있게 했다.", "기존 모의 주문을 열어 취소 요청 후 상태 필터를 확인한다."],
  ["문의 검색과 분류", "feat: search and categorize saved inquiries", "내 문의를 분류하고 제목이나 내용으로 검색할 수 있게 했다.", "분류를 지정해 문의를 저장한 뒤 제목으로 찾는다."],
  ["게시판 페이지 이동", "feat: paginate notices and inquiries", "공지와 내 문의에 이전·다음 페이지를 추가했다.", "공지에서 다음 페이지로 이동한 뒤 돌아온다."],
  ["공통 푸터", "feat: add storefront support footer", "하단에 공지·문의·상품 목록으로 이동하는 링크를 추가했다.", "푸터의 문의 링크를 눌러 게시판을 연다."],
  ["모바일 메뉴", "feat: add accessible mobile navigation", "좁은 화면용 메뉴와 Esc 닫기, 초점 복귀를 추가했다.", "모바일 너비에서 메뉴를 열고 Esc로 닫는다."],
  ["상품 이미지 확대", "feat: open product images in a keyboard-friendly viewer", "상세 이미지를 대화상자로 확대해 보고 키보드로 닫을 수 있게 했다.", "이미지 열기를 누른 뒤 Esc로 닫는다."],
  ["이미지 지연 로딩", "perf: defer catalog image loading", "상품 사진의 크기를 확보하고 화면에 가까워질 때 불러오게 했다.", "상품 목록을 스크롤하며 카드 크기가 유지되는지 확인한다."],
  ["폼 오류 요약", "feat: summarize checkout validation errors", "주문서에 입력 오류를 요약하고 첫 항목으로 이동하도록 했다.", "배송지와 결제 수단이 비어 있는 주문서를 확인한다."],
  ["모바일 주문 요약", "style: improve checkout controls on phones", "작은 화면에서 주문 합계와 완료 버튼을 한눈에 볼 수 있게 배치했다.", "휴대폰 너비에서 주문 합계와 버튼을 확인한다."],
  ["상품 제목과 공유 주소", "feat: share product detail URLs", "상세 화면의 브라우저 제목과 공유 주소 복사 기능을 추가했다.", "상품 주소를 복사해 새 탭에서 같은 상품을 연다."],
  ["잘못된 주소 복구", "feat: recover from invalid storefront links", "없는 상품이나 화면 주소에서 상품 목록으로 돌아갈 수 있게 했다.", "주소 끝에 #detail-99를 붙여 복귀 링크를 확인한다."],
  ["주문 흐름 검토", "fix: prevent placing a stale demo order", "결제 확인 후 입력값이 달라진 경우 다시 확인하게 했다.", "결제 확인 뒤 배송지를 바꾸고 이전 확인으로 주문할 수 없는지 확인한다."],
  ["고객지원 접근성", "fix: restore focus after support navigation", "공지·문의·이벤트 링크를 열 때 해당 제목으로 키보드 초점을 옮기고 팝업 닫기 상태를 초기화했다.", "키보드로 공지·문의를 열고 이벤트 팝업을 Esc로 닫는다."]
];
var sampleAddresses = ["샘플 주소 · 서울", "샘플 주소 · 부산"];
function polishStyles(stage) {
  return `
    .shop-extra { margin-block: 1.5rem; }
    .shop-extra h3 { margin-block: .75rem .3rem; }
    .shop-extra dl { display: grid; grid-template-columns: max-content 1fr; gap: .25rem .9rem; }
    .shop-extra dd { margin: 0; }
    .shop-footer { max-width: 62rem; margin: 3rem auto 0; border-top: 1px solid #d9ded6; padding-top: 1rem; display: flex; gap: 1rem; flex-wrap: wrap; }
    #shop-menu { display: none; }
    #product-viewer { width: min(90vw, 38rem); padding: 1.25rem; border: 1px solid #d9ded6; border-radius: .8rem; }
    #product-viewer::backdrop { background: #14251edd; }
    ${stage >= 58 ? `@media (max-width: 600px) {
      #shop-menu { display: inline-block; }
      .store-header nav { flex: 0 0 100%; padding-block: .5rem; }
      .store-header nav[data-collapsed] { display: none; }
    }` : ""}
    ${stage >= 62 ? `@media (max-width: 600px) {
      #checkout-total { position: sticky; bottom: 0; z-index: 1; background: #e4ebe2; padding: .7rem; border-radius: .35rem; font-weight: 700; }
      #checkout-form button { min-height: 2.75rem; width: 100%; }
    }` : ""}
  `;
}
function detailExtras(products, index, stage) {
  const specifications = [["리넨 혼방", "36 × 40cm"], ["세라믹", "320mL"], ["종이", "9 × 14cm"]];
  const [material, size] = products[index].spec ?? specifications[index];
  return `<div class="shop-extra">
    <h3>상품 정보</h3><dl><dt>소재</dt><dd>${material}</dd><dt>크기·용량</dt><dd>${size}</dd></dl>
    ${stage >= 40 ? "<details><summary>배송·교환 안내</summary><p>체험 주문에는 배송과 교환이 발생하지 않습니다.</p></details>" : ""}
    ${stage >= 41 ? "<h3>함께 보는 상품</h3><ul>" + products.map((product, other) => other === index || (stage >= 73 && (other - index + products.length) % products.length > 3) ? "" : `<li><a href="#detail-${other}">${product.name}</a></li>`).join("") + "</ul>" : ""}
    ${stage >= 43 ? `<button type="button" data-wish="${index}" aria-pressed="false">찜하기</button>` : ""}
    ${stage >= 59 ? `<button type="button" data-view-image="${index}">큰 이미지 열기</button>` : ""}
    ${stage >= 63 ? '<button type="button" data-share>상품 주소 복사</button><p data-share-status role="status"></p>' : ""}
  </div>`;
}
function accountExtras(stage) {
  return `
    ${stage >= 44 ? '<h3>찜한 상품</h3><p id="wish-empty">찜한 상품이 없어요.</p><ul id="wish-list"></ul>' : ""}
    ${stage >= 51 ? `<h3>체험 배송지</h3><ul>${sampleAddresses.map((address) => `<li>${address}</li>`).join("")}</ul>` : ""}
    ${stage >= 52 ? `<label>기본 배송지 <select id="preferred-address"><option value="">선택</option>${sampleAddresses.map((address) => `<option>${address}</option>`).join("")}</select></label><p id="address-status" role="status"></p>` : ""}
  `;
}
function polishMarkup(stage) {
  return `
    ${stage >= 78 ? richFooter(stage) : stage >= 57 ? '<footer class="shop-footer"><strong>일상의 물건</strong><a href="#catalog">상품</a><a href="#notices">공지</a><a href="#inquiries">문의</a></footer>' : ""}
    ${stage >= 59 ? '<dialog id="product-viewer" aria-label="상품 이미지"><div id="viewer-image"></div><form method="dialog"><button>닫기</button></form></dialog>' : ""}
    ${stage >= 64 ? '<section class="shop-panel" id="missing-page" aria-labelledby="missing-title"><h2 id="missing-title">페이지를 찾을 수 없어요</h2><p><a href="#catalog">상품 목록으로 돌아가기</a></p></section>' : ""}
  `;
}
function polishScript(stage) {
  return `
    ${stage >= 42 ? visitScript(stage) : ""}
    ${stage >= 58 ? `
    const menu = document.querySelector("#shop-menu");
    const navigation = document.querySelector("#shop-navigation");
    function toggleNavigation(open) {
      navigation.toggleAttribute("data-collapsed", !open);
      menu.setAttribute("aria-expanded", String(open));
    }
    menu.addEventListener("click", () => toggleNavigation(menu.getAttribute("aria-expanded") !== "true"));
    navigation.addEventListener("click", event => { if (event.target.closest("a")) toggleNavigation(false); });
    document.addEventListener("keydown", event => {
      if (event.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
        toggleNavigation(false);
        menu.focus();
      }
    });` : ""}
    ${stage >= 59 ? `
    const viewer = document.querySelector("#product-viewer");
    for (const button of document.querySelectorAll("[data-view-image]")) {
      button.addEventListener("click", () => {
        const image = button.closest(".shop-panel").querySelector(".detail-image > *").cloneNode(true);
        document.querySelector("#viewer-image").replaceChildren(image);
        viewer.showModal();
      });
    }` : ""}
    ${stage >= 63 ? `
    for (const button of document.querySelectorAll("[data-share]")) {
      button.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(location.href);
          button.nextElementSibling.textContent = "상품 주소를 복사했어요.";
        } catch { button.nextElementSibling.textContent = location.href; }
      });
    }` : ""}
  `;
}
function visitScript(stage) {
  return `
    const visitedKey = "daily-dev-log:shop-recent";
    const wishKey = "daily-dev-log:shop-wishlist";
    function loadProductIds(key) {
      const stored = loadDemo(key, []);
      return Array.isArray(stored) ? stored.filter(index => Number.isInteger(index) && products[index]) : [];
    }
    let visited = loadProductIds(visitedKey);
    let wished = loadProductIds(wishKey);
    function productLink(index) {
      const link = document.createElement("a");
      link.href = "#detail-" + index;
      link.textContent = products[index].name;
      return link;
    }
    function renderRecent() {
      const list = document.querySelector("#recent-list");
      list.replaceChildren();
      document.querySelector("#recent-empty").hidden = visited.length > 0;
      for (const index of visited) {
        const row = document.createElement("li");
        row.append(productLink(index));
        list.append(row);
      }
    }
    document.querySelector("#recent-clear").addEventListener("click", () => {
      visited = [];
      saveDemo(visitedKey, visited);
      renderRecent();
    });
    function toggleWishlist(index) {
      wished = wished.includes(index) ? wished.filter(value => value !== index) : [...wished, index];
      saveDemo(wishKey, wished);
      renderWishlist();
    }
    function renderWishlist() {
      for (const button of document.querySelectorAll("[data-wish]")) {
        const active = wished.includes(Number(button.dataset.wish));
        button.setAttribute("aria-pressed", String(active));
        button.textContent = active ? "찜 해제" : "찜하기";
      }
      const list = document.querySelector("#wish-list");
      if (!list) return;
      list.replaceChildren();
      document.querySelector("#wish-empty").hidden = wished.length > 0;
      for (const index of wished) {
        const row = document.createElement("li");
        const button = document.createElement("button");
        button.type = "button";
        button.textContent = "찜 해제";
        button.setAttribute("aria-label", products[index].name + " 찜 해제");
        button.addEventListener("click", () => toggleWishlist(index));
        row.append(productLink(index), button);
        list.append(row);
      }
    }
    for (const button of document.querySelectorAll("[data-wish]")) {
      button.addEventListener("click", () => toggleWishlist(Number(button.dataset.wish)));
    }
    function syncProductLocation() {
      const hash = location.hash.slice(1);
      const match = /^detail-(\\d+)$/.exec(hash);
      const index = match ? Number(match[1]) : -1;
      const product = products[index];
      if (product) {
        visited = [index, ...visited.filter(value => value !== index)].slice(0, 3);
        saveDemo(visitedKey, visited);
      }
      ${stage >= 63 ? 'document.title = product ? product.name + " · 일상의 물건" : "일상의 물건";' : ""}
      ${stage >= 64 ? `
      const missing = document.querySelector("#missing-page");
      const oldMissing = hash === "missing-page";
      missing.style.display = hash && (!document.getElementById(hash) || oldMissing) ? "block" : "";
      ` : ""}
      ${stage >= 66 ? `
      if (/^(notices|notice-\\d+|inquiries|events)$/.test(hash)) {
        const title = document.getElementById(hash)?.querySelector("h2");
        if (title) { title.tabIndex = -1; title.focus(); }
      }` : ""}
      renderRecent();
    }
    window.addEventListener("hashchange", syncProductLocation);
    syncProductLocation();
    renderWishlist();
  `;
}

export { polishStages, sampleAddresses, polishStyles, detailExtras, accountExtras, polishMarkup, polishScript };
