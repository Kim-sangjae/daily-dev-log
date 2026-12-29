import { serveShopPreview, createShopPreview } from "./shop.js";

var encoder = new TextEncoder();
var DISCORD_API = "https://discord.com/api/v10";
var GITHUB_API = "https://api.github.com";
function json(data, status = 200) {
  return new Response(JSON.stringify(data), { status, headers: { "content-type": "application/json; charset=utf-8" } });
}
function hexToBytes(hex, byteLength) {
  if (hex.length !== byteLength * 2 || !/^[0-9a-f]+$/i.test(hex)) throw new Error("Invalid hex");
  const bytes = new Uint8Array(hex.length / 2);
  for (let i = 0; i < bytes.length; i++) bytes[i] = parseInt(hex.slice(i * 2, i * 2 + 2), 16);
  return bytes;
}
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
function seoulDateTime(now = new Date()) {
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
function reply(content) {
  return { type: 4, data: { content, flags: 64 } };
}
async function editDeferredReply(appId, token, content) {
  await fetch(`${DISCORD_API}/webhooks/${appId}/${token}/messages/@original`, {
    method: "PATCH",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ content })
  });
}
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
  const content = `# ${date} 개발 기록

- 작성 시각: ${time} (KST)
- 기록: Discord /기록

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
async function handleCommand(interaction, env, ctx, origin) {
  const userId = interaction.member?.user?.id || interaction.user?.id;
  if (interaction.guild_id !== env.DISCORD_GUILD_ID || userId !== env.DISCORD_USER_ID) {
    return json(reply("이 명령을 사용할 권한이 없습니다."));
  }
  const name = interaction.data?.name;
  const isShop = name === "autolog" || name === "자동기록";
  if (!isShop && name !== "record" && name !== "기록") return json(reply("지원하지 않는 명령입니다."));
  const note = interaction.data?.options?.find((option) => option.name === "note" || option.name === "내용")?.value;
  if (!isShop && (typeof note !== "string" || note.trim().length < 5 || note.trim().length > 1e3)) {
    return json(reply("실제 학습이나 작업 내용을 5~1000자로 적어 주세요."));
  }
  if (!interaction.token || !env.GITHUB_TOKEN || !env.DISCORD_APPLICATION_ID) {
    return json(reply("설정이 완성되지 않았습니다. 관리자에게 알려 주세요."));
  }
  if (!/^\d{17,20}$/.test(interaction.id)) return json(reply("잘못된 Discord 요청입니다."));
  const createdAt = Number((BigInt(interaction.id) >> 22n) + 1420070400000n);
  const { date, time } = seoulDateTime(new Date(createdAt));
  ctx.waitUntil((async () => {
    try {
      if (isShop) {
        const result2 = await createShopPreview(env, date, time, interaction.id);
        const messages = {
          updated: `**${result2.stage}/${result2.total}단계 · ${result2.title}** 작업을 저장했습니다.
확인 방법 · ${result2.check}`,
          conflict: "다른 커밋이 먼저 반영됐습니다. 다음 단계를 진행하려면 다시 실행해 주세요.",
          duplicate: "이미 처리된 요청입니다.",
          complete: "현재 배포된 쇼핑몰 단계를 모두 완료했습니다."
        };
        const links = [`[쇼핑몰 화면 보기](<${origin}/shop-preview>)`];
        if (result2.commitUrl) {
          links.push(`[GitHub 커밋](<${result2.commitUrl}>)`);
          links.push(`[작업 기록](<https://github.com/${env.GITHUB_OWNER}/${env.GITHUB_REPO}/blob/${encodeURIComponent(env.GITHUB_BRANCH)}/shop-preview/CHANGELOG.md>)`);
        }
        const next = result2.next ? `
다음 작업 · ${result2.next}` : "";
        const message2 = `${messages[result2.status]}${next}
${links.join(" · ")}`;
        await editDeferredReply(env.DISCORD_APPLICATION_ID, interaction.token, message2);
        return;
      }
      const result = await createGitHubNote(env, note.trim(), interaction.id, date, time);
      const message = result.duplicate ? `이 기록은 이미 저장되어 있습니다: ${date}` : `기록을 GitHub에 저장했습니다: ${date}${result.commitUrl ? `
${result.commitUrl}` : ""}`;
      await editDeferredReply(env.DISCORD_APPLICATION_ID, interaction.token, message);
    } catch {
      await editDeferredReply(env.DISCORD_APPLICATION_ID, interaction.token, "GitHub 저장에 실패했습니다. 저장소 권한과 Worker 설정을 확인해 주세요.");
    }
  })());
  return json({ type: 5, data: { flags: 64 } });
}
export default {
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
    if (interaction.type !== 2) return json(reply("지원하지 않는 Discord 요청입니다."));
    return handleCommand(interaction, env, ctx, url.origin);
  }
};
