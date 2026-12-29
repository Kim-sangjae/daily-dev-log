// 73단계부터 쓰는 상품·배너·팝업 사진. 원본은 저장소의 shop/ 폴더에 있다.
export const PHOTO_STAGE = 73;
const HOST = "https://raw.githubusercontent.com";
const BASE = HOST + "/Kim-sangjae/daily-dev-log/3ec6433025a4b2f07eb0fe3632ab044846578ec7/shop";

export const categories = stage => stage >= PHOTO_STAGE ? ["패션", "주방", "리빙", "문구"] : ["가방", "주방", "문구"];

const item = (file, name, price, category, description, material, size) => ({
  name, price, category, description, spec: [material, size],
  options: ["기본 포장", "선물 상자"], alternate: "에코 포장",
  photo: `${BASE}/products/${file}.jpg`,
});

// 앞의 세 개는 기존 상품(0~2번)에 덮어쓴다. 순서를 바꾸면 저장된 장바구니가 어긋난다.
export const photoProducts = [
  item("tote", "린넨 토트백", 24000, "패션", "가벼운 외출과 장보기에 어울리는 넉넉한 직물 가방.", "리넨 혼방", "36 × 40cm"),
  item("mug", "세라믹 머그", 18000, "주방", "매일 사용하는 손잡이 달린 세라믹 컵.", "세라믹", "320mL"),
  item("notebook", "포켓 노트", 6000, "문구", "가방에 넣어 다니기 좋은 작은 무선 노트.", "종이", "9 × 14cm"),
  item("pouch", "캔버스 필통", 12000, "문구", "필기구를 넉넉히 담는 지퍼 필통.", "캔버스", "21 × 8cm"),
  item("glass", "리브 유리컵", 9000, "주방", "세로 결이 손에 감기는 유리컵.", "유리", "280mL"),
  item("bowl", "세라믹 볼", 14000, "주방", "잔잔한 점 무늬가 있는 작은 그릇.", "세라믹", "지름 13cm"),
  item("kettle", "법랑 드립 주전자", 42000, "주방", "가늘게 물을 따르는 손잡이 주전자.", "법랑 스틸", "900mL"),
  item("tray", "오크 트레이", 28000, "주방", "찻잔과 접시를 올리기 좋은 원목 쟁반.", "오크", "36 × 22cm"),
  item("bottle", "스테인리스 보틀", 23000, "주방", "온도를 오래 지키는 휴대용 물병.", "스테인리스", "500mL"),
  item("basket", "라탄 수납 바구니", 26000, "리빙", "손잡이 구멍이 있는 짜임 바구니.", "해초 짜임", "32 × 22 × 15cm"),
  item("brush", "원목 브러시", 11000, "리빙", "손에 쥐기 좋은 타원형 브러시.", "너도밤나무·천연모", "13 × 7cm"),
  item("candle", "앰버 캔들", 19000, "리빙", "호박색 유리에 담긴 작은 초.", "소이 왁스", "180g"),
  item("clock", "원목 탁상시계", 35000, "리빙", "숫자 없이 선으로만 읽는 조용한 시계.", "원목", "지름 12cm"),
  item("dispenser", "앰버 디스펜서", 13000, "리빙", "욕실과 주방에 두는 펌프 용기.", "유리", "250mL"),
  item("lamp", "버섯 무드등", 48000, "리빙", "은은하게 빛이 퍼지는 침대 옆 조명.", "유리·월넛", "높이 24cm"),
  item("towel", "코튼 타월", 10000, "리빙", "부드럽게 물기를 닦는 도톰한 수건.", "면 100%", "40 × 80cm"),
  item("vase", "세라믹 화병", 27000, "리빙", "한두 송이를 꽂기 좋은 무광 화병.", "세라믹", "높이 22cm"),
  item("beanie", "골지 비니", 17000, "패션", "접어 쓰는 따뜻한 골지 모자.", "울 혼방", "프리 사이즈"),
  item("scarf", "니트 머플러", 29000, "패션", "도톰하게 짠 술 장식 머플러.", "울 혼방", "30 × 180cm"),
  item("mittens", "울 벙어리장갑", 16000, "패션", "손목까지 감싸는 포근한 장갑.", "울 혼방", "프리 사이즈"),
];

export function eventPhoto(stage, file, className) {
  return stage >= PHOTO_STAGE ? `<img class="${className}" src="${BASE}/promo/${file}.jpg" alt="">` : "";
}

export function photoStyles(stage) {
  if (stage < PHOTO_STAGE) return "";
  return `
    .product-photo img { display: block; width: 100%; height: 100%; object-fit: cover; }
    main section.hero[data-banner] { background-color: #d8c6b2; background-repeat: no-repeat; background-size: cover; background-position: right 70%; color: #1c1915; }
    main section.hero[data-banner].hero-editorial { display: flex; align-items: center; background-image: linear-gradient(90deg, #efe4d6cc 0 25%, #efe4d600 55%), url("${BASE}/promo/banner-kitchen.jpg"); }
    main section.hero[data-banner].hero-editorial[hidden] { display: none !important; }
    main section.hero[data-banner]:not(.hero-editorial) { background-image: linear-gradient(90deg, #efe4d6cc 0 25%, #efe4d600 55%), url("${BASE}/promo/banner-winter.jpg"); }
    main section.hero[data-banner] a { background: #1c1915; color: #fff; }
    .hero-art { display: none; }
    @media (max-width: 760px) {
      main section.hero[data-banner] { justify-content: flex-start; align-items: flex-start; }
      main section.hero[data-banner].hero-editorial { align-items: flex-start; background-image: linear-gradient(#efe4d6e6 0 30%, #efe4d600 46%), url("${BASE}/promo/banner-kitchen.jpg"); background-position: 90% bottom; }
      main section.hero[data-banner]:not(.hero-editorial):not([hidden]) { justify-content: flex-start; background-image: linear-gradient(#efe4d6e6 0 30%, #efe4d600 46%), url("${BASE}/promo/banner-winter.jpg"); background-position: 85% bottom; }
    }
    #event-dialog { width: min(90vw, 22rem); }
    #event-dialog .popup-photo { display: block; width: 100%; height: min(40vh, 22rem); object-fit: cover; object-position: center 80%; margin-bottom: 1rem; }
    #events { max-width: 26rem; margin-inline: auto; }
    .event-photo { display: block; width: 100%; max-width: 26rem; aspect-ratio: 4 / 5; object-fit: cover; object-position: center 80%; margin: 0 0 1.5rem; }
  `;
}
