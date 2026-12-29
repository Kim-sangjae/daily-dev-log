import { categories } from "./shop-photos.js";
import { productArt } from "./shop-renewal.js";
import { sampleAddresses, detailExtras, accountExtras } from "./shop-polish.js";

var demoStages = [
  ["상품 이미지", "style: add catalog product imagery", "상품 카드에 이미지와 대체 텍스트를 추가했다.", "세 카드의 이미지와 정렬을 확인한다."],
  ["상품 상세", "feat: link catalog to product details", "각 상품에 바로 열 수 있는 상세 주소와 목록 링크를 추가했다.", "상품 이름을 눌러 설명을 읽은 뒤 목록으로 돌아간다."],
  ["상세 이미지 갤러리", "feat: add product detail gallery", "전체 이미지와 확대 보기를 고를 수 있게 했다.", "상세 화면에서 확대 보기를 선택한다."],
  ["상품 옵션", "feat: show product option availability", "옵션 선택과 체험용 품절 상태를 추가했다.", "두 번째 옵션을 골라 품절 문구를 확인한다."],
  ["상세에서 장바구니 담기", "feat: add detail quantity to cart", "상품 상세에서 수량을 선택해 장바구니에 담을 수 있게 했다.", "상세에서 수량 2개를 담고 장바구니를 확인한다."],
  ["카테고리 필터", "feat: filter catalog by category", "상품 분류 필터와 초기화 버튼을 추가했다.", "주방만 선택한 뒤 필터를 초기화한다."],
  ["가격 정렬", "feat: sort catalog by price", "낮은 가격·높은 가격·기본 순서 정렬을 추가했다.", "높은 가격순을 선택해 토트백이 맨 앞에 오는지 확인한다."],
  ["샘플 로그인 화면", "feat: add demo sign-in form", "샘플 계정 코드 입력과 일치하지 않을 때의 안내를 추가했다.", "다른 코드를 입력해 오류 안내를 확인한다."],
  ["샘플 로그인과 로그아웃", "feat: enable demo account session", "샘플 계정으로 로그인하고 브라우저에서 로그아웃할 수 있게 했다.", "화면에 표시된 demo 코드로 로그인한 뒤 로그아웃한다."],
  ["마이페이지", "feat: add signed-in demo account page", "샘플 로그인 상태에서 마이페이지를 열 수 있게 했다.", "로그아웃 상태와 로그인 상태에서 각각 마이페이지를 연다."],
  ["주문 내역 화면", "feat: add demo order history", "마이페이지에 주문 내역과 첫 주문 전 안내를 추가했다.", "샘플 로그인 후 주문 내역을 연다."],
  ["주문서 화면", "feat: add cart checkout summary", "주문서에서 장바구니 상품과 상품 금액을 확인할 수 있게 했다.", "상품을 담은 뒤 주문서의 상품과 수량을 확인한다."],
  ["샘플 배송지", "feat: validate demo shipping selection", "모의 주문에 사용할 샘플 배송지 선택과 입력 검증을 추가했다.", "배송지를 선택하지 않고 확인한 뒤 샘플 배송지를 고른다."],
  ["배송비와 주문 총액", "feat: calculate demo shipping total", "배송비와 주문 총액을 표시하고 5만 원 이상 배송비를 면제했다.", "상품 금액을 5만 원 전후로 바꿔 배송비를 확인한다."],
  ["모의 결제 확인", "feat: preview demo payment method", "모의 결제 수단을 선택하고 최종 금액을 확인할 수 있게 했다.", "샘플 수단과 배송지를 선택해 최종 확인 화면을 연다."],
  ["모의 주문 완료", "feat: save completed demo orders", "모의 주문 번호를 만들고 샘플 계정의 주문 내역에 저장했다.", "샘플 계정으로 주문한 뒤 마이페이지에서 주문 번호를 확인한다."],
  ["주문 상세", "feat: show demo order details", "주문 내역에서 상품별 수량·금액과 배송비를 볼 수 있게 했다.", "마이페이지에서 주문을 펼쳐 금액을 확인한다."]
];
var mugPhoto = "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=720&q=80";
function productImage(product, index, stage) {
  if (stage >= 70) return productArt(product, index);
  if (stage < 10) return `<div class="product-icon" aria-hidden="true">${product.swatch}</div>`;
  if (index === 1) return `<img class="product-photo" src="${mugPhoto}" alt="밝은 배경에 놓인 흰 세라믹 머그" width="720" height="540"${stage >= 60 ? ' loading="lazy" decoding="async"' : ""}>`;
  return `<div class="product-illustration item-${index}" role="img" aria-label="${product.name} 제품 일러스트"></div>`;
}
function demoStyles() {
  return `
    .product-photo, .product-illustration { display: block; width: 100%; aspect-ratio: 4 / 3; object-fit: cover; height: auto; border-radius: .65rem; }
    .product-illustration { position: relative; overflow: hidden; background: radial-gradient(ellipse at 42% 22%, #faf4e6, #ddd0b8); }
    .product-illustration::before, .product-illustration::after { content: ""; position: absolute; }
    .item-0::before { inset: 36% 27% 13%; border-radius: 8% 8% 13% 13%; background: linear-gradient(100deg, #bea585, #e0c9a5 55%, #c9ab85); box-shadow: .5rem .8rem 1.3rem #68553947; transform: rotate(-8deg); }
    .item-0::after { inset: 14% 41% 51%; border: .38rem solid #c8ab87; border-bottom: 0; border-radius: 45% 45% 0 0; transform: rotate(-8deg); }
    .item-2 { background: radial-gradient(ellipse at 35% 20%, #e8eee5, #b1bfae); }
    .item-2::before { inset: 17% 32%; border-radius: .4rem; background: linear-gradient(95deg, #1d3e30 10%, #42644e 12%, #294d3a 80%); box-shadow: .6rem .8rem 1.25rem #182d2450; transform: rotate(12deg); }
    .item-2::after { inset: 36% 41% 46%; border-block: 1px solid #cdae74; transform: rotate(12deg); }
    .shop-panel { display: none; margin-block: 2rem; padding: clamp(1rem, 4vw, 2rem); border: 1px solid #d9ded6; border-radius: 1rem; background: #fff; }
    .shop-panel:target { display: block; }
    .shop-panel h2 { font-size: 1.6rem; }
    .shop-panel form, .shop-panel fieldset { display: grid; gap: .75rem; max-width: 30rem; }
    .shop-panel input, .shop-panel select, .shop-panel button { max-width: 100%; }
    .detail-grid { display: grid; gap: 1.25rem; grid-template-columns: repeat(auto-fit,minmax(min(100%, 17rem),1fr)); }
    .detail-image { overflow: hidden; border-radius: .65rem; }
    .detail-image[data-zoom] > * { transform: scale(1.32); }
    .catalog-controls { display: flex; gap: .5rem; align-items: center; flex-wrap: wrap; margin-block: .75rem; }
    .shop-panel [role="alert"] { color: #8d3326; }
  `;
}
function catalogControls(stage) {
  if (stage < 15) return "";
  return `<div class="catalog-controls"><label for="category">카테고리</label>
    <select id="category"><option value="">전체</option>${categories(stage).map(name => `<option>${name}</option>`).join("")}</select>
    ${stage >= 16 ? '<label for="price-sort">정렬</label><select id="price-sort"><option value="default">기본</option><option value="asc">낮은 가격순</option><option value="desc">높은 가격순</option></select>' : ""}
    <button type="button" id="filter-reset">검색 초기화</button></div>`;
}
function demoPanels(products, stage) {
  const won = new Intl.NumberFormat("ko-KR");
  const descriptions = ["가벼운 외출과 장보기에 어울리는 넉넉한 직물 가방.", "매일 사용하는 손잡이 달린 세라믹 컵.", "가방에 넣어 다니기 좋은 작은 무선 노트."];
  const options = [["내추럴", "차콜"], ["화이트", "세이지"], ["포레스트", "샌드"]];
  const alternate = ["오트", "아이보리", "오프화이트"];
  return `
    ${stage >= 11 ? products.map((product, index) => `<section class="shop-panel" id="detail-${index}" aria-labelledby="detail-title-${index}">
      <a href="#catalog">상품 목록</a><div class="detail-grid">
      <div><div class="detail-image">${productImage(product, index, stage)}</div>
      ${stage >= 12 ? '<button type="button" data-zoom-image aria-pressed="false">확대 보기</button>' : ""}</div>
      <div><h2 id="detail-title-${index}">${product.name}</h2><p>${product.description ?? descriptions[index]}</p><p>${won.format(product.price)}원</p>
      ${stage >= 13 ? `<p>${(product.options ?? options[index])[0]} 재고 있음</p><label>옵션 <select data-option><option value="available">${(product.options ?? options[index])[0]}</option><option value="sold-out">${(product.options ?? options[index])[1]} (품절)</option>${stage >= 47 ? `<option value="alternate">${product.alternate ?? alternate[index]}</option>` : ""}</select></label><p data-stock role="status"></p>` : ""}
      ${stage >= 14 ? `<form data-add-detail="${index}"><label>수량 <input name="quantity" type="number" min="1" max="99" value="1" required></label><button>장바구니에 담기</button><p data-added role="status"></p><a href="#cart-title">장바구니 보기</a></form>` : ""}
      ${stage >= 39 ? detailExtras(products, index, stage) : ""}
      </div></div></section>`).join("") : ""}
    ${stage >= 17 ? `<section class="shop-panel" id="login" aria-labelledby="login-title"><h2 id="login-title">샘플 로그인</h2>
      <p>체험 코드 <strong>demo</strong></p><form id="demo-login">
      <label>체험 코드 <input name="code" required autocomplete="off"></label><button>확인</button><p id="login-status" role="status"></p></form>
      ${stage >= 18 ? '<button type="button" id="logout" hidden>로그아웃</button>' : ""}</section>` : ""}
    ${stage >= 19 ? `<section class="shop-panel" id="account" aria-labelledby="account-title"><h2 id="account-title">마이페이지</h2>
      <p id="account-signed-out"><a href="#login">샘플 로그인</a> 후 이용할 수 있어요.</p>
      <div id="account-signed-in" hidden><p>샘플 고객님, 반가워요.</p>
      ${stage >= 20 ? "<h3>체험 주문 내역</h3>" + (stage >= 53 ? '<label>주문 상태 <select id="order-filter"><option value="">전체</option><option value="placed">접수</option><option value="cancel-requested">취소 요청</option></select></label>' : "") + '<p id="order-empty">아직 체험 주문이 없어요.</p><ul id="order-history"></ul>' : ""}
      ${accountExtras(stage)}</div></section>` : ""}
    ${stage >= 21 ? `<section class="shop-panel" id="checkout" aria-labelledby="checkout-title"><h2 id="checkout-title">주문서</h2>
      <a href="#cart-title">장바구니 돌아가기</a><ul id="checkout-items"></ul><p id="checkout-subtotal"></p>
      <p id="checkout-shipping"></p><p id="checkout-total"></p>
      ${stage >= 49 ? '<label for="coupon-code">체험 쿠폰</label> <input id="coupon-code" placeholder="DEMO5" autocomplete="off"> <button id="apply-coupon" type="button">적용</button><p id="coupon-status" role="status"></p>' : ""}
      ${stage >= 22 ? `<form id="checkout-form"><label>체험 배송지 <select name="address" required><option value="">선택</option>${sampleAddresses.map((address) => `<option>${address}</option>`).join("")}</select></label>
      ${stage >= 24 ? '<label>모의 결제 수단 <select name="method" required><option value="">선택</option><option>샘플 카드</option><option>모의 계좌이체</option></select></label>' : ""}
      ${stage >= 61 ? '<div id="checkout-errors" role="alert" hidden></div>' : ""}
      <button>주문 확인</button><p id="checkout-message" role="status"></p>
      ${stage >= 25 ? '<button id="place-order" type="button" hidden>모의 주문 완료</button>' : ""}</form>` : ""}
      </section>` : ""}
  `;
}
function demoScript(stage) {
  if (stage < 11) return "";
  return `
    for (const button of document.querySelectorAll("[data-zoom-image]")) {
      button.addEventListener("click", () => {
        const active = button.previousElementSibling.toggleAttribute("data-zoom");
        button.setAttribute("aria-pressed", String(active));
        button.textContent = active ? "전체 보기" : "확대 보기";
      });
    }
    for (const option of document.querySelectorAll("[data-option]")) {
      const panel = option.closest(".shop-panel");
      option.addEventListener("change", () => {
        const soldOut = option.value === "sold-out";
        panel.querySelector("[data-stock]").textContent = soldOut ? "선택한 옵션은 품절입니다." : "구매 가능한 옵션입니다.";
        const button = panel.querySelector("[data-add-detail] button");
        if (button) button.disabled = soldOut;
      });
    }
    for (const form of document.querySelectorAll("[data-add-detail]")) {
      form.addEventListener("submit", event => {
        event.preventDefault();
        const index = Number(form.dataset.addDetail);
        const option = form.closest(".shop-panel").querySelector("[data-option]").value;
        if (option === "sold-out") return;
        const before = cart[index];
        updateCart(index, Number(form.elements.quantity.value), option === "alternate" ? 1 : 0);
        const added = cart[index] - before;
        form.querySelector("[data-added]").textContent = added ? added + "개를 담았습니다." : "이 상품은 최대 99개까지 담을 수 있습니다.";
      });
    }
    ${stage >= 17 ? accountScript(stage) : ""}
  `;
}
function accountScript(stage) {
  return `
    const signedKey = "daily-dev-log:shop-demo-session";
    const ordersKey = "daily-dev-log:shop-demo-orders";
    function loadDemo(key, fallback) {
      try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
    }
    function saveDemo(key, value) {
      try { localStorage.setItem(key, JSON.stringify(value)); } catch {}
    }
    let signedIn = ${stage >= 18} && loadDemo(signedKey, false) === true;
    let orders = loadDemo(ordersKey, []);
    if (!Array.isArray(orders)) orders = [];
    const login = document.querySelector("#demo-login");
    const loginStatus = document.querySelector("#login-status");
    const logout = document.querySelector("#logout");
    const orderFilter = document.querySelector("#order-filter");
    function renderAccount() {
      if (logout) logout.hidden = !signedIn;
      login.hidden = signedIn;
      loginStatus.textContent = signedIn ? "샘플 고객으로 로그인했습니다." : "";
      if (signedIn && logout) logout.before(loginStatus);
      else login.append(loginStatus);
      const out = document.querySelector("#account-signed-out");
      const inside = document.querySelector("#account-signed-in");
      if (out) out.hidden = signedIn;
      if (inside) inside.hidden = !signedIn;
      const history = document.querySelector("#order-history");
      if (!history) return;
      history.replaceChildren();
      const displayed = orders.filter(order => !orderFilter?.value || (order.status || "placed") === orderFilter.value);
      const empty = document.querySelector("#order-empty");
      empty.hidden = displayed.length > 0;
      empty.textContent = orderFilter?.value ? "해당 상태의 주문이 없어요." : "아직 체험 주문이 없어요.";
      for (const order of displayed) {
        const item = document.createElement("li");
        item.textContent = order.id + " · " + won.format(order.total) + "원" + (${stage >= 53} ? " · " + (order.status === "cancel-requested" ? "취소 요청" : "접수") : "");
        if (${stage >= 26}) {
          const details = document.createElement("details");
          const summary = document.createElement("summary");
          summary.textContent = "주문 상세";
          details.append(summary);
          for (const line of order.lines) {
            const text = document.createElement("p");
            text.textContent = line.name + " × " + line.quantity + " · " + won.format(line.amount) + "원";
            details.append(text);
          }
          const shipping = document.createElement("p");
          shipping.textContent = order.address + " · 배송비 " + won.format(order.shipping) + "원 · " + order.method;
          details.append(shipping);
          if (${stage >= 54} && order.status !== "cancel-requested") {
            const cancel = document.createElement("button");
            cancel.type = "button";
            cancel.textContent = "모의 취소 요청";
            cancel.addEventListener("click", () => {
              if (!signedIn) return;
              order.status = "cancel-requested";
              saveDemo(ordersKey, orders);
              renderAccount();
            });
            details.append(cancel);
          }
          item.append(details);
        }
        history.append(item);
      }
    }
    login.addEventListener("submit", event => {
      event.preventDefault();
      if (login.elements.code.value.trim().toLowerCase() !== "demo") {
        loginStatus.textContent = "체험 코드 demo를 입력해 주세요.";
        return;
      }
      if (${stage >= 18}) {
        signedIn = true;
        saveDemo(signedKey, true);
        login.reset();
        renderAccount();
        window.dispatchEvent(new Event("shop-account-change"));
      } else {
        loginStatus.textContent = "체험 코드가 확인됐어요. 다음 로그인 단계에서 계정이 열립니다.";
      }
    });
    logout?.addEventListener("click", () => {
      signedIn = false;
      saveDemo(signedKey, false);
      renderAccount();
      window.dispatchEvent(new Event("shop-account-change"));
      window.dispatchEvent(new Event("shop-cart-change"));
    });
    renderAccount();
    orderFilter?.addEventListener("change", renderAccount);
    ${stage >= 21 ? checkoutScript(stage) : ""}
  `;
}
function checkoutScript(stage) {
  return `
    const checkout = document.querySelector("#checkout-form");
    const orderButton = document.querySelector("#place-order");
    const checkoutMessage = document.querySelector("#checkout-message");
    const coupons = document.querySelector("#coupon-code");
    const preferredAddress = document.querySelector("#preferred-address");
    const addressKey = "daily-dev-log:shop-preferred-address";
    const errors = document.querySelector("#checkout-errors");
    let couponApplied = false;
    let confirmed;
    function getOrder() {
      const lines = cartLines();
      const subtotal = lines.reduce((sum, line) => sum + line.amount, 0);
      const shipping = ${stage >= 23} && subtotal > 0 && subtotal < 50000 ? 3000 : 0;
      const discount = couponApplied ? Math.min(5000, subtotal) : 0;
      return { lines, subtotal, shipping, discount, total: subtotal + shipping - discount };
    }
    function resetConfirmation() {
      confirmed = undefined;
      if (orderButton) orderButton.hidden = true;
      if (checkoutMessage) checkoutMessage.textContent = "";
    }
    function renderCheckout() {
      resetConfirmation();
      const order = getOrder();
      const list = document.querySelector("#checkout-items");
      list.replaceChildren();
      for (const line of order.lines) {
        const item = document.createElement("li");
        item.textContent = line.name + " × " + line.quantity;
        list.append(item);
      }
      document.querySelector("#checkout-subtotal").textContent = order.lines.length ? "상품 금액 " + won.format(order.subtotal) + "원" : "장바구니에 상품을 담아 주세요.";
      if (${stage >= 23}) {
        document.querySelector("#checkout-shipping").textContent = "배송비 " + won.format(order.shipping) + "원";
        document.querySelector("#checkout-total").textContent = "주문 합계 " + won.format(order.total) + "원" + (order.discount ? " · 할인 " + won.format(order.discount) + "원" : "");
      }
    }
    document.querySelector("#apply-coupon")?.addEventListener("click", () => {
      couponApplied = coupons.value.trim().toUpperCase() === "DEMO5";
      document.querySelector("#coupon-status").textContent = couponApplied ? "체험 쿠폰을 적용했어요." : "쿠폰을 사용할 수 없어요.";
      renderCheckout();
    });
    if (preferredAddress) {
      const savedAddress = loadDemo(addressKey, "");
      preferredAddress.value = savedAddress;
      checkout.elements.address.value = savedAddress;
      preferredAddress.addEventListener("change", () => {
        if (!signedIn) return;
        const selected = preferredAddress.value;
        saveDemo(addressKey, selected);
        checkout.elements.address.value = selected;
        document.querySelector("#address-status").textContent = selected ? "기본 배송지를 저장했어요." : "기본 배송지를 지웠어요.";
        resetConfirmation();
      });
    }
    if (errors) checkout.noValidate = true;
    window.addEventListener("shop-cart-change", renderCheckout);
    checkout?.addEventListener("change", resetConfirmation);
    checkout?.addEventListener("submit", event => {
      event.preventDefault();
      const order = getOrder();
      if (errors) {
        const invalid = Array.from(checkout.querySelectorAll("select[required]")).filter(field => !field.value);
        errors.hidden = invalid.length === 0;
        errors.textContent = invalid.map(field => field.name === "address" ? "체험 배송지를 선택하세요." : "모의 결제 수단을 선택하세요.").join(" ");
        if (invalid.length) { invalid[0].focus(); return; }
      }
      if (!order.lines.length) { checkoutMessage.textContent = "장바구니에 상품을 담아 주세요."; return; }
      if (!signedIn && orderButton) { checkoutMessage.textContent = "상단의 샘플 로그인부터 완료해 주세요."; return; }
      confirmed = { ...order, address: checkout.elements.address.value, method: checkout.elements.method?.value ?? "" };
      checkoutMessage.textContent = confirmed.address + " · " + won.format(order.total) + "원" + (confirmed.method ? " · " + confirmed.method : "");
      if (orderButton) orderButton.hidden = false;
    });
    orderButton?.addEventListener("click", () => {
      if (!confirmed || !signedIn) return;
      if (${stage >= 65} && (confirmed.address !== checkout.elements.address.value || confirmed.method !== checkout.elements.method.value)) {
        resetConfirmation();
        checkoutMessage.textContent = "입력값이 변경됐어요. 주문 확인부터 다시 진행해 주세요.";
        return;
      }
      const order = { ...confirmed, id: "DEMO-" + crypto.randomUUID().slice(0, 8).toUpperCase() };
      orders.unshift(order);
      saveDemo(ordersKey, orders);
      renderAccount();
      if (${stage >= 50}) {
        couponApplied = false;
        if (coupons) coupons.value = "";
        const couponStatus = document.querySelector("#coupon-status");
        if (couponStatus) couponStatus.textContent = "";
        clearCart();
      }
      resetConfirmation();
      checkoutMessage.textContent = "모의 주문 완료 · " + order.id;
    });
    renderCheckout();
  `;
}

export { demoStages, productImage, demoStyles, catalogControls, demoPanels, demoScript };
