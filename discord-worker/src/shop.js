import { polishStages, polishStyles, polishMarkup, polishScript } from "./shop-polish.js";
import { demoStages, productImage, demoStyles, catalogControls, demoPanels, demoScript } from "./shop-demo.js";
import { renewalStages, renewalStyles, storeHeader, sectionTitle, toast, renewalScript, editorialHero } from "./shop-renewal.js";
import { premiumStages, premiumStyles, premiumScript, premiumMarkup, fontLink, skipLink } from "./shop-premium.js";
import { PHOTO_STAGE, photoProducts, photoStyles } from "./shop-photos.js";
import { supportStages, supportPanels, supportScript } from "./shop-support.js";

var path = "shop-preview/index.html";
var logPath = "shop-preview/CHANGELOG.md";
var decoder = new TextDecoder();
var stages = [
  ["상품 목록", "feat: add responsive shop catalog", "상품 3개의 이름과 가격을 표시하는 반응형 화면을 추가했다.", "작은 화면에서도 카드가 줄바꿈되는지 확인한다."],
  ["상품 분류", "feat: label shop product categories", "상품 카드에 가방·주방·문구 분류를 표시했다.", "세 상품에 각각의 분류가 표시되는지 확인한다."],
  ["이름 검색", "feat: filter shop products by name", "상품 이름 검색과 검색 결과가 없을 때의 안내를 추가했다.", "‘머그’와 없는 상품 이름을 차례로 검색한다."],
  ["장바구니 담기", "feat: add products to cart", "상품을 담는 버튼과 장바구니 목록을 추가했다.", "같은 상품을 두 번 담아 수량이 2인지 확인한다."],
  ["수량 변경과 합계", "feat: update cart quantities and total", "수량 변경, 상품 제거, 장바구니 합계 계산을 추가했다.", "머그 두 개의 합계가 36,000원인지 확인하고 모두 제거한다."],
  ["장바구니 기억하기", "feat: persist the shop cart", "현재 브라우저에 장바구니를 저장하고 새로고침 시 복원한다.", "상품을 담고 새로고침해 수량과 합계가 유지되는지 확인한다."],
  ["브랜드 헤더와 메뉴", "feat: add storefront navigation", "브랜드 헤더와 홈·상품·장바구니 이동 링크를 추가했다.", "모바일에서 세 링크를 눌러 해당 영역으로 이동한다."],
  ["메인 배너", "feat: add storefront hero banner", "메인 화면에 브랜드 소개와 상품 목록으로 이동하는 배너를 추가했다.", "배너의 상품 둘러보기 링크를 눌러 목록으로 이동한다."],
  ["추천 상품", "feat: feature products on the storefront", "메인 화면에서 추천 상품을 골라 해당 상품 카드로 이동할 수 있게 했다.", "추천 상품을 눌러 연결된 상품 카드에 도착하는지 확인한다."],
  ...demoStages,
  ...supportStages,
  ...polishStages,
  ...renewalStages,
  ...premiumStages
];
function renderShop(stage, interactionId) {
  const products = [
    { name: "린넨 토트백", price: 24e3, swatch: "👜", category: "가방" },
    { name: "세라믹 머그", price: 18e3, swatch: "☕", category: "주방" },
    { name: "포켓 노트", price: 6e3, swatch: "📓", category: "문구" }
  ];
  if (stage >= PHOTO_STAGE) {
    photoProducts.forEach((product, index) => { products[index] = { ...products[index], ...product }; });
  }
  const won = new Intl.NumberFormat("ko-KR");
  return `<!doctype html>
<!-- shop-stage:${stage} interaction:${interactionId} -->
<html lang="ko">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>일상의 물건</title>${fontLink(stage)}
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; padding: 3rem 1.25rem; background: #f6f3ed; color: #262d29; font: 1rem/1.5 system-ui, sans-serif; }
    main { max-width: 62rem; margin: auto; }
    h1 { font-size: clamp(2rem, 5vw, 3.5rem); margin: 0 0 1.5rem; }
    ul { list-style: none; padding: 0; display: grid; gap: 1rem; grid-template-columns: repeat(auto-fit, minmax(min(100%, 14rem), 1fr)); }
    li { background: #fff; border: 1px solid #d9ded6; border-radius: 1rem; padding: 1rem; }
    .product-icon { display: grid; place-items: center; min-height: 10rem; background: #e4ebe2; border-radius: .65rem; font-size: 3.5rem; }
    h2 { margin: .85rem 0 .25rem; font-size: 1.125rem; }
    p { margin: 0; font-variant-numeric: tabular-nums; }
    [hidden] { display: none !important; }
    input, button { font: inherit; padding: .45rem .7rem; border: 1px solid #64796a; border-radius: .4rem; }
    button { background: #294d3a; color: white; cursor: pointer; margin: .4rem .25rem 0 0; }
    small { display: inline-block; background: #e4ebe2; padding: .12rem .45rem; border-radius: .3rem; }
    ${stage >= 7 ? `
    body { background: #fffdf9; color: #1b2821; }
    .store-header { max-width: 62rem; margin: 0 auto 2.5rem; padding-bottom: 1rem; border-bottom: 1px solid #d9ded6; display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 1rem; }
    .store-header nav { display: flex; flex-wrap: wrap; gap: 1rem; }
    a { color: #294d3a; text-underline-offset: .25em; }
    .wordmark { font-family: Georgia, serif; font-weight: 700; text-decoration: none; }
    :focus-visible { outline: 2px solid #8a582b; outline-offset: 4px; }
    ` : ""}
    ${stage >= 8 ? `
    .hero { margin-bottom: 2.5rem; padding: clamp(1.5rem, 6vw, 4rem); border-radius: 1.25rem; background: #19382b; color: #fffdf9; }
    .hero h1 { margin-bottom: .75rem; font-family: Georgia, serif; letter-spacing: -.06em; }
    .hero p { max-width: 27rem; }
    .hero a { display: inline-block; background: #fffdf9; border-radius: .35rem; padding: .65rem 1rem; margin-top: 1.5rem; font-weight: 700; }
    ` : ""}
    ${stage >= 9 ? `
    .featured { padding: 1rem 1.25rem; margin-bottom: 2rem; border-left: .2rem solid #876440; background: #f0ede7; }
    .featured a { display: inline-block; margin: .5rem 1rem .5rem 0; }
    #products li:target { outline: 2px solid #876440; outline-offset: 3px; }
    ` : ""}
    ${stage >= 10 ? demoStyles() : ""}
    ${stage >= 39 ? polishStyles(stage) : ""}${renewalStyles(stage)}${premiumStyles(stage)}${photoStyles(stage)}
  </style>
</head>
<body>
  ${skipLink(stage)}${stage >= 68 ? storeHeader(stage) : stage >= 7 ? `<header class="store-header"><a class="wordmark" href="#home">일상의 물건</a>${stage >= 58 ? '<button id="shop-menu" type="button" aria-controls="shop-navigation" aria-expanded="false">메뉴</button>' : ""}<nav id="shop-navigation" ${stage >= 58 ? "data-collapsed" : ""} aria-label="쇼핑몰 메뉴"><a href="#home">홈</a><a href="#catalog">상품</a><a href="#cart-title">장바구니${stage >= 45 ? ' <span id="nav-cart-count">0</span>' : ""}</a>
    ${stage >= 17 ? '<a href="#login">샘플 로그인</a>' : ""}
    ${stage >= 19 ? '<a href="#account">마이페이지</a>' : ""}
    ${stage >= 27 ? '<a href="#notices">공지</a>' : ""}
    ${stage >= 30 ? '<a href="#inquiries">문의</a>' : ""}
    ${stage >= 35 ? '<a href="#events">이벤트</a>' : ""}</nav></header>` : ""}
  <main${stage >= 7 ? ' id="home"' : ""}>
    ${stage >= 69 ? editorialHero(stage) : stage >= 8 ? '<section class="hero" data-banner><h1>일상의 물건</h1><p>매일 손이 가는 가방, 한 잔을 위한 머그, 생각을 담는 노트.</p><a href="#catalog">상품 둘러보기</a></section>' : "<h1>일상의 물건</h1>"}
    ${stage >= 38 ? '<section class="hero" data-banner hidden><h2>겨울의 일상</h2><p>겨울에 어울리는 생활용품 모음</p><a href="#events">행사 안내</a></section><div aria-label="배너 전환"><button type="button" data-banner-turn="-1">이전 배너</button><button type="button" data-banner-turn="1">다음 배너</button></div>' : ""}
    ${stage >= 9 ? '<section class="featured" aria-label="추천 상품"><h2>이번 주 추천</h2><a href="#product-0">린넨 토트백</a><a href="#product-1">세라믹 머그</a></section>' : ""}
    ${stage >= 7 ? '<section id="catalog" aria-label="전체 상품">' : ""}
    ${sectionTitle(stage)}${stage >= 3 ? '<label for="search">상품 이름 검색</label> <input id="search" type="search"><p id="no-results" role="status" hidden>검색 결과가 없습니다.</p>' : ""}
    ${catalogControls(stage)}
    <ul id="products" aria-label="상품 목록">
      ${products.map((product, index) => {
    const { name, price, category } = product;
    return `<li${stage >= 9 ? ` id="product-${index}"` : ""}>
        ${productImage(product, index, stage)}
        <h2>${stage >= 11 ? `<a href="#detail-${index}">${name}</a>` : name}</h2>
        ${stage >= 2 ? `<small>${category}</small>` : ""}
        <p>${won.format(price)}원</p>
        ${stage >= 4 ? `<button type="button" data-add="${index}" aria-label="${name} 장바구니에 담기">담기</button>` : ""}
      </li>`;
  }).join("\n      ")}
    </ul>
    ${stage >= 7 ? "</section>" : ""}
    ${stage >= 42 ? '<section aria-labelledby="recent-title"><h2 id="recent-title">최근 본 상품</h2><p id="recent-empty">최근 본 상품이 없어요.</p><ul id="recent-list"></ul><button id="recent-clear" type="button">최근 본 상품 지우기</button></section>' : ""}
    ${stage >= 4 ? '<section aria-labelledby="cart-title"><h2 id="cart-title">장바구니</h2><p id="cart-count" role="status"></p><ul id="cart-items"></ul>' + (stage >= 5 ? '<p id="cart-total"></p>' : "") + (stage >= 46 ? '<a id="checkout-link" href="#checkout" hidden>주문하기</a>' : stage >= 21 ? '<a href="#checkout">주문서 보기</a>' : "") + (stage >= 48 ? '<button id="cart-undo" type="button" hidden>삭제 취소</button><p id="cart-limit" role="status"></p>' : "") + "</section>" : ""}
    ${stage >= 11 ? demoPanels(products, stage) : ""}
    ${stage >= 27 ? supportPanels(stage) : ""}
    ${premiumMarkup(stage)}${stage >= 39 ? polishMarkup(stage) : ""}${toast(stage)}
  </main>
  ${stage >= 3 ? `<script>
    const search = document.querySelector("#search");
    const cards = [...document.querySelectorAll("#products li")];
    const category = document.querySelector("#category");
    const priceSort = document.querySelector("#price-sort");
    function filterCatalog() {
      const query = search.value.trim().toLowerCase();
      for (const card of cards) {
        const nameMatches = card.querySelector("h2").textContent.toLowerCase().includes(query);
        const categoryMatches = !category?.value || card.querySelector("small")?.textContent === category.value;
        card.hidden = !nameMatches || !categoryMatches;
      }
      document.querySelector("#no-results").hidden = cards.some(card => !card.hidden);
    }
    search.addEventListener("input", filterCatalog);
    category?.addEventListener("change", filterCatalog);
    priceSort?.addEventListener("change", () => {
      const order = cards.map((card, index) => ({ card, price: products[index].price }));
      if (priceSort.value === "asc") order.sort((a, b) => a.price - b.price);
      if (priceSort.value === "desc") order.sort((a, b) => b.price - a.price);
      document.querySelector("#products").append(...order.map(({ card }) => card));
    });
    document.querySelector("#filter-reset")?.addEventListener("click", () => {
      search.value = "";
      category.value = "";
      filterCatalog();
    });
    ${stage >= 9 ? `
    for (const link of document.querySelectorAll(".featured a")) {
      link.addEventListener("click", () => {
        search.value = "";
        if (category) category.value = "";
        search.dispatchEvent(new Event("input"));
      });
    }` : ""}
    ${stage >= 4 ? renderCartScript(products, stage) : ""}
    ${demoScript(stage)}
    ${stage >= 27 ? supportScript(stage) : ""}
    ${stage >= 39 ? polishScript(stage) : ""}${renewalScript(stage)}${premiumScript(stage)}
  <\/script>` : ""}
</body>
</html>
`;
}
function renderCartScript(products, stage) {
  return `
    const products = ${JSON.stringify(products)};
    const adjustable = ${stage >= 5};
    const persistent = ${stage >= 6};
    const storageKey = "daily-dev-log:shop-cart";
    const variantKey = "daily-dev-log:shop-cart-options";
    const variantsEnabled = ${stage >= 47};
    const variantLabels = ${stage >= 73 ? JSON.stringify(products.map((product, index) => product.options ? [product.options[0], product.alternate] : [["내추럴", "오트"], ["화이트", "아이보리"], ["포레스트", "오프화이트"]][index])) : '[["내추럴", "오트"], ["화이트", "아이보리"], ["포레스트", "오프화이트"]]'};
    const won = new Intl.NumberFormat("ko-KR");
    const cart = products.map(() => 0);
    if (persistent) {
      try {
        const saved = JSON.parse(localStorage.getItem(storageKey));
        if (Array.isArray(saved)) {
          for (const index of cart.keys()) {
            if (Number.isInteger(saved[index]) && saved[index] >= 0 && saved[index] <= 99) cart[index] = saved[index];
          }
        }
      } catch {}
    }
    const variants = cart.map(quantity => [quantity, 0]);
    if (variantsEnabled) {
      try {
        const saved = JSON.parse(localStorage.getItem(variantKey));
        for (const [index, pair] of variants.entries()) {
          const extra = saved?.[index];
          if (Number.isInteger(extra) && extra >= 0 && extra <= pair[0]) {
            pair[0] -= extra;
            pair[1] = extra;
          }
        }
      } catch {}
    }
    function cartLines() {
      return variants.flatMap((pair, index) => pair.flatMap((quantity, variant) => {
        if (!quantity) return [];
        const product = products[index];
        const name = variantsEnabled ? product.name + " · " + variantLabels[index][variant] : product.name;
        return [{ index, variant, quantity, name, amount: product.price * quantity }];
      }));
    }
    const list = document.querySelector("#cart-items");
    const undoButton = document.querySelector("#cart-undo");
    const cartLimit = document.querySelector("#cart-limit");
    let removedLine;
    function renderCart() {
      list.replaceChildren();
      for (const { index, variant, quantity, name } of cartLines()) {
        const item = document.createElement("li");
        item.textContent = name + " × " + quantity;
        if (adjustable) {
          for (const [label, change] of [["−", -1], ["+", 1], ["삭제", -quantity]]) {
            const button = document.createElement("button");
            button.type = "button";
            button.textContent = label;
            button.setAttribute("aria-label", name + " " + label);
            button.addEventListener("click", () => {
              if (undoButton && label === "삭제") removedLine = { index, variant, quantity };
              updateCart(index, change, variant);
            });
            item.append(button);
          }
        }
        list.append(item);
      }
      const count = cart.reduce((sum, quantity) => sum + quantity, 0);
      const navCount = document.querySelector("#nav-cart-count");
      const checkoutLink = document.querySelector("#checkout-link");
      if (navCount) navCount.textContent = count;
      if (checkoutLink) checkoutLink.hidden = !count;
      if (undoButton) undoButton.hidden = !removedLine;
      document.querySelector("#cart-count").textContent = count ? "상품 " + count + "개" : "장바구니가 비어 있습니다.";
      if (adjustable) {
        const total = cart.reduce((sum, quantity, index) => sum + quantity * products[index].price, 0);
        document.querySelector("#cart-total").textContent = "합계 " + won.format(total) + "원";
      }
    }
    function refreshCart() {
      for (const [index, [first, second]] of variants.entries()) cart[index] = first + second;
      if (persistent) {
        try {
          localStorage.setItem(storageKey, JSON.stringify(cart));
          if (variantsEnabled) localStorage.setItem(variantKey, JSON.stringify(variants.map(pair => pair[1])));
        } catch {}
      }
      renderCart();
      window.dispatchEvent(new Event("shop-cart-change"));
    }
    function updateCart(index, change, variant = 0) {
      const pair = variants[index];
      const before = pair[variant];
      pair[variant] = Math.max(0, Math.min(99 - pair[1 - variant], before + change));
      if (cartLimit) cartLimit.textContent = change > 0 && pair[variant] - before < change ? "같은 상품은 옵션을 합쳐 최대 99개까지 담을 수 있어요." : "";
      refreshCart();
    }
    function clearCart() {
      for (const pair of variants) pair.fill(0);
      removedLine = undefined;
      refreshCart();
    }
    undoButton?.addEventListener("click", () => {
      if (!removedLine) return;
      const { index, variant, quantity } = removedLine;
      removedLine = undefined;
      updateCart(index, quantity, variant);
    });
    for (const button of document.querySelectorAll("[data-add]")) {
      button.addEventListener("click", () => updateCart(Number(button.dataset.add), 1));
    }
    renderCart();
  `;
}
function github(env) {
  const root = `https://api.github.com/repos/${encodeURIComponent(env.GITHUB_OWNER)}/${encodeURIComponent(env.GITHUB_REPO)}`;
  const headers = {
    accept: "application/vnd.github+json",
    authorization: `Bearer ${env.GITHUB_TOKEN}`,
    "content-type": "application/json",
    "x-github-api-version": "2022-11-28",
    "user-agent": "daily-dev-log-discord"
  };
  const branch = encodeURIComponent(env.GITHUB_BRANCH);
  const request = (endpoint, method = "GET", data) => fetch(`${root}${endpoint}`, {
    method,
    headers,
    body: data === void 0 ? void 0 : JSON.stringify(data)
  });
  const lookup = (file = path, ref = branch) => request(`/contents/${file}?ref=${ref}`);
  return { branch, request, lookup };
}
function decodeContent(content) {
  return decoder.decode(Uint8Array.from(atob(content), (char) => char.charCodeAt(0)));
}
async function githubJson(response, operation) {
  if (!response.ok) throw new Error(`GitHub ${operation} failed (${response.status})`);
  return response.json();
}
async function readProgress(response) {
  if (response.status === 404) return { stage: 0 };
  const { sha, content } = await githubJson(response, "shop lookup");
  const html = decodeContent(content);
  const marker = /^<!-- shop-stage:(\d+) interaction:(\d{17,20}) -->$/m.exec(html);
  if (!marker) {
    if (sha === "6f0db76bdf5b06a53036b6ba909bee0c50310930") return { stage: 1, sha };
    throw new Error("Shop progress marker missing");
  }
  const stage = Number(marker[1]);
  if (!stages[stage - 1]) throw new Error("Unknown shop stage");
  return { stage, interactionId: marker[2], sha };
}
async function serveShopPreview(env) {
  if (!env.GITHUB_TOKEN) return new Response("Preview unavailable", { status: 503 });
  try {
    const { lookup } = github(env);
    const { stage, interactionId } = await readProgress(await lookup());
    if (!stage) return new Response("Preview not found", { status: 404 });
    return new Response(renderShop(stage, interactionId ?? "0"), {
      headers: {
        "content-type": "text/html; charset=utf-8",
        "cache-control": "public, max-age=15",
        "x-content-type-options": "nosniff",
        "content-security-policy": "default-src 'none'; img-src https://images.unsplash.com https://raw.githubusercontent.com; script-src 'unsafe-inline'; style-src 'unsafe-inline' https://cdn.jsdelivr.net; font-src https://cdn.jsdelivr.net; base-uri 'none'; frame-ancestors 'none'"
      }
    });
  } catch {
    return new Response("Preview unavailable", { status: 502 });
  }
}
async function createShopPreview(env, date, time, interactionId) {
  const { branch, request, lookup } = github(env);
  const head = () => request(`/commits/${branch}`, "GET");
  const base = await githubJson(await head(), "branch lookup");
  const current = await readProgress(await lookup(path, base.sha));
  const describe = ({ stage: stage2 }) => ({ stage: stage2, total: stages.length, next: stages[stage2]?.[0] });
  if (current.interactionId && BigInt(interactionId) <= BigInt(current.interactionId)) {
    return { ...describe(current), status: "duplicate" };
  }
  const selected = stages[current.stage];
  if (!selected) return { ...describe(current), status: "complete" };
  const stage = current.stage + 1;
  const [title, subject, summary, check] = selected;
  const logResponse = await lookup(logPath, base.sha);
  const previousLog = logResponse.status === 404 ? "# 쇼핑몰 작업 기록\n\n" : `${decodeContent((await githubJson(logResponse, "changelog lookup")).content).trimEnd()}
`;
  const log = `${previousLog}- ${date} ${time} (KST): ${summary}
`;
  const tree = await githubJson(await request("/git/trees", "POST", {
    base_tree: base.commit.tree.sha,
    tree: [
      { path, mode: "100644", type: "blob", content: renderShop(stage, interactionId) },
      { path: logPath, mode: "100644", type: "blob", content: log }
    ]
  }), "tree creation");
  const commit = await githubJson(await request("/git/commits", "POST", {
    message: `${subject}

${date} ${time} (KST) · Discord /자동기록
${summary}
확인 방법: ${check}`,
    tree: tree.sha,
    parents: [base.sha]
  }), "commit creation");
  const response = await request(`/git/refs/heads/${branch}`, "PATCH", { sha: commit.sha, force: false });
  if (!response.ok) {
    if ([409, 422].includes(response.status)) {
      const latest = await readProgress(await lookup());
      if ((await githubJson(await head(), "branch lookup")).sha !== base.sha) {
        return { ...describe(latest), status: "conflict" };
      }
    }
    throw new Error(`GitHub shop write failed (${response.status})`);
  }
  return { ...describe({ stage }), status: "updated", title, check, commitUrl: commit.html_url };
}

export { stages, renderShop, serveShopPreview, createShopPreview };
