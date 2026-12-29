// 사용법: node scripts/check-shop.mjs  (Node 18 이상)
// 모든 단계가 오류 없이 만들어지는지, 저장된 화면이 현재 코드와 같은지 확인한다.
import { readFileSync, writeFileSync, mkdtempSync, cpSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const temp = mkdtempSync(join(tmpdir(), "check-shop-"));
try {
  cpSync(join(root, "discord-worker/src"), temp, { recursive: true });
  writeFileSync(join(temp, "package.json"), '{"type":"module"}');
  const { stages, renderShop } = await import(pathToFileURL(join(temp, "shop.js")));

  for (let stage = 1; stage <= stages.length; stage++) {
    const html = renderShop(stage, "0");
    const script = /<script>([\s\S]*)<\/script>/.exec(html)?.[1];
    if (script) {
      try { new Function(script); }
      catch (error) { throw new Error(`${stage}단계 화면 스크립트 오류: ${error.message}`); }
    }
  }

  const saved = readFileSync(join(root, "shop-preview/index.html"), "utf8").replaceAll("\r\n", "\n");
  const [, current, id] = /^<!-- shop-stage:(\d+) interaction:(\d+) -->$/m.exec(saved);
  if (renderShop(Number(current), id) !== saved) {
    throw new Error(`저장된 ${current}단계 화면이 코드와 다릅니다. 새 변경은 stage 조건 안에 넣으세요.`);
  }
  const remaining = stages.length - Number(current);
  console.log(`정상: 전체 ${stages.length}단계, 완료 ${current}단계, 남은 ${remaining}단계`);
  if (remaining) console.log(`다음 작업: ${stages[Number(current)][0]}`);
} finally {
  rmSync(temp, { recursive: true, force: true });
}
