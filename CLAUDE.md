# daily-dev-log

GitHub 활동 기록(잔디)을 쌓기 위한 프로젝트다. Discord 명령을 Cloudflare Worker가 받아 GitHub API로 `main`에 커밋한다. PC가 꺼져 있어도 동작한다.

## 명령

| Discord 명령 | 하는 일 | 처리 코드 |
|---|---|---|
| `/기록` (`record`) | 메모를 `devlog/날짜/`에 커밋 | `discord-worker/src/index.js` |
| `/자동기록` (`autolog`) | 미리 작성해 둔 쇼핑몰 데모의 다음 단계를 커밋 | `discord-worker/src/shop.js` |

`scripts/register-discord-command.mjs`는 `/기록`만 등록한다. `/자동기록`은 Discord에 이미 등록돼 있고, 그 등록 스크립트는 저장소에 없다.

## /자동기록 구조

AI가 실행 때마다 만드는 것이 아니라, 코드에 써 둔 화면을 `stage >= N` 조건으로 하나씩 켠다.

1. `shop-preview/index.html` 첫 부분의 `<!-- shop-stage:N interaction:ID -->`로 현재 단계를 읽는다.
2. `renderShop(N+1)`로 화면 **전체**를 다시 만든다.
3. `index.html`과 `shop-preview/CHANGELOG.md`를 커밋 하나로 올린다.
4. 남은 단계가 없으면 커밋하지 않는다.

단계 번호는 `shop.js`의 `stages` 배열 순서다.

| 단계 | 목록 | 파일 |
|---|---|---|
| 1~9 | `stages` 앞부분 | `shop.js` |
| 10~26 | `demoStages` | `shop-demo.js` |
| 27~38 | `supportStages` | `shop-support.js` |
| 39~66 | `polishStages` | `shop-polish.js` |
| 67~78 | `renewalStages` (화면 리뉴얼) | `shop-renewal.js` |
| 79~100 | `premiumStages` (세부 UI·기능) | `shop-premium.js` |

2026-12-29에 67~100단계를 작성했다. 진행 상태는 아래 검사 명령으로 확인한다.

## 새 단계 추가

1. `stages` 끝에 붙는 배열(`renewalStages` 뒤 또는 새 배열)에 `[제목, 커밋 제목, 작업 기록, 확인 방법]`을 넣는다. 중간에 끼워 넣지 않는다.
2. 화면 변경은 반드시 `stage >= N` 조건 안에 작성한다. 앞 단계의 출력은 바뀌면 안 된다.
3. 검사한다.

   ```bash
   node scripts/check-shop.mjs
   ```

4. 커밋해서 `main`에 올린다. Cloudflare Workers Builds가 자동으로 배포한다(2026-12-29 연결, 루트 디렉터리 `discord-worker`). 배포가 성공한 뒤부터 `/자동기록`이 새 단계를 안다.

   배포 결과는 GitHub 커밋의 검사(check) 표시나 Cloudflare 대시보드의 배포 탭에서 확인한다. 수동 배포가 필요하면 `discord-worker`에서 `npx wrangler deploy`를 실행한다.

`main`에 올리는 모든 커밋(`/자동기록`, `/기록` 포함)이 재배포를 일으킬 수 있다.

## 주의

- `shop-preview/index.html`을 직접 고치지 않는다. 다음 `/자동기록` 때 덮인다. 표시 줄이 없어지면 `/자동기록`이 실패한다.
- `/자동기록`이 `main`에 직접 커밋하므로 작업 전에 최신 `main`을 받는다.
- 비밀값(`GITHUB_TOKEN`, `DISCORD_PUBLIC_KEY`)은 Cloudflare에만 둔다. 이 저장소는 공개다.
- `wrangler.toml`의 `keep_vars = true`를 지우지 않는다. Discord ID 3개는 대시보드에만 있다.
- 원본은 `discord-worker/src/`다. 대시보드의 코드 편집기에서 직접 고치면 다음 배포 때 사라진다.
- `discord-worker/deployed/worker.js`는 2026-12-29에 대시보드에서 복사한 보관본이다. 수정하지 않는다.

## 화면 확인 시 참고

- 79단계부터 글꼴(Pretendard)을 `cdn.jsdelivr.net`에서 불러온다. 허용 주소는 `shop.js`의 CSP에 있다.
- 70~72단계의 상품 그림은 직접 그린 SVG다. 73단계부터는 `shop/`의 사진을 `shop-photos.js`가 커밋 고정 raw 주소로 불러온다. 사진을 바꾸면 `BASE`의 커밋도 바꾼다.
