var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });

// src/shop-polish.js
var polishStages = [
  ["\uC18C\uC7AC\uC640 \uD06C\uAE30", "feat: show product specifications", "\uC0C1\uC138 \uD654\uBA74\uC5D0 \uC0C1\uD488\uBCC4 \uC18C\uC7AC\uC640 \uD06C\uAE30\uB97C \uD45C\uC2DC\uD588\uB2E4.", "\uD1A0\uD2B8\uBC31\uC758 \uC18C\uC7AC\uC640 \uD06C\uAE30\uB97C \uD655\uC778\uD55C\uB2E4."],
  ["\uBC30\uC1A1\uACFC \uAD50\uD658 \uC548\uB0B4", "feat: add delivery and returns information", "\uC0C1\uC138 \uD654\uBA74\uC5D0\uC11C \uBC30\uC1A1\xB7\uAD50\uD658 \uC548\uB0B4\uB97C \uD3BC\uCE60 \uC218 \uC788\uAC8C \uD588\uB2E4.", "\uBC30\uC1A1\xB7\uAD50\uD658 \uC548\uB0B4\uB97C \uC5F4\uACE0 \uB2EB\uB294\uB2E4."],
  ["\uAD00\uB828 \uC0C1\uD488", "feat: recommend related catalog items", "\uC0C1\uC138 \uD654\uBA74\uC5D0\uC11C \uB2E4\uB978 \uC0C1\uD488 \uB450 \uAC1C\uB97C \uBC14\uB85C \uC5F4 \uC218 \uC788\uAC8C \uD588\uB2E4.", "\uAD00\uB828 \uC0C1\uD488\uC744 \uC120\uD0DD\uD574 \uC0C1\uC138 \uD654\uBA74\uC73C\uB85C \uC774\uB3D9\uD55C\uB2E4."],
  ["\uCD5C\uADFC \uBCF8 \uC0C1\uD488", "feat: track recently viewed products", "\uCD5C\uADFC \uBCF8 \uC0C1\uD488\uC744 \uBE0C\uB77C\uC6B0\uC800\uC5D0 \uAE30\uC5B5\uD558\uACE0 \uBAA9\uB85D\uC744 \uBE44\uC6B8 \uC218 \uC788\uAC8C \uD588\uB2E4.", "\uC0C1\uC138\uB97C \uB450 \uAC1C \uC5F4\uACE0 \uC0C1\uD488 \uBAA9\uB85D\uC5D0\uC11C \uCD5C\uADFC \uAE30\uB85D\uC744 \uBE44\uC6B4\uB2E4."],
  ["\uC0C1\uD488 \uCC1C", "feat: add product wishlist toggles", "\uC0C1\uD488\uC744 \uCC1C\uD558\uACE0 \uCC1C \uC0C1\uD0DC\uB97C \uBE0C\uB77C\uC6B0\uC800\uC5D0 \uC800\uC7A5\uD560 \uC218 \uC788\uAC8C \uD588\uB2E4.", "\uC0C1\uD488 \uC0C1\uC138\uC5D0\uC11C \uCC1C\uD55C \uB4A4 \uC0C8\uB85C\uACE0\uCE68\uD55C\uB2E4."],
  ["\uB9C8\uC774\uD398\uC774\uC9C0 \uCC1C \uBAA9\uB85D", "feat: show wishlist in demo account", "\uB9C8\uC774\uD398\uC774\uC9C0\uC5D0\uC11C \uCC1C\uD55C \uC0C1\uD488\uC744 \uC5F4\uAC70\uB098 \uBAA9\uB85D\uC5D0\uC11C \uC9C0\uC6B8 \uC218 \uC788\uAC8C \uD588\uB2E4.", "\uB85C\uADF8\uC778 \uD6C4 \uB9C8\uC774\uD398\uC774\uC9C0\uC5D0\uC11C \uCC1C\uC744 \uD55C \uAC1C \uC9C0\uC6B4\uB2E4."],
  ["\uC7A5\uBC14\uAD6C\uB2C8 \uC218\uB7C9 \uD45C\uC2DC", "feat: show cart quantity in storefront navigation", "\uC0C1\uB2E8 \uBA54\uB274\uC5D0\uC11C \uC7A5\uBC14\uAD6C\uB2C8\uC758 \uC804\uCCB4 \uC0C1\uD488 \uC218\uB97C \uBCF4\uC5EC\uC900\uB2E4.", "\uC0C1\uD488\uC744 \uB2F4\uACE0 \uC0C1\uB2E8 \uC218\uB7C9\uC774 \uBC14\uB00C\uB294\uC9C0 \uD655\uC778\uD55C\uB2E4."],
  ["\uC7A5\uBC14\uAD6C\uB2C8 \uC8FC\uBB38 \uBC84\uD2BC", "feat: guide cart to checkout", "\uC7A5\uBC14\uAD6C\uB2C8\uC5D0 \uC0C1\uD488\uC774 \uC788\uC744 \uB54C \uC8FC\uBB38\uD558\uAE30 \uBC84\uD2BC\uC744 \uD45C\uC2DC\uD55C\uB2E4.", "\uBE48 \uC7A5\uBC14\uAD6C\uB2C8\uC640 \uC0C1\uD488\uC744 \uB2F4\uC740 \uC0C1\uD0DC\uB97C \uBE44\uAD50\uD55C\uB2E4."],
  ["\uC635\uC158\uBCC4 \uC7A5\uBC14\uAD6C\uB2C8", "feat: separate cart lines by product option", "\uAC19\uC740 \uC0C1\uD488\uC758 \uB2E4\uB978 \uC635\uC158\uC744 \uC7A5\uBC14\uAD6C\uB2C8\uC640 \uC8FC\uBB38\uC11C\uC5D0\uC11C \uBCC4\uB3C4 \uD56D\uBAA9\uC73C\uB85C \uAD6C\uBD84\uD588\uB2E4.", "\uBA38\uADF8\uC758 \uD654\uC774\uD2B8\uC640 \uC544\uC774\uBCF4\uB9AC \uC635\uC158\uC744 \uAC01\uAC01 \uB2F4\uB294\uB2E4."],
  ["\uC0AD\uC81C \uCDE8\uC18C\uC640 \uC218\uB7C9 \uC548\uB0B4", "feat: undo cart removals and show quantity limits", "\uC7A5\uBC14\uAD6C\uB2C8 \uD56D\uBAA9 \uC0AD\uC81C\uB97C \uB418\uB3CC\uB9AC\uACE0 \uC218\uB7C9 \uD55C\uB3C4\uB97C \uC54C \uC218 \uC788\uAC8C \uD588\uB2E4.", "\uC0C1\uD488\uC744 \uC0AD\uC81C\uD55C \uB4A4 \uC0AD\uC81C \uCDE8\uC18C\uB97C \uB204\uB978\uB2E4."],
  ["\uBAA8\uC758 \uCFE0\uD3F0", "feat: apply sample checkout coupon", "\uC8FC\uBB38\uC11C\uC5D0 \uCCB4\uD5D8 \uCFE0\uD3F0 DEMO5\uC640 \uC798\uBABB\uB41C \uCFE0\uD3F0 \uC548\uB0B4\uB97C \uCD94\uAC00\uD588\uB2E4.", "DEMO5\uB97C \uC801\uC6A9\uD55C \uB4A4 \uD560\uC778\uC561\uC744 \uD655\uC778\uD55C\uB2E4."],
  ["\uC8FC\uBB38 \uD6C4 \uC7A5\uBC14\uAD6C\uB2C8 \uBE44\uC6B0\uAE30", "fix: reset cart after demo checkout", "\uBAA8\uC758 \uC8FC\uBB38\uC774 \uB05D\uB098\uBA74 \uAD6C\uB9E4\uD55C \uC0C1\uD488\uC744 \uC7A5\uBC14\uAD6C\uB2C8\uC5D0\uC11C \uBE44\uC6B4\uB2E4.", "\uBAA8\uC758 \uC8FC\uBB38 \uD6C4 \uC7A5\uBC14\uAD6C\uB2C8 \uC218\uB7C9\uC774 0\uC778\uC9C0 \uD655\uC778\uD55C\uB2E4."],
  ["\uC0D8\uD50C \uBC30\uC1A1\uC9C0 \uBAA9\uB85D", "feat: list demo shipping addresses", "\uB9C8\uC774\uD398\uC774\uC9C0\uC5D0\uC11C \uB450 \uAC1C\uC758 \uC0D8\uD50C \uBC30\uC1A1\uC9C0\uB97C \uD655\uC778\uD560 \uC218 \uC788\uAC8C \uD588\uB2E4.", "\uC0D8\uD50C \uB85C\uADF8\uC778 \uD6C4 \uBC30\uC1A1\uC9C0 \uBAA9\uB85D\uC744 \uC5F0\uB2E4."],
  ["\uAE30\uBCF8 \uBC30\uC1A1\uC9C0", "feat: use preferred demo shipping address", "\uC120\uD0DD\uD55C \uAE30\uBCF8 \uBC30\uC1A1\uC9C0\uB97C \uB2E4\uC74C \uC8FC\uBB38\uC11C\uC5D0\uC11C \uBD88\uB7EC\uC628\uB2E4.", "\uBD80\uC0B0\uC744 \uAE30\uBCF8\uC73C\uB85C \uC9C0\uC815\uD55C \uB4A4 \uC8FC\uBB38\uC11C\uB97C \uC5F0\uB2E4."],
  ["\uC8FC\uBB38 \uC0C1\uD0DC \uD544\uD130", "feat: filter order history by status", "\uC8FC\uBB38 \uB0B4\uC5ED\uC744 \uC811\uC218\xB7\uCDE8\uC18C \uC694\uCCAD \uC0C1\uD0DC\uB85C \uD544\uD130\uB9C1\uD560 \uC218 \uC788\uAC8C \uD588\uB2E4.", "\uC544\uC9C1 \uCDE8\uC18C \uC694\uCCAD\uC774 \uC5C6\uC73C\uBA74 \uD574\uB2F9 \uD544\uD130\uC5D0 \uBE48 \uC548\uB0B4\uAC00 \uBCF4\uC774\uB294\uC9C0 \uD655\uC778\uD55C\uB2E4."],
  ["\uBAA8\uC758 \uCDE8\uC18C \uC694\uCCAD", "feat: request demo order cancellation", "\uC8FC\uBB38 \uC0C1\uC138\uC5D0\uC11C \uBAA8\uC758 \uCDE8\uC18C\uB97C \uC694\uCCAD\uD558\uACE0 \uC0C1\uD0DC\uB97C \uD655\uC778\uD560 \uC218 \uC788\uAC8C \uD588\uB2E4.", "\uAE30\uC874 \uBAA8\uC758 \uC8FC\uBB38\uC744 \uC5F4\uC5B4 \uCDE8\uC18C \uC694\uCCAD \uD6C4 \uC0C1\uD0DC \uD544\uD130\uB97C \uD655\uC778\uD55C\uB2E4."],
  ["\uBB38\uC758 \uAC80\uC0C9\uACFC \uBD84\uB958", "feat: search and categorize saved inquiries", "\uB0B4 \uBB38\uC758\uB97C \uBD84\uB958\uD558\uACE0 \uC81C\uBAA9\uC774\uB098 \uB0B4\uC6A9\uC73C\uB85C \uAC80\uC0C9\uD560 \uC218 \uC788\uAC8C \uD588\uB2E4.", "\uBD84\uB958\uB97C \uC9C0\uC815\uD574 \uBB38\uC758\uB97C \uC800\uC7A5\uD55C \uB4A4 \uC81C\uBAA9\uC73C\uB85C \uCC3E\uB294\uB2E4."],
  ["\uAC8C\uC2DC\uD310 \uD398\uC774\uC9C0 \uC774\uB3D9", "feat: paginate notices and inquiries", "\uACF5\uC9C0\uC640 \uB0B4 \uBB38\uC758\uC5D0 \uC774\uC804\xB7\uB2E4\uC74C \uD398\uC774\uC9C0\uB97C \uCD94\uAC00\uD588\uB2E4.", "\uACF5\uC9C0\uC5D0\uC11C \uB2E4\uC74C \uD398\uC774\uC9C0\uB85C \uC774\uB3D9\uD55C \uB4A4 \uB3CC\uC544\uC628\uB2E4."],
  ["\uACF5\uD1B5 \uD478\uD130", "feat: add storefront support footer", "\uD558\uB2E8\uC5D0 \uACF5\uC9C0\xB7\uBB38\uC758\xB7\uC0C1\uD488 \uBAA9\uB85D\uC73C\uB85C \uC774\uB3D9\uD558\uB294 \uB9C1\uD06C\uB97C \uCD94\uAC00\uD588\uB2E4.", "\uD478\uD130\uC758 \uBB38\uC758 \uB9C1\uD06C\uB97C \uB20C\uB7EC \uAC8C\uC2DC\uD310\uC744 \uC5F0\uB2E4."],
  ["\uBAA8\uBC14\uC77C \uBA54\uB274", "feat: add accessible mobile navigation", "\uC881\uC740 \uD654\uBA74\uC6A9 \uBA54\uB274\uC640 Esc \uB2EB\uAE30, \uCD08\uC810 \uBCF5\uADC0\uB97C \uCD94\uAC00\uD588\uB2E4.", "\uBAA8\uBC14\uC77C \uB108\uBE44\uC5D0\uC11C \uBA54\uB274\uB97C \uC5F4\uACE0 Esc\uB85C \uB2EB\uB294\uB2E4."],
  ["\uC0C1\uD488 \uC774\uBBF8\uC9C0 \uD655\uB300", "feat: open product images in a keyboard-friendly viewer", "\uC0C1\uC138 \uC774\uBBF8\uC9C0\uB97C \uB300\uD654\uC0C1\uC790\uB85C \uD655\uB300\uD574 \uBCF4\uACE0 \uD0A4\uBCF4\uB4DC\uB85C \uB2EB\uC744 \uC218 \uC788\uAC8C \uD588\uB2E4.", "\uC774\uBBF8\uC9C0 \uC5F4\uAE30\uB97C \uB204\uB978 \uB4A4 Esc\uB85C \uB2EB\uB294\uB2E4."],
  ["\uC774\uBBF8\uC9C0 \uC9C0\uC5F0 \uB85C\uB529", "perf: defer catalog image loading", "\uC0C1\uD488 \uC0AC\uC9C4\uC758 \uD06C\uAE30\uB97C \uD655\uBCF4\uD558\uACE0 \uD654\uBA74\uC5D0 \uAC00\uAE4C\uC6CC\uC9C8 \uB54C \uBD88\uB7EC\uC624\uAC8C \uD588\uB2E4.", "\uC0C1\uD488 \uBAA9\uB85D\uC744 \uC2A4\uD06C\uB864\uD558\uBA70 \uCE74\uB4DC \uD06C\uAE30\uAC00 \uC720\uC9C0\uB418\uB294\uC9C0 \uD655\uC778\uD55C\uB2E4."],
  ["\uD3FC \uC624\uB958 \uC694\uC57D", "feat: summarize checkout validation errors", "\uC8FC\uBB38\uC11C\uC5D0 \uC785\uB825 \uC624\uB958\uB97C \uC694\uC57D\uD558\uACE0 \uCCAB \uD56D\uBAA9\uC73C\uB85C \uC774\uB3D9\uD558\uB3C4\uB85D \uD588\uB2E4.", "\uBC30\uC1A1\uC9C0\uC640 \uACB0\uC81C \uC218\uB2E8\uC774 \uBE44\uC5B4 \uC788\uB294 \uC8FC\uBB38\uC11C\uB97C \uD655\uC778\uD55C\uB2E4."],
  ["\uBAA8\uBC14\uC77C \uC8FC\uBB38 \uC694\uC57D", "style: improve checkout controls on phones", "\uC791\uC740 \uD654\uBA74\uC5D0\uC11C \uC8FC\uBB38 \uD569\uACC4\uC640 \uC644\uB8CC \uBC84\uD2BC\uC744 \uD55C\uB208\uC5D0 \uBCFC \uC218 \uC788\uAC8C \uBC30\uCE58\uD588\uB2E4.", "\uD734\uB300\uD3F0 \uB108\uBE44\uC5D0\uC11C \uC8FC\uBB38 \uD569\uACC4\uC640 \uBC84\uD2BC\uC744 \uD655\uC778\uD55C\uB2E4."],
  ["\uC0C1\uD488 \uC81C\uBAA9\uACFC \uACF5\uC720 \uC8FC\uC18C", "feat: share product detail URLs", "\uC0C1\uC138 \uD654\uBA74\uC758 \uBE0C\uB77C\uC6B0\uC800 \uC81C\uBAA9\uACFC \uACF5\uC720 \uC8FC\uC18C \uBCF5\uC0AC \uAE30\uB2A5\uC744 \uCD94\uAC00\uD588\uB2E4.", "\uC0C1\uD488 \uC8FC\uC18C\uB97C \uBCF5\uC0AC\uD574 \uC0C8 \uD0ED\uC5D0\uC11C \uAC19\uC740 \uC0C1\uD488\uC744 \uC5F0\uB2E4."],
  ["\uC798\uBABB\uB41C \uC8FC\uC18C \uBCF5\uAD6C", "feat: recover from invalid storefront links", "\uC5C6\uB294 \uC0C1\uD488\uC774\uB098 \uD654\uBA74 \uC8FC\uC18C\uC5D0\uC11C \uC0C1\uD488 \uBAA9\uB85D\uC73C\uB85C \uB3CC\uC544\uAC08 \uC218 \uC788\uAC8C \uD588\uB2E4.", "\uC8FC\uC18C \uB05D\uC5D0 #detail-99\uB97C \uBD99\uC5EC \uBCF5\uADC0 \uB9C1\uD06C\uB97C \uD655\uC778\uD55C\uB2E4."],
  ["\uC8FC\uBB38 \uD750\uB984 \uAC80\uD1A0", "fix: prevent placing a stale demo order", "\uACB0\uC81C \uD655\uC778 \uD6C4 \uC785\uB825\uAC12\uC774 \uB2EC\uB77C\uC9C4 \uACBD\uC6B0 \uB2E4\uC2DC \uD655\uC778\uD558\uAC8C \uD588\uB2E4.", "\uACB0\uC81C \uD655\uC778 \uB4A4 \uBC30\uC1A1\uC9C0\uB97C \uBC14\uAFB8\uACE0 \uC774\uC804 \uD655\uC778\uC73C\uB85C \uC8FC\uBB38\uD560 \uC218 \uC5C6\uB294\uC9C0 \uD655\uC778\uD55C\uB2E4."],
  ["\uACE0\uAC1D\uC9C0\uC6D0 \uC811\uADFC\uC131", "fix: restore focus after support navigation", "\uACF5\uC9C0\xB7\uBB38\uC758\xB7\uC774\uBCA4\uD2B8 \uB9C1\uD06C\uB97C \uC5F4 \uB54C \uD574\uB2F9 \uC81C\uBAA9\uC73C\uB85C \uD0A4\uBCF4\uB4DC \uCD08\uC810\uC744 \uC62E\uAE30\uACE0 \uD31D\uC5C5 \uB2EB\uAE30 \uC0C1\uD0DC\uB97C \uCD08\uAE30\uD654\uD588\uB2E4.", "\uD0A4\uBCF4\uB4DC\uB85C \uACF5\uC9C0\xB7\uBB38\uC758\uB97C \uC5F4\uACE0 \uC774\uBCA4\uD2B8 \uD31D\uC5C5\uC744 Esc\uB85C \uB2EB\uB294\uB2E4."]
];
var sampleAddresses = ["\uC0D8\uD50C \uC8FC\uC18C \xB7 \uC11C\uC6B8", "\uC0D8\uD50C \uC8FC\uC18C \xB7 \uBD80\uC0B0"];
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
__name(polishStyles, "polishStyles");
function detailExtras(products, index, stage) {
  const specifications = [["\uB9AC\uB128 \uD63C\uBC29", "36 \xD7 40cm"], ["\uC138\uB77C\uBBF9", "320mL"], ["\uC885\uC774", "9 \xD7 14cm"]];
  const [material, size] = specifications[index];
  return `<div class="shop-extra">
    <h3>\uC0C1\uD488 \uC815\uBCF4</h3><dl><dt>\uC18C\uC7AC</dt><dd>${material}</dd><dt>\uD06C\uAE30\xB7\uC6A9\uB7C9</dt><dd>${size}</dd></dl>
    ${stage >= 40 ? "<details><summary>\uBC30\uC1A1\xB7\uAD50\uD658 \uC548\uB0B4</summary><p>\uCCB4\uD5D8 \uC8FC\uBB38\uC5D0\uB294 \uBC30\uC1A1\uACFC \uAD50\uD658\uC774 \uBC1C\uC0DD\uD558\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.</p></details>" : ""}
    ${stage >= 41 ? "<h3>\uD568\uAED8 \uBCF4\uB294 \uC0C1\uD488</h3><ul>" + products.map((product, other) => other === index ? "" : `<li><a href="#detail-${other}">${product.name}</a></li>`).join("") + "</ul>" : ""}
    ${stage >= 43 ? `<button type="button" data-wish="${index}" aria-pressed="false">\uCC1C\uD558\uAE30</button>` : ""}
    ${stage >= 59 ? `<button type="button" data-view-image="${index}">\uD070 \uC774\uBBF8\uC9C0 \uC5F4\uAE30</button>` : ""}
    ${stage >= 63 ? '<button type="button" data-share>\uC0C1\uD488 \uC8FC\uC18C \uBCF5\uC0AC</button><p data-share-status role="status"></p>' : ""}
  </div>`;
}
__name(detailExtras, "detailExtras");
function accountExtras(stage) {
  return `
    ${stage >= 44 ? '<h3>\uCC1C\uD55C \uC0C1\uD488</h3><p id="wish-empty">\uCC1C\uD55C \uC0C1\uD488\uC774 \uC5C6\uC5B4\uC694.</p><ul id="wish-list"></ul>' : ""}
    ${stage >= 51 ? `<h3>\uCCB4\uD5D8 \uBC30\uC1A1\uC9C0</h3><ul>${sampleAddresses.map((address) => `<li>${address}</li>`).join("")}</ul>` : ""}
    ${stage >= 52 ? `<label>\uAE30\uBCF8 \uBC30\uC1A1\uC9C0 <select id="preferred-address"><option value="">\uC120\uD0DD</option>${sampleAddresses.map((address) => `<option>${address}</option>`).join("")}</select></label><p id="address-status" role="status"></p>` : ""}
  `;
}
__name(accountExtras, "accountExtras");
function polishMarkup(stage) {
  return `
    ${stage >= 57 ? '<footer class="shop-footer"><strong>\uC77C\uC0C1\uC758 \uBB3C\uAC74</strong><a href="#catalog">\uC0C1\uD488</a><a href="#notices">\uACF5\uC9C0</a><a href="#inquiries">\uBB38\uC758</a></footer>' : ""}
    ${stage >= 59 ? '<dialog id="product-viewer" aria-label="\uC0C1\uD488 \uC774\uBBF8\uC9C0"><div id="viewer-image"></div><form method="dialog"><button>\uB2EB\uAE30</button></form></dialog>' : ""}
    ${stage >= 64 ? '<section class="shop-panel" id="missing-page" aria-labelledby="missing-title"><h2 id="missing-title">\uD398\uC774\uC9C0\uB97C \uCC3E\uC744 \uC218 \uC5C6\uC5B4\uC694</h2><p><a href="#catalog">\uC0C1\uD488 \uBAA9\uB85D\uC73C\uB85C \uB3CC\uC544\uAC00\uAE30</a></p></section>' : ""}
  `;
}
__name(polishMarkup, "polishMarkup");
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
          button.nextElementSibling.textContent = "\uC0C1\uD488 \uC8FC\uC18C\uB97C \uBCF5\uC0AC\uD588\uC5B4\uC694.";
        } catch { button.nextElementSibling.textContent = location.href; }
      });
    }` : ""}
  `;
}
__name(polishScript, "polishScript");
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
        button.textContent = active ? "\uCC1C \uD574\uC81C" : "\uCC1C\uD558\uAE30";
      }
      const list = document.querySelector("#wish-list");
      if (!list) return;
      list.replaceChildren();
      document.querySelector("#wish-empty").hidden = wished.length > 0;
      for (const index of wished) {
        const row = document.createElement("li");
        const button = document.createElement("button");
        button.type = "button";
        button.textContent = "\uCC1C \uD574\uC81C";
        button.setAttribute("aria-label", products[index].name + " \uCC1C \uD574\uC81C");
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
      ${stage >= 63 ? 'document.title = product ? product.name + " \xB7 \uC77C\uC0C1\uC758 \uBB3C\uAC74" : "\uC77C\uC0C1\uC758 \uBB3C\uAC74";' : ""}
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
__name(visitScript, "visitScript");

// src/shop-demo.js
var demoStages = [
  ["\uC0C1\uD488 \uC774\uBBF8\uC9C0", "style: add catalog product imagery", "\uC0C1\uD488 \uCE74\uB4DC\uC5D0 \uC774\uBBF8\uC9C0\uC640 \uB300\uCCB4 \uD14D\uC2A4\uD2B8\uB97C \uCD94\uAC00\uD588\uB2E4.", "\uC138 \uCE74\uB4DC\uC758 \uC774\uBBF8\uC9C0\uC640 \uC815\uB82C\uC744 \uD655\uC778\uD55C\uB2E4."],
  ["\uC0C1\uD488 \uC0C1\uC138", "feat: link catalog to product details", "\uAC01 \uC0C1\uD488\uC5D0 \uBC14\uB85C \uC5F4 \uC218 \uC788\uB294 \uC0C1\uC138 \uC8FC\uC18C\uC640 \uBAA9\uB85D \uB9C1\uD06C\uB97C \uCD94\uAC00\uD588\uB2E4.", "\uC0C1\uD488 \uC774\uB984\uC744 \uB20C\uB7EC \uC124\uBA85\uC744 \uC77D\uC740 \uB4A4 \uBAA9\uB85D\uC73C\uB85C \uB3CC\uC544\uAC04\uB2E4."],
  ["\uC0C1\uC138 \uC774\uBBF8\uC9C0 \uAC24\uB7EC\uB9AC", "feat: add product detail gallery", "\uC804\uCCB4 \uC774\uBBF8\uC9C0\uC640 \uD655\uB300 \uBCF4\uAE30\uB97C \uACE0\uB97C \uC218 \uC788\uAC8C \uD588\uB2E4.", "\uC0C1\uC138 \uD654\uBA74\uC5D0\uC11C \uD655\uB300 \uBCF4\uAE30\uB97C \uC120\uD0DD\uD55C\uB2E4."],
  ["\uC0C1\uD488 \uC635\uC158", "feat: show product option availability", "\uC635\uC158 \uC120\uD0DD\uACFC \uCCB4\uD5D8\uC6A9 \uD488\uC808 \uC0C1\uD0DC\uB97C \uCD94\uAC00\uD588\uB2E4.", "\uB450 \uBC88\uC9F8 \uC635\uC158\uC744 \uACE8\uB77C \uD488\uC808 \uBB38\uAD6C\uB97C \uD655\uC778\uD55C\uB2E4."],
  ["\uC0C1\uC138\uC5D0\uC11C \uC7A5\uBC14\uAD6C\uB2C8 \uB2F4\uAE30", "feat: add detail quantity to cart", "\uC0C1\uD488 \uC0C1\uC138\uC5D0\uC11C \uC218\uB7C9\uC744 \uC120\uD0DD\uD574 \uC7A5\uBC14\uAD6C\uB2C8\uC5D0 \uB2F4\uC744 \uC218 \uC788\uAC8C \uD588\uB2E4.", "\uC0C1\uC138\uC5D0\uC11C \uC218\uB7C9 2\uAC1C\uB97C \uB2F4\uACE0 \uC7A5\uBC14\uAD6C\uB2C8\uB97C \uD655\uC778\uD55C\uB2E4."],
  ["\uCE74\uD14C\uACE0\uB9AC \uD544\uD130", "feat: filter catalog by category", "\uC0C1\uD488 \uBD84\uB958 \uD544\uD130\uC640 \uCD08\uAE30\uD654 \uBC84\uD2BC\uC744 \uCD94\uAC00\uD588\uB2E4.", "\uC8FC\uBC29\uB9CC \uC120\uD0DD\uD55C \uB4A4 \uD544\uD130\uB97C \uCD08\uAE30\uD654\uD55C\uB2E4."],
  ["\uAC00\uACA9 \uC815\uB82C", "feat: sort catalog by price", "\uB0AE\uC740 \uAC00\uACA9\xB7\uB192\uC740 \uAC00\uACA9\xB7\uAE30\uBCF8 \uC21C\uC11C \uC815\uB82C\uC744 \uCD94\uAC00\uD588\uB2E4.", "\uB192\uC740 \uAC00\uACA9\uC21C\uC744 \uC120\uD0DD\uD574 \uD1A0\uD2B8\uBC31\uC774 \uB9E8 \uC55E\uC5D0 \uC624\uB294\uC9C0 \uD655\uC778\uD55C\uB2E4."],
  ["\uC0D8\uD50C \uB85C\uADF8\uC778 \uD654\uBA74", "feat: add demo sign-in form", "\uC0D8\uD50C \uACC4\uC815 \uCF54\uB4DC \uC785\uB825\uACFC \uC77C\uCE58\uD558\uC9C0 \uC54A\uC744 \uB54C\uC758 \uC548\uB0B4\uB97C \uCD94\uAC00\uD588\uB2E4.", "\uB2E4\uB978 \uCF54\uB4DC\uB97C \uC785\uB825\uD574 \uC624\uB958 \uC548\uB0B4\uB97C \uD655\uC778\uD55C\uB2E4."],
  ["\uC0D8\uD50C \uB85C\uADF8\uC778\uACFC \uB85C\uADF8\uC544\uC6C3", "feat: enable demo account session", "\uC0D8\uD50C \uACC4\uC815\uC73C\uB85C \uB85C\uADF8\uC778\uD558\uACE0 \uBE0C\uB77C\uC6B0\uC800\uC5D0\uC11C \uB85C\uADF8\uC544\uC6C3\uD560 \uC218 \uC788\uAC8C \uD588\uB2E4.", "\uD654\uBA74\uC5D0 \uD45C\uC2DC\uB41C demo \uCF54\uB4DC\uB85C \uB85C\uADF8\uC778\uD55C \uB4A4 \uB85C\uADF8\uC544\uC6C3\uD55C\uB2E4."],
  ["\uB9C8\uC774\uD398\uC774\uC9C0", "feat: add signed-in demo account page", "\uC0D8\uD50C \uB85C\uADF8\uC778 \uC0C1\uD0DC\uC5D0\uC11C \uB9C8\uC774\uD398\uC774\uC9C0\uB97C \uC5F4 \uC218 \uC788\uAC8C \uD588\uB2E4.", "\uB85C\uADF8\uC544\uC6C3 \uC0C1\uD0DC\uC640 \uB85C\uADF8\uC778 \uC0C1\uD0DC\uC5D0\uC11C \uAC01\uAC01 \uB9C8\uC774\uD398\uC774\uC9C0\uB97C \uC5F0\uB2E4."],
  ["\uC8FC\uBB38 \uB0B4\uC5ED \uD654\uBA74", "feat: add demo order history", "\uB9C8\uC774\uD398\uC774\uC9C0\uC5D0 \uC8FC\uBB38 \uB0B4\uC5ED\uACFC \uCCAB \uC8FC\uBB38 \uC804 \uC548\uB0B4\uB97C \uCD94\uAC00\uD588\uB2E4.", "\uC0D8\uD50C \uB85C\uADF8\uC778 \uD6C4 \uC8FC\uBB38 \uB0B4\uC5ED\uC744 \uC5F0\uB2E4."],
  ["\uC8FC\uBB38\uC11C \uD654\uBA74", "feat: add cart checkout summary", "\uC8FC\uBB38\uC11C\uC5D0\uC11C \uC7A5\uBC14\uAD6C\uB2C8 \uC0C1\uD488\uACFC \uC0C1\uD488 \uAE08\uC561\uC744 \uD655\uC778\uD560 \uC218 \uC788\uAC8C \uD588\uB2E4.", "\uC0C1\uD488\uC744 \uB2F4\uC740 \uB4A4 \uC8FC\uBB38\uC11C\uC758 \uC0C1\uD488\uACFC \uC218\uB7C9\uC744 \uD655\uC778\uD55C\uB2E4."],
  ["\uC0D8\uD50C \uBC30\uC1A1\uC9C0", "feat: validate demo shipping selection", "\uBAA8\uC758 \uC8FC\uBB38\uC5D0 \uC0AC\uC6A9\uD560 \uC0D8\uD50C \uBC30\uC1A1\uC9C0 \uC120\uD0DD\uACFC \uC785\uB825 \uAC80\uC99D\uC744 \uCD94\uAC00\uD588\uB2E4.", "\uBC30\uC1A1\uC9C0\uB97C \uC120\uD0DD\uD558\uC9C0 \uC54A\uACE0 \uD655\uC778\uD55C \uB4A4 \uC0D8\uD50C \uBC30\uC1A1\uC9C0\uB97C \uACE0\uB978\uB2E4."],
  ["\uBC30\uC1A1\uBE44\uC640 \uC8FC\uBB38 \uCD1D\uC561", "feat: calculate demo shipping total", "\uBC30\uC1A1\uBE44\uC640 \uC8FC\uBB38 \uCD1D\uC561\uC744 \uD45C\uC2DC\uD558\uACE0 5\uB9CC \uC6D0 \uC774\uC0C1 \uBC30\uC1A1\uBE44\uB97C \uBA74\uC81C\uD588\uB2E4.", "\uC0C1\uD488 \uAE08\uC561\uC744 5\uB9CC \uC6D0 \uC804\uD6C4\uB85C \uBC14\uAFD4 \uBC30\uC1A1\uBE44\uB97C \uD655\uC778\uD55C\uB2E4."],
  ["\uBAA8\uC758 \uACB0\uC81C \uD655\uC778", "feat: preview demo payment method", "\uBAA8\uC758 \uACB0\uC81C \uC218\uB2E8\uC744 \uC120\uD0DD\uD558\uACE0 \uCD5C\uC885 \uAE08\uC561\uC744 \uD655\uC778\uD560 \uC218 \uC788\uAC8C \uD588\uB2E4.", "\uC0D8\uD50C \uC218\uB2E8\uACFC \uBC30\uC1A1\uC9C0\uB97C \uC120\uD0DD\uD574 \uCD5C\uC885 \uD655\uC778 \uD654\uBA74\uC744 \uC5F0\uB2E4."],
  ["\uBAA8\uC758 \uC8FC\uBB38 \uC644\uB8CC", "feat: save completed demo orders", "\uBAA8\uC758 \uC8FC\uBB38 \uBC88\uD638\uB97C \uB9CC\uB4E4\uACE0 \uC0D8\uD50C \uACC4\uC815\uC758 \uC8FC\uBB38 \uB0B4\uC5ED\uC5D0 \uC800\uC7A5\uD588\uB2E4.", "\uC0D8\uD50C \uACC4\uC815\uC73C\uB85C \uC8FC\uBB38\uD55C \uB4A4 \uB9C8\uC774\uD398\uC774\uC9C0\uC5D0\uC11C \uC8FC\uBB38 \uBC88\uD638\uB97C \uD655\uC778\uD55C\uB2E4."],
  ["\uC8FC\uBB38 \uC0C1\uC138", "feat: show demo order details", "\uC8FC\uBB38 \uB0B4\uC5ED\uC5D0\uC11C \uC0C1\uD488\uBCC4 \uC218\uB7C9\xB7\uAE08\uC561\uACFC \uBC30\uC1A1\uBE44\uB97C \uBCFC \uC218 \uC788\uAC8C \uD588\uB2E4.", "\uB9C8\uC774\uD398\uC774\uC9C0\uC5D0\uC11C \uC8FC\uBB38\uC744 \uD3BC\uCCD0 \uAE08\uC561\uC744 \uD655\uC778\uD55C\uB2E4."]
];
var mugPhoto = "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=720&q=80";
function productImage(product, index, stage) {
  if (stage < 10) return `<div class="product-icon" aria-hidden="true">${product.swatch}</div>`;
  if (index === 1) return `<img class="product-photo" src="${mugPhoto}" alt="\uBC1D\uC740 \uBC30\uACBD\uC5D0 \uB193\uC778 \uD770 \uC138\uB77C\uBBF9 \uBA38\uADF8" width="720" height="540"${stage >= 60 ? ' loading="lazy" decoding="async"' : ""}>`;
  return `<div class="product-illustration item-${index}" role="img" aria-label="${product.name} \uC81C\uD488 \uC77C\uB7EC\uC2A4\uD2B8"></div>`;
}
__name(productImage, "productImage");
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
__name(demoStyles, "demoStyles");
function catalogControls(stage) {
  if (stage < 15) return "";
  return `<div class="catalog-controls"><label for="category">\uCE74\uD14C\uACE0\uB9AC</label>
    <select id="category"><option value="">\uC804\uCCB4</option><option>\uAC00\uBC29</option><option>\uC8FC\uBC29</option><option>\uBB38\uAD6C</option></select>
    ${stage >= 16 ? '<label for="price-sort">\uC815\uB82C</label><select id="price-sort"><option value="default">\uAE30\uBCF8</option><option value="asc">\uB0AE\uC740 \uAC00\uACA9\uC21C</option><option value="desc">\uB192\uC740 \uAC00\uACA9\uC21C</option></select>' : ""}
    <button type="button" id="filter-reset">\uAC80\uC0C9 \uCD08\uAE30\uD654</button></div>`;
}
__name(catalogControls, "catalogControls");
function demoPanels(products, stage) {
  const won = new Intl.NumberFormat("ko-KR");
  const descriptions = ["\uAC00\uBCBC\uC6B4 \uC678\uCD9C\uACFC \uC7A5\uBCF4\uAE30\uC5D0 \uC5B4\uC6B8\uB9AC\uB294 \uB109\uB109\uD55C \uC9C1\uBB3C \uAC00\uBC29.", "\uB9E4\uC77C \uC0AC\uC6A9\uD558\uB294 \uC190\uC7A1\uC774 \uB2EC\uB9B0 \uC138\uB77C\uBBF9 \uCEF5.", "\uAC00\uBC29\uC5D0 \uB123\uC5B4 \uB2E4\uB2C8\uAE30 \uC88B\uC740 \uC791\uC740 \uBB34\uC120 \uB178\uD2B8."];
  const options = [["\uB0B4\uCD94\uB7F4", "\uCC28\uCF5C"], ["\uD654\uC774\uD2B8", "\uC138\uC774\uC9C0"], ["\uD3EC\uB808\uC2A4\uD2B8", "\uC0CC\uB4DC"]];
  const alternate = ["\uC624\uD2B8", "\uC544\uC774\uBCF4\uB9AC", "\uC624\uD504\uD654\uC774\uD2B8"];
  return `
    ${stage >= 11 ? products.map((product, index) => `<section class="shop-panel" id="detail-${index}" aria-labelledby="detail-title-${index}">
      <a href="#catalog">\uC0C1\uD488 \uBAA9\uB85D</a><div class="detail-grid">
      <div><div class="detail-image">${productImage(product, index, stage)}</div>
      ${stage >= 12 ? '<button type="button" data-zoom-image aria-pressed="false">\uD655\uB300 \uBCF4\uAE30</button>' : ""}</div>
      <div><h2 id="detail-title-${index}">${product.name}</h2><p>${descriptions[index]}</p><p>${won.format(product.price)}\uC6D0</p>
      ${stage >= 13 ? `<p>${options[index][0]} \uC7AC\uACE0 \uC788\uC74C</p><label>\uC635\uC158 <select data-option><option value="available">${options[index][0]}</option><option value="sold-out">${options[index][1]} (\uD488\uC808)</option>${stage >= 47 ? `<option value="alternate">${alternate[index]}</option>` : ""}</select></label><p data-stock role="status"></p>` : ""}
      ${stage >= 14 ? `<form data-add-detail="${index}"><label>\uC218\uB7C9 <input name="quantity" type="number" min="1" max="99" value="1" required></label><button>\uC7A5\uBC14\uAD6C\uB2C8\uC5D0 \uB2F4\uAE30</button><p data-added role="status"></p><a href="#cart-title">\uC7A5\uBC14\uAD6C\uB2C8 \uBCF4\uAE30</a></form>` : ""}
      ${stage >= 39 ? detailExtras(products, index, stage) : ""}
      </div></div></section>`).join("") : ""}
    ${stage >= 17 ? `<section class="shop-panel" id="login" aria-labelledby="login-title"><h2 id="login-title">\uC0D8\uD50C \uB85C\uADF8\uC778</h2>
      <p>\uCCB4\uD5D8 \uCF54\uB4DC <strong>demo</strong></p><form id="demo-login">
      <label>\uCCB4\uD5D8 \uCF54\uB4DC <input name="code" required autocomplete="off"></label><button>\uD655\uC778</button><p id="login-status" role="status"></p></form>
      ${stage >= 18 ? '<button type="button" id="logout" hidden>\uB85C\uADF8\uC544\uC6C3</button>' : ""}</section>` : ""}
    ${stage >= 19 ? `<section class="shop-panel" id="account" aria-labelledby="account-title"><h2 id="account-title">\uB9C8\uC774\uD398\uC774\uC9C0</h2>
      <p id="account-signed-out"><a href="#login">\uC0D8\uD50C \uB85C\uADF8\uC778</a> \uD6C4 \uC774\uC6A9\uD560 \uC218 \uC788\uC5B4\uC694.</p>
      <div id="account-signed-in" hidden><p>\uC0D8\uD50C \uACE0\uAC1D\uB2D8, \uBC18\uAC00\uC6CC\uC694.</p>
      ${stage >= 20 ? "<h3>\uCCB4\uD5D8 \uC8FC\uBB38 \uB0B4\uC5ED</h3>" + (stage >= 53 ? '<label>\uC8FC\uBB38 \uC0C1\uD0DC <select id="order-filter"><option value="">\uC804\uCCB4</option><option value="placed">\uC811\uC218</option><option value="cancel-requested">\uCDE8\uC18C \uC694\uCCAD</option></select></label>' : "") + '<p id="order-empty">\uC544\uC9C1 \uCCB4\uD5D8 \uC8FC\uBB38\uC774 \uC5C6\uC5B4\uC694.</p><ul id="order-history"></ul>' : ""}
      ${accountExtras(stage)}</div></section>` : ""}
    ${stage >= 21 ? `<section class="shop-panel" id="checkout" aria-labelledby="checkout-title"><h2 id="checkout-title">\uC8FC\uBB38\uC11C</h2>
      <a href="#cart-title">\uC7A5\uBC14\uAD6C\uB2C8 \uB3CC\uC544\uAC00\uAE30</a><ul id="checkout-items"></ul><p id="checkout-subtotal"></p>
      <p id="checkout-shipping"></p><p id="checkout-total"></p>
      ${stage >= 49 ? '<label for="coupon-code">\uCCB4\uD5D8 \uCFE0\uD3F0</label> <input id="coupon-code" placeholder="DEMO5" autocomplete="off"> <button id="apply-coupon" type="button">\uC801\uC6A9</button><p id="coupon-status" role="status"></p>' : ""}
      ${stage >= 22 ? `<form id="checkout-form"><label>\uCCB4\uD5D8 \uBC30\uC1A1\uC9C0 <select name="address" required><option value="">\uC120\uD0DD</option>${sampleAddresses.map((address) => `<option>${address}</option>`).join("")}</select></label>
      ${stage >= 24 ? '<label>\uBAA8\uC758 \uACB0\uC81C \uC218\uB2E8 <select name="method" required><option value="">\uC120\uD0DD</option><option>\uC0D8\uD50C \uCE74\uB4DC</option><option>\uBAA8\uC758 \uACC4\uC88C\uC774\uCCB4</option></select></label>' : ""}
      ${stage >= 61 ? '<div id="checkout-errors" role="alert" hidden></div>' : ""}
      <button>\uC8FC\uBB38 \uD655\uC778</button><p id="checkout-message" role="status"></p>
      ${stage >= 25 ? '<button id="place-order" type="button" hidden>\uBAA8\uC758 \uC8FC\uBB38 \uC644\uB8CC</button>' : ""}</form>` : ""}
      </section>` : ""}
  `;
}
__name(demoPanels, "demoPanels");
function demoScript(stage) {
  if (stage < 11) return "";
  return `
    for (const button of document.querySelectorAll("[data-zoom-image]")) {
      button.addEventListener("click", () => {
        const active = button.previousElementSibling.toggleAttribute("data-zoom");
        button.setAttribute("aria-pressed", String(active));
        button.textContent = active ? "\uC804\uCCB4 \uBCF4\uAE30" : "\uD655\uB300 \uBCF4\uAE30";
      });
    }
    for (const option of document.querySelectorAll("[data-option]")) {
      const panel = option.closest(".shop-panel");
      option.addEventListener("change", () => {
        const soldOut = option.value === "sold-out";
        panel.querySelector("[data-stock]").textContent = soldOut ? "\uC120\uD0DD\uD55C \uC635\uC158\uC740 \uD488\uC808\uC785\uB2C8\uB2E4." : "\uAD6C\uB9E4 \uAC00\uB2A5\uD55C \uC635\uC158\uC785\uB2C8\uB2E4.";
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
        form.querySelector("[data-added]").textContent = added ? added + "\uAC1C\uB97C \uB2F4\uC558\uC2B5\uB2C8\uB2E4." : "\uC774 \uC0C1\uD488\uC740 \uCD5C\uB300 99\uAC1C\uAE4C\uC9C0 \uB2F4\uC744 \uC218 \uC788\uC2B5\uB2C8\uB2E4.";
      });
    }
    ${stage >= 17 ? accountScript(stage) : ""}
  `;
}
__name(demoScript, "demoScript");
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
      loginStatus.textContent = signedIn ? "\uC0D8\uD50C \uACE0\uAC1D\uC73C\uB85C \uB85C\uADF8\uC778\uD588\uC2B5\uB2C8\uB2E4." : "";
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
      empty.textContent = orderFilter?.value ? "\uD574\uB2F9 \uC0C1\uD0DC\uC758 \uC8FC\uBB38\uC774 \uC5C6\uC5B4\uC694." : "\uC544\uC9C1 \uCCB4\uD5D8 \uC8FC\uBB38\uC774 \uC5C6\uC5B4\uC694.";
      for (const order of displayed) {
        const item = document.createElement("li");
        item.textContent = order.id + " \xB7 " + won.format(order.total) + "\uC6D0" + (${stage >= 53} ? " \xB7 " + (order.status === "cancel-requested" ? "\uCDE8\uC18C \uC694\uCCAD" : "\uC811\uC218") : "");
        if (${stage >= 26}) {
          const details = document.createElement("details");
          const summary = document.createElement("summary");
          summary.textContent = "\uC8FC\uBB38 \uC0C1\uC138";
          details.append(summary);
          for (const line of order.lines) {
            const text = document.createElement("p");
            text.textContent = line.name + " \xD7 " + line.quantity + " \xB7 " + won.format(line.amount) + "\uC6D0";
            details.append(text);
          }
          const shipping = document.createElement("p");
          shipping.textContent = order.address + " \xB7 \uBC30\uC1A1\uBE44 " + won.format(order.shipping) + "\uC6D0 \xB7 " + order.method;
          details.append(shipping);
          if (${stage >= 54} && order.status !== "cancel-requested") {
            const cancel = document.createElement("button");
            cancel.type = "button";
            cancel.textContent = "\uBAA8\uC758 \uCDE8\uC18C \uC694\uCCAD";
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
        loginStatus.textContent = "\uCCB4\uD5D8 \uCF54\uB4DC demo\uB97C \uC785\uB825\uD574 \uC8FC\uC138\uC694.";
        return;
      }
      if (${stage >= 18}) {
        signedIn = true;
        saveDemo(signedKey, true);
        login.reset();
        renderAccount();
        window.dispatchEvent(new Event("shop-account-change"));
      } else {
        loginStatus.textContent = "\uCCB4\uD5D8 \uCF54\uB4DC\uAC00 \uD655\uC778\uB410\uC5B4\uC694. \uB2E4\uC74C \uB85C\uADF8\uC778 \uB2E8\uACC4\uC5D0\uC11C \uACC4\uC815\uC774 \uC5F4\uB9BD\uB2C8\uB2E4.";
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
__name(accountScript, "accountScript");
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
        item.textContent = line.name + " \xD7 " + line.quantity;
        list.append(item);
      }
      document.querySelector("#checkout-subtotal").textContent = order.lines.length ? "\uC0C1\uD488 \uAE08\uC561 " + won.format(order.subtotal) + "\uC6D0" : "\uC7A5\uBC14\uAD6C\uB2C8\uC5D0 \uC0C1\uD488\uC744 \uB2F4\uC544 \uC8FC\uC138\uC694.";
      if (${stage >= 23}) {
        document.querySelector("#checkout-shipping").textContent = "\uBC30\uC1A1\uBE44 " + won.format(order.shipping) + "\uC6D0";
        document.querySelector("#checkout-total").textContent = "\uC8FC\uBB38 \uD569\uACC4 " + won.format(order.total) + "\uC6D0" + (order.discount ? " \xB7 \uD560\uC778 " + won.format(order.discount) + "\uC6D0" : "");
      }
    }
    document.querySelector("#apply-coupon")?.addEventListener("click", () => {
      couponApplied = coupons.value.trim().toUpperCase() === "DEMO5";
      document.querySelector("#coupon-status").textContent = couponApplied ? "\uCCB4\uD5D8 \uCFE0\uD3F0\uC744 \uC801\uC6A9\uD588\uC5B4\uC694." : "\uCFE0\uD3F0\uC744 \uC0AC\uC6A9\uD560 \uC218 \uC5C6\uC5B4\uC694.";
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
        document.querySelector("#address-status").textContent = selected ? "\uAE30\uBCF8 \uBC30\uC1A1\uC9C0\uB97C \uC800\uC7A5\uD588\uC5B4\uC694." : "\uAE30\uBCF8 \uBC30\uC1A1\uC9C0\uB97C \uC9C0\uC6E0\uC5B4\uC694.";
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
        errors.textContent = invalid.map(field => field.name === "address" ? "\uCCB4\uD5D8 \uBC30\uC1A1\uC9C0\uB97C \uC120\uD0DD\uD558\uC138\uC694." : "\uBAA8\uC758 \uACB0\uC81C \uC218\uB2E8\uC744 \uC120\uD0DD\uD558\uC138\uC694.").join(" ");
        if (invalid.length) { invalid[0].focus(); return; }
      }
      if (!order.lines.length) { checkoutMessage.textContent = "\uC7A5\uBC14\uAD6C\uB2C8\uC5D0 \uC0C1\uD488\uC744 \uB2F4\uC544 \uC8FC\uC138\uC694."; return; }
      if (!signedIn && orderButton) { checkoutMessage.textContent = "\uC0C1\uB2E8\uC758 \uC0D8\uD50C \uB85C\uADF8\uC778\uBD80\uD130 \uC644\uB8CC\uD574 \uC8FC\uC138\uC694."; return; }
      confirmed = { ...order, address: checkout.elements.address.value, method: checkout.elements.method?.value ?? "" };
      checkoutMessage.textContent = confirmed.address + " \xB7 " + won.format(order.total) + "\uC6D0" + (confirmed.method ? " \xB7 " + confirmed.method : "");
      if (orderButton) orderButton.hidden = false;
    });
    orderButton?.addEventListener("click", () => {
      if (!confirmed || !signedIn) return;
      if (${stage >= 65} && (confirmed.address !== checkout.elements.address.value || confirmed.method !== checkout.elements.method.value)) {
        resetConfirmation();
        checkoutMessage.textContent = "\uC785\uB825\uAC12\uC774 \uBCC0\uACBD\uB410\uC5B4\uC694. \uC8FC\uBB38 \uD655\uC778\uBD80\uD130 \uB2E4\uC2DC \uC9C4\uD589\uD574 \uC8FC\uC138\uC694.";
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
      checkoutMessage.textContent = "\uBAA8\uC758 \uC8FC\uBB38 \uC644\uB8CC \xB7 " + order.id;
    });
    renderCheckout();
  `;
}
__name(checkoutScript, "checkoutScript");

// src/shop-support.js
var supportStages = [
  ["\uACF5\uC9C0 \uBAA9\uB85D", "feat: list storefront announcements", "\uACF5\uC9C0 \uC81C\uBAA9\uACFC \uAC8C\uC2DC\uC77C\uC744 \uD45C\uC2DC\uD588\uB2E4.", "\uACF5\uC9C0 \uBA54\uB274\uB97C \uC5F4\uACE0 \uAC8C\uC2DC\uC77C\uC744 \uD655\uC778\uD55C\uB2E4."],
  ["\uACF5\uC9C0 \uC0C1\uC138", "feat: show announcement details", "\uACF5\uC9C0 \uBCF8\uBB38\uACFC \uBAA9\uB85D\uC73C\uB85C \uC774\uB3D9\uD558\uB294 \uB9C1\uD06C\uB97C \uCD94\uAC00\uD588\uB2E4.", "\uACF5\uC9C0 \uC81C\uBAA9\uC744 \uC120\uD0DD\uD558\uACE0 \uBAA9\uB85D\uC73C\uB85C \uB3CC\uC544\uAC04\uB2E4."],
  ["\uACF5\uC9C0 \uAC80\uC0C9\uACFC \uACE0\uC815", "feat: pin and search announcements", "\uACE0\uC815 \uACF5\uC9C0\uB97C \uBA3C\uC800 \uD45C\uC2DC\uD558\uACE0 \uC81C\uBAA9\uC744 \uAC80\uC0C9\uD560 \uC218 \uC788\uAC8C \uD588\uB2E4.", "\u2018\uBC30\uC1A1\u2019\uC744 \uAC80\uC0C9\uD558\uACE0 \uACE0\uC815 \uD45C\uC2DC\uB97C \uD655\uC778\uD55C\uB2E4."],
  ["\uACF5\uAC1C \uBB38\uC758", "feat: show sample public inquiries", "\uC0D8\uD50C \uACF5\uAC1C \uBB38\uC758\uC640 \uB2F5\uBCC0\uC744 \uC5F4\uC5B4 \uBCFC \uC218 \uC788\uAC8C \uD588\uB2E4.", "\uBB38\uC758 \uAC8C\uC2DC\uD310\uC758 \uBC30\uC1A1 \uBB38\uC758\uB97C \uD3BC\uCE5C\uB2E4."],
  ["\uBB38\uC758 \uC791\uC131 \uD654\uBA74", "feat: add inquiry form validation", "\uC81C\uBAA9\uACFC \uBCF8\uBB38\uC5D0 \uD544\uC218 \uC785\uB825\uACFC \uAE38\uC774 \uAC80\uC99D\uC744 \uCD94\uAC00\uD588\uB2E4.", "\uC81C\uBAA9 \uB610\uB294 \uBCF8\uBB38\uC744 \uBE44\uC6B0\uACE0 \uD655\uC778 \uBC84\uD2BC\uC744 \uB204\uB978\uB2E4."],
  ["\uB0B4 \uBB38\uC758 \uC800\uC7A5", "feat: save inquiries to the demo account", "\uC0D8\uD50C \uACC4\uC815\uC73C\uB85C \uBB38\uC758\uB97C \uC800\uC7A5\uD558\uACE0 \uC811\uC218 \uC0C1\uD0DC\uB97C \uD45C\uC2DC\uD55C\uB2E4.", "\uC0D8\uD50C \uB85C\uADF8\uC778 \uD6C4 \uBB38\uC758\uB97C \uC81C\uCD9C\uD558\uACE0 \uBAA9\uB85D\uC744 \uD655\uC778\uD55C\uB2E4."],
  ["\uB0B4 \uBB38\uC758 \uC0C1\uC138", "feat: show saved inquiry details", "\uB0B4 \uBB38\uC758\uB97C \uD3BC\uCE58\uBA74 \uC791\uC131\uD55C \uBCF8\uBB38\uACFC \uB2F5\uBCC0 \uC0C1\uD0DC\uAC00 \uD45C\uC2DC\uB41C\uB2E4.", "\uBB38\uC758 \uC81C\uBAA9\uC744 \uD3BC\uCCD0 \uBCF8\uBB38\uC744 \uD655\uC778\uD55C\uB2E4."],
  ["\uC6B4\uC601\uC790 \uB2F5\uBCC0 \uCCB4\uD5D8", "feat: let the demo operator answer inquiries", "\uC6B4\uC601\uC790 \uCCB4\uD5D8\uC744 \uCF1C\uBA74 \uBB38\uC758\uC5D0 \uC0D8\uD50C \uB2F5\uBCC0\uC744 \uB2EC\uACE0 \uC0C1\uD0DC\uB97C \uBC14\uAFC0 \uC218 \uC788\uB2E4.", "\uC6B4\uC601\uC790 \uCCB4\uD5D8\uC744 \uCF1C\uACE0 \uBB38\uC758 \uB2F5\uBCC0\uC744 \uC800\uC7A5\uD55C\uB2E4."],
  ["\uC774\uBCA4\uD2B8 \uD31D\uC5C5", "feat: show storefront event dialog", "\uBC29\uBB38 \uC2DC \uC774\uBCA4\uD2B8 \uD31D\uC5C5\uACFC \uC548\uB0B4 \uB9C1\uD06C\uB97C \uCD94\uAC00\uD588\uB2E4.", "\uD654\uBA74\uC744 \uC5F4\uC5B4 \uD31D\uC5C5\uC5D0\uC11C \uD589\uC0AC \uC548\uB0B4\uB85C \uC774\uB3D9\uD55C\uB2E4."],
  ["\uC774\uBCA4\uD2B8 \uC624\uB298 \uD558\uB8E8 \uB2EB\uAE30", "feat: remember event dismissals for today", "\uD55C\uAD6D \uC2DC\uAC04 \uAE30\uC900\uC73C\uB85C \uC774\uBCA4\uD2B8 \uD31D\uC5C5\uC744 \uD558\uB8E8 \uB3D9\uC548 \uC228\uAE38 \uC218 \uC788\uAC8C \uD588\uB2E4.", "\uC624\uB298 \uD558\uB8E8 \uB2EB\uAE30\uB97C \uB204\uB978 \uB4A4 \uC0C8\uB85C\uACE0\uCE68\uD55C\uB2E4."],
  ["\uC774\uBCA4\uD2B8 \uC9C4\uD589 \uC0C1\uD0DC", "feat: show scheduled event status", "\uC774\uBCA4\uD2B8 \uAE30\uAC04\uC5D0 \uB9DE\uCDB0 \uC608\uC815\xB7\uC9C4\uD589\xB7\uC885\uB8CC \uC0C1\uD0DC\uB97C \uD45C\uC2DC\uD588\uB2E4.", "\uC774\uBCA4\uD2B8 \uC548\uB0B4\uC5D0\uC11C \uAE30\uAC04\uACFC \uD604\uC7AC \uC0C1\uD0DC\uB97C \uD655\uC778\uD55C\uB2E4."],
  ["\uD648 \uBC30\uB108 \uC804\uD658", "feat: add manual storefront banner navigation", "\uD648\uC5D0\uC11C \uBE0C\uB79C\uB4DC \uBC30\uB108\uC640 \uD589\uC0AC \uBC30\uB108\uB97C \uC9C1\uC811 \uC804\uD658\uD560 \uC218 \uC788\uAC8C \uD588\uB2E4.", "\uC774\uC804\xB7\uB2E4\uC74C \uBC84\uD2BC\uC73C\uB85C \uB450 \uBC30\uB108 \uC0AC\uC774\uB97C \uC774\uB3D9\uD55C\uB2E4."]
];
var notices = [
  { title: "\uC5F0\uB9D0 \uBC30\uC1A1 \uC77C\uC815", date: "2026-12-03", text: "\uCCB4\uD5D8 \uC0C1\uD488\uC758 \uC5F0\uB9D0 \uBC30\uC1A1 \uC77C\uC815\uC744 \uD655\uC778\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4. \uBAA8\uC758 \uC8FC\uBB38\uC5D0\uB294 \uBC30\uC1A1\uC774 \uBC1C\uC0DD\uD558\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.", pinned: true },
  { title: "\uC0C1\uD488 \uAD50\uD658 \uC548\uB0B4", date: "2026-12-01", text: "\uC2E4\uC81C \uC8FC\uBB38 \uC804 \uC0C1\uD488 \uC0C1\uC138\uC758 \uC635\uC158\uACFC \uBC30\uC1A1 \uC548\uB0B4\uB97C \uD655\uC778\uD574 \uC8FC\uC138\uC694.", pinned: false }
];
function pageControls(name, label) {
  return `<nav aria-label="${label}"><button type="button" id="${name}-previous">\uC774\uC804</button>
    <span id="${name}-page" aria-live="polite"></span><button type="button" id="${name}-next">\uB2E4\uC74C</button></nav>`;
}
__name(pageControls, "pageControls");
function supportPanels(stage) {
  return `
    <section class="shop-panel" id="notices" aria-labelledby="notice-title">
      <h2 id="notice-title">\uACF5\uC9C0\uC0AC\uD56D</h2>
      ${stage >= 29 ? '<label>\uACF5\uC9C0 \uAC80\uC0C9 <input id="notice-search" type="search"></label><p id="notice-empty" role="status" hidden>\uD574\uB2F9\uD558\uB294 \uACF5\uC9C0\uAC00 \uC5C6\uC5B4\uC694.</p>' : ""}
      <ul id="notice-list">${notices.map((notice, index) => `<li>${stage >= 29 && notice.pinned ? "<small>\uACE0\uC815</small> " : ""}
        ${stage >= 28 ? `<a href="#notice-${index}">${notice.title}</a>` : notice.title}
        <p><time datetime="${notice.date}">${notice.date}</time></p></li>`).join("")}</ul>
      ${stage >= 56 ? pageControls("notice", "\uACF5\uC9C0 \uD398\uC774\uC9C0") : ""}
    </section>
    ${stage >= 28 ? notices.map((notice, index) => `<article class="shop-panel" id="notice-${index}">
      <a href="#notices">\uACF5\uC9C0 \uBAA9\uB85D</a><h2>${notice.title}</h2><p>${notice.text}</p></article>`).join("") : ""}
    ${stage >= 30 ? `<section class="shop-panel" id="inquiries" aria-labelledby="inquiry-title"><h2 id="inquiry-title">\uBB38\uC758 \uAC8C\uC2DC\uD310</h2>
      <details><summary>\uBC30\uC1A1\uC740 \uBA70\uCE60 \uAC78\uB9AC\uB098\uC694?</summary><p>\uCCB4\uD5D8 \uC8FC\uBB38\uC740 \uACB0\uC81C\uC640 \uBC30\uC1A1\uC774 \uC9C4\uD589\uB418\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.</p></details>
      ${stage >= 31 ? '<h3>\uBB38\uC758 \uC791\uC131</h3><form id="inquiry-form"><label>\uC81C\uBAA9 <input name="subject" maxlength="60" required></label>' + (stage >= 55 ? '<label>\uBD84\uB958 <select name="category"><option>\uC0C1\uD488</option><option>\uBC30\uC1A1</option><option>\uAE30\uD0C0</option></select></label>' : "") + '<label>\uB0B4\uC6A9 <textarea name="message" minlength="5" maxlength="500" required></textarea></label><button>\uD655\uC778</button><p id="inquiry-status" role="status"></p></form>' : ""}
      ${stage >= 32 ? "<h3>\uB0B4 \uBB38\uC758</h3>" + (stage >= 55 ? '<label>\uB0B4 \uBB38\uC758 \uAC80\uC0C9 <input id="inquiry-search" type="search"></label>' : "") + '<p id="inquiries-empty">\uC800\uC7A5\uB41C \uBB38\uC758\uAC00 \uC5C6\uC5B4\uC694.</p><ul id="inquiry-list"></ul>' : ""}
      ${stage >= 56 ? pageControls("inquiry", "\uB0B4 \uBB38\uC758 \uD398\uC774\uC9C0") : ""}
      ${stage >= 34 ? '<button type="button" id="operator-mode" hidden aria-pressed="false">\uC6B4\uC601\uC790 \uCCB4\uD5D8</button>' : ""}
      </section>` : ""}
    ${stage >= 35 ? `<section class="shop-panel" id="events" aria-labelledby="events-title"><h2 id="events-title">\uACA8\uC6B8\uC758 \uC77C\uC0C1</h2>
      <p>\uB530\uB73B\uD55C \uD55C \uC794\uACFC \uD568\uAED8 \uC4F0\uB294 \uACA8\uC6B8 \uC0DD\uD65C\uC6A9\uD488\uC744 \uBAA8\uC558\uC5B4\uC694.</p>
      ${stage >= 37 ? '<p id="event-dates"></p><p id="event-status"></p>' : ""}<a href="#catalog">\uC0C1\uD488 \uB458\uB7EC\uBCF4\uAE30</a></section>
      <dialog id="event-dialog" aria-labelledby="event-dialog-title"><h2 id="event-dialog-title">\uACA8\uC6B8\uC758 \uC77C\uC0C1</h2>
      <p>\uACA8\uC6B8 \uC0DD\uD65C\uC6A9\uD488\uC744 \uB9CC\uB098\uBCF4\uC138\uC694.</p><a id="event-link" href="#events">\uD589\uC0AC \uC548\uB0B4</a>
      <form method="dialog"><button>\uB2EB\uAE30</button>
      ${stage >= 36 ? '<button value="today">\uC624\uB298 \uD558\uB8E8 \uB2EB\uAE30</button>' : ""}</form></dialog>` : ""}
  `;
}
__name(supportPanels, "supportPanels");
function supportScript(stage) {
  return `
    ${stage >= 56 ? pagingScript() : ""}
    const noticeSearch = document.querySelector("#notice-search");
    const noticePager = ${stage >= 56 ? 'pager("notice", 1, renderNotices)' : "null"};
    function renderNotices() {
      if (!noticeSearch) return;
      const search = noticeSearch.value.trim();
      const notices = [...document.querySelectorAll("#notice-list li")];
      const matches = notices.filter(notice => notice.textContent.includes(search));
      const visible = noticePager ? noticePager.slice(matches) : matches;
      for (const notice of notices) notice.hidden = !visible.includes(notice);
      document.querySelector("#notice-empty").hidden = matches.length > 0;
    }
    noticeSearch?.addEventListener("input", () => {
      noticePager?.reset();
      renderNotices();
    });
    renderNotices();
    ${stage >= 31 ? inquiryScript(stage) : ""}
    ${stage >= 35 ? eventScript(stage) : ""}
  `;
}
__name(supportScript, "supportScript");
function pagingScript() {
  return `
    function pager(name, size, render) {
      let current = 0;
      const previous = document.querySelector("#" + name + "-previous");
      const next = document.querySelector("#" + name + "-next");
      const label = document.querySelector("#" + name + "-page");
      previous.addEventListener("click", () => { current--; render(); });
      next.addEventListener("click", () => { current++; render(); });
      return {
        reset() { current = 0; },
        slice(list) {
          const pages = Math.max(1, Math.ceil(list.length / size));
          current = Math.min(pages - 1, Math.max(0, current));
          previous.disabled = current === 0;
          next.disabled = current + 1 === pages;
          label.textContent = (current + 1) + " / " + pages;
          return list.slice(current * size, (current + 1) * size);
        },
      };
    }`;
}
__name(pagingScript, "pagingScript");
function inquiryScript(stage) {
  return `
    const inquiryForm = document.querySelector("#inquiry-form");
    const inquiryStatus = document.querySelector("#inquiry-status");
    const inquiryList = document.querySelector("#inquiry-list");
    const operatorButton = document.querySelector("#operator-mode");
    const inquirySearch = document.querySelector("#inquiry-search");
    const inquiryPager = ${stage >= 56 ? 'pager("inquiry", 3, renderInquiries)' : "null"};
    const inquiryKey = "daily-dev-log:shop-demo-inquiries";
    let inquiries = loadDemo(inquiryKey, []);
    if (!Array.isArray(inquiries)) inquiries = [];
    let operatorMode = false;
    function renderInquiries() {
      if (!inquiryList) return;
      if (!signedIn) operatorMode = false;
      if (operatorButton) {
        operatorButton.hidden = !signedIn;
        operatorButton.setAttribute("aria-pressed", String(operatorMode));
      }
      inquiryList.replaceChildren();
      const query = inquirySearch?.value.trim().toLowerCase();
      const matches = signedIn ? inquiries.filter(inquiry => !query ||
        [inquiry.subject, inquiry.message, inquiry.category].some(value => value?.toLowerCase().includes(query))) : [];
      const visible = inquiryPager ? inquiryPager.slice(matches) : matches;
      const empty = document.querySelector("#inquiries-empty");
      empty.hidden = matches.length > 0;
      empty.textContent = signedIn ? (query ? "\uAC80\uC0C9 \uACB0\uACFC\uAC00 \uC5C6\uC5B4\uC694." : "\uC800\uC7A5\uB41C \uBB38\uC758\uAC00 \uC5C6\uC5B4\uC694.") : "\uC0D8\uD50C \uB85C\uADF8\uC778 \uD6C4 \uB0B4 \uBB38\uC758\uAC00 \uD45C\uC2DC\uB429\uB2C8\uB2E4.";
      if (!signedIn) return;
      for (const inquiry of visible) {
        const item = document.createElement("li");
        const title = (inquiry.category ? "[" + inquiry.category + "] " : "") + inquiry.subject + " \xB7 " + (inquiry.answer ? "\uB2F5\uBCC0 \uC644\uB8CC" : "\uC811\uC218\uB428");
        if (${stage >= 33}) {
          const details = document.createElement("details");
          const summary = document.createElement("summary");
          summary.textContent = title;
          const message = document.createElement("p");
          message.textContent = inquiry.message;
          const answer = document.createElement("p");
          answer.textContent = inquiry.answer || "\uC544\uC9C1 \uB2F5\uBCC0\uC774 \uC5C6\uC2B5\uB2C8\uB2E4.";
          details.append(summary, message, answer);
          if (operatorMode) {
            const button = document.createElement("button");
            button.textContent = "\uC0D8\uD50C \uB2F5\uBCC0 \uB2EC\uAE30";
            button.addEventListener("click", () => {
              inquiry.answer = "\uBB38\uC758\uAC00 \uC811\uC218\uB418\uC5C8\uC2B5\uB2C8\uB2E4. \uCCB4\uD5D8 \uC8FC\uBB38\uC740 \uACB0\uC81C \uBC0F \uBC30\uC1A1\uC774 \uC9C4\uD589\uB418\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.";
              saveDemo(inquiryKey, inquiries);
              renderInquiries();
            });
            details.append(button);
          }
          item.append(details);
        } else item.textContent = title;
        inquiryList.append(item);
      }
    }
    operatorButton?.addEventListener("click", () => {
      if (!signedIn) return;
      operatorMode = !operatorMode;
      renderInquiries();
    });
    inquiryForm.addEventListener("submit", event => {
      event.preventDefault();
      const subject = inquiryForm.elements.subject.value.trim();
      const message = inquiryForm.elements.message.value.trim();
      if (!subject || message.length < 5) { inquiryStatus.textContent = "\uC81C\uBAA9\uACFC 5\uC790 \uC774\uC0C1\uC758 \uB0B4\uC6A9\uC744 \uC785\uB825\uD574 \uC8FC\uC138\uC694."; return; }
      if (!inquiryList) { inquiryStatus.textContent = "\uC785\uB825 \uB0B4\uC6A9\uC744 \uD655\uC778\uD588\uC2B5\uB2C8\uB2E4. \uBB38\uC758 \uC800\uC7A5\uC740 \uB2E4\uC74C \uB2E8\uACC4\uC5D0\uC11C \uC774\uC6A9\uD560 \uC218 \uC788\uC5B4\uC694."; return; }
      if (!signedIn) { inquiryStatus.textContent = "\uC0D8\uD50C \uB85C\uADF8\uC778\uBD80\uD130 \uC644\uB8CC\uD574 \uC8FC\uC138\uC694."; return; }
      inquiries.unshift({ subject, message, category: inquiryForm.elements.category?.value });
      saveDemo(inquiryKey, inquiries);
      inquiryForm.reset();
      inquiryStatus.textContent = "\uCCB4\uD5D8 \uBB38\uC758\uAC00 \uC811\uC218\uB410\uC5B4\uC694.";
      if (inquirySearch) inquirySearch.value = "";
      inquiryPager?.reset();
      renderInquiries();
    });
    inquirySearch?.addEventListener("input", () => {
      inquiryPager?.reset();
      renderInquiries();
    });
    window.addEventListener("shop-account-change", renderInquiries);
    renderInquiries();
  `;
}
__name(inquiryScript, "inquiryScript");
function eventScript(stage) {
  return `
    const eventDialog = document.querySelector("#event-dialog");
    const today = new Intl.DateTimeFormat("sv-SE", {timeZone:"Asia/Seoul",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date());
    const eventKey = "daily-dev-log:shop-event-hidden";
    const scheduled = ${stage >= 37};
    const year = Number(today.slice(0,4));
    const month = Number(today.slice(5,7));
    const winterStart = (month < 3 ? year - 1 : year) + "-12-01";
    const winterEnd = (month < 3 ? year : year + 1) + "-02-28";
    const state = today < winterStart ? "\uC608\uC815" : today > winterEnd ? "\uC885\uB8CC" : "\uC9C4\uD589 \uC911";
    if (scheduled) {
      document.querySelector("#event-dates").textContent = winterStart + " ~ " + winterEnd;
      document.querySelector("#event-status").textContent = state;
    }
    if ((!scheduled || state === "\uC9C4\uD589 \uC911") && !location.hash && (!${stage >= 36} || loadDemo(eventKey, "") !== today)) {
      ${stage >= 66 ? 'eventDialog.returnValue = "";' : ""}
      eventDialog.showModal();
    }
    eventDialog.addEventListener("close", () => {
      if (eventDialog.returnValue === "today") saveDemo(eventKey, today);
    });
    document.querySelector("#event-link").addEventListener("click", () => eventDialog.close());
    ${stage >= 38 ? `
    const banners = [...document.querySelectorAll("[data-banner]")];
    let selectedBanner = 0;
    for (const button of document.querySelectorAll("[data-banner-turn]")) {
      button.addEventListener("click", () => {
        selectedBanner = (selectedBanner + Number(button.dataset.bannerTurn) + banners.length) % banners.length;
        banners.forEach((banner, index) => { banner.hidden = index !== selectedBanner; });
      });
    }` : ""}
  `;
}
__name(eventScript, "eventScript");

// src/shop.js
var path = "shop-preview/index.html";
var logPath = "shop-preview/CHANGELOG.md";
var decoder = new TextDecoder();
var stages = [
  ["\uC0C1\uD488 \uBAA9\uB85D", "feat: add responsive shop catalog", "\uC0C1\uD488 3\uAC1C\uC758 \uC774\uB984\uACFC \uAC00\uACA9\uC744 \uD45C\uC2DC\uD558\uB294 \uBC18\uC751\uD615 \uD654\uBA74\uC744 \uCD94\uAC00\uD588\uB2E4.", "\uC791\uC740 \uD654\uBA74\uC5D0\uC11C\uB3C4 \uCE74\uB4DC\uAC00 \uC904\uBC14\uAFC8\uB418\uB294\uC9C0 \uD655\uC778\uD55C\uB2E4."],
  ["\uC0C1\uD488 \uBD84\uB958", "feat: label shop product categories", "\uC0C1\uD488 \uCE74\uB4DC\uC5D0 \uAC00\uBC29\xB7\uC8FC\uBC29\xB7\uBB38\uAD6C \uBD84\uB958\uB97C \uD45C\uC2DC\uD588\uB2E4.", "\uC138 \uC0C1\uD488\uC5D0 \uAC01\uAC01\uC758 \uBD84\uB958\uAC00 \uD45C\uC2DC\uB418\uB294\uC9C0 \uD655\uC778\uD55C\uB2E4."],
  ["\uC774\uB984 \uAC80\uC0C9", "feat: filter shop products by name", "\uC0C1\uD488 \uC774\uB984 \uAC80\uC0C9\uACFC \uAC80\uC0C9 \uACB0\uACFC\uAC00 \uC5C6\uC744 \uB54C\uC758 \uC548\uB0B4\uB97C \uCD94\uAC00\uD588\uB2E4.", "\u2018\uBA38\uADF8\u2019\uC640 \uC5C6\uB294 \uC0C1\uD488 \uC774\uB984\uC744 \uCC28\uB840\uB85C \uAC80\uC0C9\uD55C\uB2E4."],
  ["\uC7A5\uBC14\uAD6C\uB2C8 \uB2F4\uAE30", "feat: add products to cart", "\uC0C1\uD488\uC744 \uB2F4\uB294 \uBC84\uD2BC\uACFC \uC7A5\uBC14\uAD6C\uB2C8 \uBAA9\uB85D\uC744 \uCD94\uAC00\uD588\uB2E4.", "\uAC19\uC740 \uC0C1\uD488\uC744 \uB450 \uBC88 \uB2F4\uC544 \uC218\uB7C9\uC774 2\uC778\uC9C0 \uD655\uC778\uD55C\uB2E4."],
  ["\uC218\uB7C9 \uBCC0\uACBD\uACFC \uD569\uACC4", "feat: update cart quantities and total", "\uC218\uB7C9 \uBCC0\uACBD, \uC0C1\uD488 \uC81C\uAC70, \uC7A5\uBC14\uAD6C\uB2C8 \uD569\uACC4 \uACC4\uC0B0\uC744 \uCD94\uAC00\uD588\uB2E4.", "\uBA38\uADF8 \uB450 \uAC1C\uC758 \uD569\uACC4\uAC00 36,000\uC6D0\uC778\uC9C0 \uD655\uC778\uD558\uACE0 \uBAA8\uB450 \uC81C\uAC70\uD55C\uB2E4."],
  ["\uC7A5\uBC14\uAD6C\uB2C8 \uAE30\uC5B5\uD558\uAE30", "feat: persist the shop cart", "\uD604\uC7AC \uBE0C\uB77C\uC6B0\uC800\uC5D0 \uC7A5\uBC14\uAD6C\uB2C8\uB97C \uC800\uC7A5\uD558\uACE0 \uC0C8\uB85C\uACE0\uCE68 \uC2DC \uBCF5\uC6D0\uD55C\uB2E4.", "\uC0C1\uD488\uC744 \uB2F4\uACE0 \uC0C8\uB85C\uACE0\uCE68\uD574 \uC218\uB7C9\uACFC \uD569\uACC4\uAC00 \uC720\uC9C0\uB418\uB294\uC9C0 \uD655\uC778\uD55C\uB2E4."],
  ["\uBE0C\uB79C\uB4DC \uD5E4\uB354\uC640 \uBA54\uB274", "feat: add storefront navigation", "\uBE0C\uB79C\uB4DC \uD5E4\uB354\uC640 \uD648\xB7\uC0C1\uD488\xB7\uC7A5\uBC14\uAD6C\uB2C8 \uC774\uB3D9 \uB9C1\uD06C\uB97C \uCD94\uAC00\uD588\uB2E4.", "\uBAA8\uBC14\uC77C\uC5D0\uC11C \uC138 \uB9C1\uD06C\uB97C \uB20C\uB7EC \uD574\uB2F9 \uC601\uC5ED\uC73C\uB85C \uC774\uB3D9\uD55C\uB2E4."],
  ["\uBA54\uC778 \uBC30\uB108", "feat: add storefront hero banner", "\uBA54\uC778 \uD654\uBA74\uC5D0 \uBE0C\uB79C\uB4DC \uC18C\uAC1C\uC640 \uC0C1\uD488 \uBAA9\uB85D\uC73C\uB85C \uC774\uB3D9\uD558\uB294 \uBC30\uB108\uB97C \uCD94\uAC00\uD588\uB2E4.", "\uBC30\uB108\uC758 \uC0C1\uD488 \uB458\uB7EC\uBCF4\uAE30 \uB9C1\uD06C\uB97C \uB20C\uB7EC \uBAA9\uB85D\uC73C\uB85C \uC774\uB3D9\uD55C\uB2E4."],
  ["\uCD94\uCC9C \uC0C1\uD488", "feat: feature products on the storefront", "\uBA54\uC778 \uD654\uBA74\uC5D0\uC11C \uCD94\uCC9C \uC0C1\uD488\uC744 \uACE8\uB77C \uD574\uB2F9 \uC0C1\uD488 \uCE74\uB4DC\uB85C \uC774\uB3D9\uD560 \uC218 \uC788\uAC8C \uD588\uB2E4.", "\uCD94\uCC9C \uC0C1\uD488\uC744 \uB20C\uB7EC \uC5F0\uACB0\uB41C \uC0C1\uD488 \uCE74\uB4DC\uC5D0 \uB3C4\uCC29\uD558\uB294\uC9C0 \uD655\uC778\uD55C\uB2E4."],
  ...demoStages,
  ...supportStages,
  ...polishStages
];
function renderShop(stage, interactionId) {
  const products = [
    { name: "\uB9B0\uB128 \uD1A0\uD2B8\uBC31", price: 24e3, swatch: "\u{1F45C}", category: "\uAC00\uBC29" },
    { name: "\uC138\uB77C\uBBF9 \uBA38\uADF8", price: 18e3, swatch: "\u2615", category: "\uC8FC\uBC29" },
    { name: "\uD3EC\uCF13 \uB178\uD2B8", price: 6e3, swatch: "\u{1F4D3}", category: "\uBB38\uAD6C" }
  ];
  const won = new Intl.NumberFormat("ko-KR");
  return `<!doctype html>
<!-- shop-stage:${stage} interaction:${interactionId} -->
<html lang="ko">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>\uC77C\uC0C1\uC758 \uBB3C\uAC74</title>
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
    ${stage >= 39 ? polishStyles(stage) : ""}
  </style>
</head>
<body>
  ${stage >= 7 ? `<header class="store-header"><a class="wordmark" href="#home">\uC77C\uC0C1\uC758 \uBB3C\uAC74</a>${stage >= 58 ? '<button id="shop-menu" type="button" aria-controls="shop-navigation" aria-expanded="false">\uBA54\uB274</button>' : ""}<nav id="shop-navigation" ${stage >= 58 ? "data-collapsed" : ""} aria-label="\uC1FC\uD551\uBAB0 \uBA54\uB274"><a href="#home">\uD648</a><a href="#catalog">\uC0C1\uD488</a><a href="#cart-title">\uC7A5\uBC14\uAD6C\uB2C8${stage >= 45 ? ' <span id="nav-cart-count">0</span>' : ""}</a>
    ${stage >= 17 ? '<a href="#login">\uC0D8\uD50C \uB85C\uADF8\uC778</a>' : ""}
    ${stage >= 19 ? '<a href="#account">\uB9C8\uC774\uD398\uC774\uC9C0</a>' : ""}
    ${stage >= 27 ? '<a href="#notices">\uACF5\uC9C0</a>' : ""}
    ${stage >= 30 ? '<a href="#inquiries">\uBB38\uC758</a>' : ""}
    ${stage >= 35 ? '<a href="#events">\uC774\uBCA4\uD2B8</a>' : ""}</nav></header>` : ""}
  <main${stage >= 7 ? ' id="home"' : ""}>
    ${stage >= 8 ? '<section class="hero" data-banner><h1>\uC77C\uC0C1\uC758 \uBB3C\uAC74</h1><p>\uB9E4\uC77C \uC190\uC774 \uAC00\uB294 \uAC00\uBC29, \uD55C \uC794\uC744 \uC704\uD55C \uBA38\uADF8, \uC0DD\uAC01\uC744 \uB2F4\uB294 \uB178\uD2B8.</p><a href="#catalog">\uC0C1\uD488 \uB458\uB7EC\uBCF4\uAE30</a></section>' : "<h1>\uC77C\uC0C1\uC758 \uBB3C\uAC74</h1>"}
    ${stage >= 38 ? '<section class="hero" data-banner hidden><h2>\uACA8\uC6B8\uC758 \uC77C\uC0C1</h2><p>\uACA8\uC6B8\uC5D0 \uC5B4\uC6B8\uB9AC\uB294 \uC0DD\uD65C\uC6A9\uD488 \uBAA8\uC74C</p><a href="#events">\uD589\uC0AC \uC548\uB0B4</a></section><div aria-label="\uBC30\uB108 \uC804\uD658"><button type="button" data-banner-turn="-1">\uC774\uC804 \uBC30\uB108</button><button type="button" data-banner-turn="1">\uB2E4\uC74C \uBC30\uB108</button></div>' : ""}
    ${stage >= 9 ? '<section class="featured" aria-label="\uCD94\uCC9C \uC0C1\uD488"><h2>\uC774\uBC88 \uC8FC \uCD94\uCC9C</h2><a href="#product-0">\uB9B0\uB128 \uD1A0\uD2B8\uBC31</a><a href="#product-1">\uC138\uB77C\uBBF9 \uBA38\uADF8</a></section>' : ""}
    ${stage >= 7 ? '<section id="catalog" aria-label="\uC804\uCCB4 \uC0C1\uD488">' : ""}
    ${stage >= 3 ? '<label for="search">\uC0C1\uD488 \uC774\uB984 \uAC80\uC0C9</label> <input id="search" type="search"><p id="no-results" role="status" hidden>\uAC80\uC0C9 \uACB0\uACFC\uAC00 \uC5C6\uC2B5\uB2C8\uB2E4.</p>' : ""}
    ${catalogControls(stage)}
    <ul id="products" aria-label="\uC0C1\uD488 \uBAA9\uB85D">
      ${products.map((product, index) => {
    const { name, price, category } = product;
    return `<li${stage >= 9 ? ` id="product-${index}"` : ""}>
        ${productImage(product, index, stage)}
        <h2>${stage >= 11 ? `<a href="#detail-${index}">${name}</a>` : name}</h2>
        ${stage >= 2 ? `<small>${category}</small>` : ""}
        <p>${won.format(price)}\uC6D0</p>
        ${stage >= 4 ? `<button type="button" data-add="${index}" aria-label="${name} \uC7A5\uBC14\uAD6C\uB2C8\uC5D0 \uB2F4\uAE30">\uB2F4\uAE30</button>` : ""}
      </li>`;
  }).join("\n      ")}
    </ul>
    ${stage >= 7 ? "</section>" : ""}
    ${stage >= 42 ? '<section aria-labelledby="recent-title"><h2 id="recent-title">\uCD5C\uADFC \uBCF8 \uC0C1\uD488</h2><p id="recent-empty">\uCD5C\uADFC \uBCF8 \uC0C1\uD488\uC774 \uC5C6\uC5B4\uC694.</p><ul id="recent-list"></ul><button id="recent-clear" type="button">\uCD5C\uADFC \uBCF8 \uC0C1\uD488 \uC9C0\uC6B0\uAE30</button></section>' : ""}
    ${stage >= 4 ? '<section aria-labelledby="cart-title"><h2 id="cart-title">\uC7A5\uBC14\uAD6C\uB2C8</h2><p id="cart-count" role="status"></p><ul id="cart-items"></ul>' + (stage >= 5 ? '<p id="cart-total"></p>' : "") + (stage >= 46 ? '<a id="checkout-link" href="#checkout" hidden>\uC8FC\uBB38\uD558\uAE30</a>' : stage >= 21 ? '<a href="#checkout">\uC8FC\uBB38\uC11C \uBCF4\uAE30</a>' : "") + (stage >= 48 ? '<button id="cart-undo" type="button" hidden>\uC0AD\uC81C \uCDE8\uC18C</button><p id="cart-limit" role="status"></p>' : "") + "</section>" : ""}
    ${stage >= 11 ? demoPanels(products, stage) : ""}
    ${stage >= 27 ? supportPanels(stage) : ""}
    ${stage >= 39 ? polishMarkup(stage) : ""}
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
    ${stage >= 39 ? polishScript(stage) : ""}
  <\/script>` : ""}
</body>
</html>
`;
}
__name(renderShop, "renderShop");
function renderCartScript(products, stage) {
  return `
    const products = ${JSON.stringify(products)};
    const adjustable = ${stage >= 5};
    const persistent = ${stage >= 6};
    const storageKey = "daily-dev-log:shop-cart";
    const variantKey = "daily-dev-log:shop-cart-options";
    const variantsEnabled = ${stage >= 47};
    const variantLabels = [["\uB0B4\uCD94\uB7F4", "\uC624\uD2B8"], ["\uD654\uC774\uD2B8", "\uC544\uC774\uBCF4\uB9AC"], ["\uD3EC\uB808\uC2A4\uD2B8", "\uC624\uD504\uD654\uC774\uD2B8"]];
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
        const name = variantsEnabled ? product.name + " \xB7 " + variantLabels[index][variant] : product.name;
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
        item.textContent = name + " \xD7 " + quantity;
        if (adjustable) {
          for (const [label, change] of [["\u2212", -1], ["+", 1], ["\uC0AD\uC81C", -quantity]]) {
            const button = document.createElement("button");
            button.type = "button";
            button.textContent = label;
            button.setAttribute("aria-label", name + " " + label);
            button.addEventListener("click", () => {
              if (undoButton && label === "\uC0AD\uC81C") removedLine = { index, variant, quantity };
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
      document.querySelector("#cart-count").textContent = count ? "\uC0C1\uD488 " + count + "\uAC1C" : "\uC7A5\uBC14\uAD6C\uB2C8\uAC00 \uBE44\uC5B4 \uC788\uC2B5\uB2C8\uB2E4.";
      if (adjustable) {
        const total = cart.reduce((sum, quantity, index) => sum + quantity * products[index].price, 0);
        document.querySelector("#cart-total").textContent = "\uD569\uACC4 " + won.format(total) + "\uC6D0";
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
      if (cartLimit) cartLimit.textContent = change > 0 && pair[variant] - before < change ? "\uAC19\uC740 \uC0C1\uD488\uC740 \uC635\uC158\uC744 \uD569\uCCD0 \uCD5C\uB300 99\uAC1C\uAE4C\uC9C0 \uB2F4\uC744 \uC218 \uC788\uC5B4\uC694." : "";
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
__name(renderCartScript, "renderCartScript");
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
  const request = /* @__PURE__ */ __name((endpoint, method = "GET", data) => fetch(`${root}${endpoint}`, {
    method,
    headers,
    body: data === void 0 ? void 0 : JSON.stringify(data)
  }), "request");
  const lookup = /* @__PURE__ */ __name((file = path, ref = branch) => request(`/contents/${file}?ref=${ref}`), "lookup");
  return { branch, request, lookup };
}
__name(github, "github");
function decodeContent(content) {
  return decoder.decode(Uint8Array.from(atob(content), (char) => char.charCodeAt(0)));
}
__name(decodeContent, "decodeContent");
async function githubJson(response, operation) {
  if (!response.ok) throw new Error(`GitHub ${operation} failed (${response.status})`);
  return response.json();
}
__name(githubJson, "githubJson");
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
__name(readProgress, "readProgress");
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
        "content-security-policy": "default-src 'none'; img-src https://images.unsplash.com; script-src 'unsafe-inline'; style-src 'unsafe-inline'; base-uri 'none'; frame-ancestors 'none'"
      }
    });
  } catch {
    return new Response("Preview unavailable", { status: 502 });
  }
}
__name(serveShopPreview, "serveShopPreview");
async function createShopPreview(env, date, time, interactionId) {
  const { branch, request, lookup } = github(env);
  const head = /* @__PURE__ */ __name(() => request(`/commits/${branch}`, "GET"), "head");
  const base = await githubJson(await head(), "branch lookup");
  const current = await readProgress(await lookup(path, base.sha));
  const describe = /* @__PURE__ */ __name(({ stage: stage2 }) => ({ stage: stage2, total: stages.length, next: stages[stage2]?.[0] }), "describe");
  if (current.interactionId && BigInt(interactionId) <= BigInt(current.interactionId)) {
    return { ...describe(current), status: "duplicate" };
  }
  const selected = stages[current.stage];
  if (!selected) return { ...describe(current), status: "complete" };
  const stage = current.stage + 1;
  const [title, subject, summary, check] = selected;
  const logResponse = await lookup(logPath, base.sha);
  const previousLog = logResponse.status === 404 ? "# \uC1FC\uD551\uBAB0 \uC791\uC5C5 \uAE30\uB85D\n\n" : `${decodeContent((await githubJson(logResponse, "changelog lookup")).content).trimEnd()}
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

${date} ${time} (KST) \xB7 Discord /\uC790\uB3D9\uAE30\uB85D
${summary}
\uD655\uC778 \uBC29\uBC95: ${check}`,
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
__name(createShopPreview, "createShopPreview");

// src/index.js
var encoder = new TextEncoder();
var DISCORD_API = "https://discord.com/api/v10";
var GITHUB_API = "https://api.github.com";
function json(data, status = 200) {
  return new Response(JSON.stringify(data), { status, headers: { "content-type": "application/json; charset=utf-8" } });
}
__name(json, "json");
function hexToBytes(hex, byteLength) {
  if (hex.length !== byteLength * 2 || !/^[0-9a-f]+$/i.test(hex)) throw new Error("Invalid hex");
  const bytes = new Uint8Array(hex.length / 2);
  for (let i = 0; i < bytes.length; i++) bytes[i] = parseInt(hex.slice(i * 2, i * 2 + 2), 16);
  return bytes;
}
__name(hexToBytes, "hexToBytes");
async function validDiscordSignature(request, body, publicKeyHex) {
  const signatureHex = request.headers.get("X-Signature-Ed25519") || "";
  const timestamp = request.headers.get("X-Signature-Timestamp") || "";
  if (!/^\d{10,}$/.test(timestamp) || Math.abs(Date.now() / 1e3 - Number(timestamp)) > 300) return false;
  try {
    const prefix = encoder.encode(timestamp);
    const message = new Uint8Array(prefix.length + body.byteLength);
    message.set(prefix);
    message.set(new Uint8Array(body), prefix.length);
    const key = await crypto.subtle.importKey("raw", hexToBytes(publicKeyHex, 32), { name: "Ed25519" }, false, ["verify"]);
    return await crypto.subtle.verify({ name: "Ed25519" }, key, hexToBytes(signatureHex, 64), message);
  } catch {
    return false;
  }
}
__name(validDiscordSignature, "validDiscordSignature");
function seoulDateTime(now = /* @__PURE__ */ new Date()) {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Seoul",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23"
  }).formatToParts(now);
  const v = Object.fromEntries(parts.map((part) => [part.type, part.value]));
  return { date: `${v.year}-${v.month}-${v.day}`, time: `${v.hour}:${v.minute}:${v.second}` };
}
__name(seoulDateTime, "seoulDateTime");
function reply(content) {
  return { type: 4, data: { content, flags: 64 } };
}
__name(reply, "reply");
async function editDeferredReply(appId, token, content) {
  await fetch(`${DISCORD_API}/webhooks/${appId}/${token}/messages/@original`, {
    method: "PATCH",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ content })
  });
}
__name(editDeferredReply, "editDeferredReply");
async function createGitHubNote(env, note, interactionId, date, time) {
  const path2 = `devlog/${date}/${time.replaceAll(":", "")}-${interactionId}.md`;
  const safePath = path2.split("/").map(encodeURIComponent).join("/");
  const url = `${GITHUB_API}/repos/${encodeURIComponent(env.GITHUB_OWNER)}/${encodeURIComponent(env.GITHUB_REPO)}/contents/${safePath}`;
  const headers = {
    accept: "application/vnd.github+json",
    authorization: `Bearer ${env.GITHUB_TOKEN}`,
    "content-type": "application/json",
    "x-github-api-version": "2022-11-28",
    "user-agent": "daily-dev-log-discord"
  };
  const existing = await fetch(`${url}?ref=${encodeURIComponent(env.GITHUB_BRANCH)}`, { headers });
  if (existing.ok) return { duplicate: true };
  if (existing.status !== 404) throw new Error(`GitHub lookup failed (${existing.status})`);
  const content = `# ${date} \uAC1C\uBC1C \uAE30\uB85D

- \uC791\uC131 \uC2DC\uAC01: ${time} (KST)
- \uAE30\uB85D: Discord /\uAE30\uB85D

${note}
`;
  const summary = note.replace(/[\r\n\t]+/g, " ").replace(/\s+/g, " ").slice(0, 60);
  const response = await fetch(url, {
    method: "PUT",
    headers,
    body: JSON.stringify({
      message: `docs: record ${date} - ${summary}`,
      content: btoa(String.fromCharCode(...encoder.encode(content))),
      branch: env.GITHUB_BRANCH
    })
  });
  if (!response.ok) {
    if (response.status === 409 || response.status === 422) {
      const duplicateCheck = await fetch(`${url}?ref=${encodeURIComponent(env.GITHUB_BRANCH)}`, { headers });
      if (duplicateCheck.ok) return { duplicate: true };
    }
    throw new Error(`GitHub write failed (${response.status})`);
  }
  const result = await response.json();
  return { duplicate: false, commitUrl: result.commit?.html_url };
}
__name(createGitHubNote, "createGitHubNote");
async function handleCommand(interaction, env, ctx, origin) {
  const userId = interaction.member?.user?.id || interaction.user?.id;
  if (interaction.guild_id !== env.DISCORD_GUILD_ID || userId !== env.DISCORD_USER_ID) {
    return json(reply("\uC774 \uBA85\uB839\uC744 \uC0AC\uC6A9\uD560 \uAD8C\uD55C\uC774 \uC5C6\uC2B5\uB2C8\uB2E4."));
  }
  const name = interaction.data?.name;
  const isShop = name === "autolog" || name === "\uC790\uB3D9\uAE30\uB85D";
  if (!isShop && name !== "record" && name !== "\uAE30\uB85D") return json(reply("\uC9C0\uC6D0\uD558\uC9C0 \uC54A\uB294 \uBA85\uB839\uC785\uB2C8\uB2E4."));
  const note = interaction.data?.options?.find((option) => option.name === "note" || option.name === "\uB0B4\uC6A9")?.value;
  if (!isShop && (typeof note !== "string" || note.trim().length < 5 || note.trim().length > 1e3)) {
    return json(reply("\uC2E4\uC81C \uD559\uC2B5\uC774\uB098 \uC791\uC5C5 \uB0B4\uC6A9\uC744 5~1000\uC790\uB85C \uC801\uC5B4 \uC8FC\uC138\uC694."));
  }
  if (!interaction.token || !env.GITHUB_TOKEN || !env.DISCORD_APPLICATION_ID) {
    return json(reply("\uC124\uC815\uC774 \uC644\uC131\uB418\uC9C0 \uC54A\uC558\uC2B5\uB2C8\uB2E4. \uAD00\uB9AC\uC790\uC5D0\uAC8C \uC54C\uB824 \uC8FC\uC138\uC694."));
  }
  if (!/^\d{17,20}$/.test(interaction.id)) return json(reply("\uC798\uBABB\uB41C Discord \uC694\uCCAD\uC785\uB2C8\uB2E4."));
  const createdAt = Number((BigInt(interaction.id) >> 22n) + 1420070400000n);
  const { date, time } = seoulDateTime(new Date(createdAt));
  ctx.waitUntil((async () => {
    try {
      if (isShop) {
        const result2 = await createShopPreview(env, date, time, interaction.id);
        const messages = {
          updated: `**${result2.stage}/${result2.total}\uB2E8\uACC4 \xB7 ${result2.title}** \uC791\uC5C5\uC744 \uC800\uC7A5\uD588\uC2B5\uB2C8\uB2E4.
\uD655\uC778 \uBC29\uBC95 \xB7 ${result2.check}`,
          conflict: "\uB2E4\uB978 \uCEE4\uBC0B\uC774 \uBA3C\uC800 \uBC18\uC601\uB410\uC2B5\uB2C8\uB2E4. \uB2E4\uC74C \uB2E8\uACC4\uB97C \uC9C4\uD589\uD558\uB824\uBA74 \uB2E4\uC2DC \uC2E4\uD589\uD574 \uC8FC\uC138\uC694.",
          duplicate: "\uC774\uBBF8 \uCC98\uB9AC\uB41C \uC694\uCCAD\uC785\uB2C8\uB2E4.",
          complete: "\uD604\uC7AC \uBC30\uD3EC\uB41C \uC1FC\uD551\uBAB0 \uB2E8\uACC4\uB97C \uBAA8\uB450 \uC644\uB8CC\uD588\uC2B5\uB2C8\uB2E4."
        };
        const links = [`[\uC1FC\uD551\uBAB0 \uD654\uBA74 \uBCF4\uAE30](<${origin}/shop-preview>)`];
        if (result2.commitUrl) {
          links.push(`[GitHub \uCEE4\uBC0B](<${result2.commitUrl}>)`);
          links.push(`[\uC791\uC5C5 \uAE30\uB85D](<https://github.com/${env.GITHUB_OWNER}/${env.GITHUB_REPO}/blob/${encodeURIComponent(env.GITHUB_BRANCH)}/shop-preview/CHANGELOG.md>)`);
        }
        const next = result2.next ? `
\uB2E4\uC74C \uC791\uC5C5 \xB7 ${result2.next}` : "";
        const message2 = `${messages[result2.status]}${next}
${links.join(" \xB7 ")}`;
        await editDeferredReply(env.DISCORD_APPLICATION_ID, interaction.token, message2);
        return;
      }
      const result = await createGitHubNote(env, note.trim(), interaction.id, date, time);
      const message = result.duplicate ? `\uC774 \uAE30\uB85D\uC740 \uC774\uBBF8 \uC800\uC7A5\uB418\uC5B4 \uC788\uC2B5\uB2C8\uB2E4: ${date}` : `\uAE30\uB85D\uC744 GitHub\uC5D0 \uC800\uC7A5\uD588\uC2B5\uB2C8\uB2E4: ${date}${result.commitUrl ? `
${result.commitUrl}` : ""}`;
      await editDeferredReply(env.DISCORD_APPLICATION_ID, interaction.token, message);
    } catch {
      await editDeferredReply(env.DISCORD_APPLICATION_ID, interaction.token, "GitHub \uC800\uC7A5\uC5D0 \uC2E4\uD328\uD588\uC2B5\uB2C8\uB2E4. \uC800\uC7A5\uC18C \uAD8C\uD55C\uACFC Worker \uC124\uC815\uC744 \uD655\uC778\uD574 \uC8FC\uC138\uC694.");
    }
  })());
  return json({ type: 5, data: { flags: 64 } });
}
__name(handleCommand, "handleCommand");
var index_default = {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (request.method === "GET" && url.pathname === "/shop-preview") return serveShopPreview(env);
    if (request.method === "GET") return new Response("Daily Dev Log Discord endpoint is ready.");
    if (request.method !== "POST") return new Response("Method not allowed", { status: 405 });
    if (!env.DISCORD_PUBLIC_KEY) return new Response("Worker is not configured", { status: 503 });
    const body = await request.arrayBuffer();
    if (!await validDiscordSignature(request, body, env.DISCORD_PUBLIC_KEY)) return new Response("Invalid request signature", { status: 401 });
    let interaction;
    try {
      interaction = JSON.parse(new TextDecoder().decode(body));
    } catch {
      return new Response("Invalid JSON", { status: 400 });
    }
    if (!/^\d{17,20}$/.test(env.DISCORD_APPLICATION_ID) || interaction?.application_id !== env.DISCORD_APPLICATION_ID) {
      return new Response("Invalid Discord application", { status: 403 });
    }
    if (interaction.type === 1) return json({ type: 1 });
    if (interaction.type !== 2) return json(reply("\uC9C0\uC6D0\uD558\uC9C0 \uC54A\uB294 Discord \uC694\uCCAD\uC785\uB2C8\uB2E4."));
    return handleCommand(interaction, env, ctx, url.origin);
  }
};
export {
  index_default as default
};
//# sourceMappingURL=index.js.map
