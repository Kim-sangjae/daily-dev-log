import { eventPhoto } from "./shop-photos.js";
import { moreNotices, moreQuestions } from "./shop-premium.js";

var supportStages = [
  ["공지 목록", "feat: list storefront announcements", "공지 제목과 게시일을 표시했다.", "공지 메뉴를 열고 게시일을 확인한다."],
  ["공지 상세", "feat: show announcement details", "공지 본문과 목록으로 이동하는 링크를 추가했다.", "공지 제목을 선택하고 목록으로 돌아간다."],
  ["공지 검색과 고정", "feat: pin and search announcements", "고정 공지를 먼저 표시하고 제목을 검색할 수 있게 했다.", "‘배송’을 검색하고 고정 표시를 확인한다."],
  ["공개 문의", "feat: show sample public inquiries", "샘플 공개 문의와 답변을 열어 볼 수 있게 했다.", "문의 게시판의 배송 문의를 펼친다."],
  ["문의 작성 화면", "feat: add inquiry form validation", "제목과 본문에 필수 입력과 길이 검증을 추가했다.", "제목 또는 본문을 비우고 확인 버튼을 누른다."],
  ["내 문의 저장", "feat: save inquiries to the demo account", "샘플 계정으로 문의를 저장하고 접수 상태를 표시한다.", "샘플 로그인 후 문의를 제출하고 목록을 확인한다."],
  ["내 문의 상세", "feat: show saved inquiry details", "내 문의를 펼치면 작성한 본문과 답변 상태가 표시된다.", "문의 제목을 펼쳐 본문을 확인한다."],
  ["운영자 답변 체험", "feat: let the demo operator answer inquiries", "운영자 체험을 켜면 문의에 샘플 답변을 달고 상태를 바꿀 수 있다.", "운영자 체험을 켜고 문의 답변을 저장한다."],
  ["이벤트 팝업", "feat: show storefront event dialog", "방문 시 이벤트 팝업과 안내 링크를 추가했다.", "화면을 열어 팝업에서 행사 안내로 이동한다."],
  ["이벤트 오늘 하루 닫기", "feat: remember event dismissals for today", "한국 시간 기준으로 이벤트 팝업을 하루 동안 숨길 수 있게 했다.", "오늘 하루 닫기를 누른 뒤 새로고침한다."],
  ["이벤트 진행 상태", "feat: show scheduled event status", "이벤트 기간에 맞춰 예정·진행·종료 상태를 표시했다.", "이벤트 안내에서 기간과 현재 상태를 확인한다."],
  ["홈 배너 전환", "feat: add manual storefront banner navigation", "홈에서 브랜드 배너와 행사 배너를 직접 전환할 수 있게 했다.", "이전·다음 버튼으로 두 배너 사이를 이동한다."]
];
var notices = [
  { title: "연말 배송 일정", date: "2026-12-03", text: "체험 상품의 연말 배송 일정을 확인할 수 있습니다. 모의 주문에는 배송이 발생하지 않습니다.", pinned: true },
  { title: "상품 교환 안내", date: "2026-12-01", text: "실제 주문 전 상품 상세의 옵션과 배송 안내를 확인해 주세요.", pinned: false }
];
function pageControls(name, label) {
  return `<nav aria-label="${label}"><button type="button" id="${name}-previous">이전</button>
    <span id="${name}-page" aria-live="polite"></span><button type="button" id="${name}-next">다음</button></nav>`;
}
function supportPanels(stage) {
  return `
    <section class="shop-panel" id="notices" aria-labelledby="notice-title">
      <h2 id="notice-title">공지사항</h2>
      ${stage >= 29 ? '<label>공지 검색 <input id="notice-search" type="search"></label><p id="notice-empty" role="status" hidden>해당하는 공지가 없어요.</p>' : ""}
      <ul id="notice-list">${(stage >= 97 ? [...notices, ...moreNotices] : notices).map((notice, index) => `<li>${stage >= 29 && notice.pinned ? "<small>고정</small> " : ""}
        ${stage >= 28 ? `<a href="#notice-${index}">${notice.title}</a>` : notice.title}
        <p><time datetime="${notice.date}">${notice.date}</time></p></li>`).join("")}</ul>
      ${stage >= 56 ? pageControls("notice", "공지 페이지") : ""}
    </section>
    ${stage >= 28 ? (stage >= 97 ? [...notices, ...moreNotices] : notices).map((notice, index) => `<article class="shop-panel" id="notice-${index}">
      <a href="#notices">공지 목록</a><h2>${notice.title}</h2><p>${notice.text}</p></article>`).join("") : ""}
    ${stage >= 30 ? `<section class="shop-panel" id="inquiries" aria-labelledby="inquiry-title"><h2 id="inquiry-title">문의 게시판</h2>
      <details><summary>배송은 며칠 걸리나요?</summary><p>체험 주문은 결제와 배송이 진행되지 않습니다.</p></details>${moreQuestions(stage)}
      ${stage >= 31 ? '<h3>문의 작성</h3><form id="inquiry-form"><label>제목 <input name="subject" maxlength="60" required></label>' + (stage >= 55 ? '<label>분류 <select name="category"><option>상품</option><option>배송</option><option>기타</option></select></label>' : "") + '<label>내용 <textarea name="message" minlength="5" maxlength="500" required></textarea></label><button>확인</button><p id="inquiry-status" role="status"></p></form>' : ""}
      ${stage >= 32 ? "<h3>내 문의</h3>" + (stage >= 55 ? '<label>내 문의 검색 <input id="inquiry-search" type="search"></label>' : "") + '<p id="inquiries-empty">저장된 문의가 없어요.</p><ul id="inquiry-list"></ul>' : ""}
      ${stage >= 56 ? pageControls("inquiry", "내 문의 페이지") : ""}
      ${stage >= 34 ? '<button type="button" id="operator-mode" hidden aria-pressed="false">운영자 체험</button>' : ""}
      </section>` : ""}
    ${stage >= 35 ? `<section class="shop-panel" id="events" aria-labelledby="events-title"><h2 id="events-title">겨울의 일상</h2>
${eventPhoto(stage, "popup-light", "event-photo")}      <p>따뜻한 한 잔과 함께 쓰는 겨울 생활용품을 모았어요.</p>
      ${stage >= 37 ? '<p id="event-dates"></p><p id="event-status"></p>' : ""}<a href="#catalog">상품 둘러보기</a></section>
      <dialog id="event-dialog" aria-labelledby="event-dialog-title">${eventPhoto(stage, "popup-knit", "popup-photo")}<h2 id="event-dialog-title">겨울의 일상</h2>
      <p>겨울 생활용품을 만나보세요.</p><a id="event-link" href="#events">행사 안내</a>
      <form method="dialog"><button>닫기</button>
      ${stage >= 36 ? '<button value="today">오늘 하루 닫기</button>' : ""}</form></dialog>` : ""}
  `;
}
function supportScript(stage) {
  return `
    ${stage >= 56 ? pagingScript() : ""}
    const noticeSearch = document.querySelector("#notice-search");
    const noticePager = ${stage >= 56 ? 'pager("notice", ' + (stage >= 97 ? 5 : 1) + ', renderNotices)' : "null"};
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
      empty.textContent = signedIn ? (query ? "검색 결과가 없어요." : "저장된 문의가 없어요.") : "샘플 로그인 후 내 문의가 표시됩니다.";
      if (!signedIn) return;
      for (const inquiry of visible) {
        const item = document.createElement("li");
        const title = (inquiry.category ? "[" + inquiry.category + "] " : "") + inquiry.subject + " · " + (inquiry.answer ? "답변 완료" : "접수됨");
        if (${stage >= 33}) {
          const details = document.createElement("details");
          const summary = document.createElement("summary");
          summary.textContent = title;
          const message = document.createElement("p");
          message.textContent = inquiry.message;
          const answer = document.createElement("p");
          answer.textContent = inquiry.answer || "아직 답변이 없습니다.";
          details.append(summary, message, answer);
          if (operatorMode) {
            const button = document.createElement("button");
            button.textContent = "샘플 답변 달기";
            button.addEventListener("click", () => {
              inquiry.answer = "문의가 접수되었습니다. 체험 주문은 결제 및 배송이 진행되지 않습니다.";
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
      if (!subject || message.length < 5) { inquiryStatus.textContent = "제목과 5자 이상의 내용을 입력해 주세요."; return; }
      if (!inquiryList) { inquiryStatus.textContent = "입력 내용을 확인했습니다. 문의 저장은 다음 단계에서 이용할 수 있어요."; return; }
      if (!signedIn) { inquiryStatus.textContent = "샘플 로그인부터 완료해 주세요."; return; }
      inquiries.unshift({ subject, message, category: inquiryForm.elements.category?.value });
      saveDemo(inquiryKey, inquiries);
      inquiryForm.reset();
      inquiryStatus.textContent = "체험 문의가 접수됐어요.";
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
    const state = today < winterStart ? "예정" : today > winterEnd ? "종료" : "진행 중";
    if (scheduled) {
      document.querySelector("#event-dates").textContent = winterStart + " ~ " + winterEnd;
      document.querySelector("#event-status").textContent = state;
    }
    if ((!scheduled || state === "진행 중") && !location.hash && (!${stage >= 36} || loadDemo(eventKey, "") !== today)) {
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

export { supportStages, supportPanels, supportScript };
