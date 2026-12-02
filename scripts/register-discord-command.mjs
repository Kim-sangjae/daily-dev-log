const applicationId = process.env.DISCORD_APPLICATION_ID;
const guildId = process.env.DISCORD_GUILD_ID;
const token = process.env.DISCORD_BOT_TOKEN;
if (!applicationId || !guildId || !token) {
  console.error("Set DISCORD_APPLICATION_ID, DISCORD_GUILD_ID, and DISCORD_BOT_TOKEN first.");
  process.exit(1);
}

const baseUrl = `https://discord.com/api/v10/applications/${applicationId}/guilds/${guildId}/commands`;
const headers = { authorization: `Bot ${token}`, "content-type": "application/json" };
const command = {
  name: "record", name_localizations: { ko: "기록" },
  description: "개발 또는 학습 내용을 GitHub에 기록합니다",
  description_localizations: { ko: "개발 또는 학습 내용을 GitHub에 기록합니다" },
  type: 1,
  options: [{
    type: 3, name: "note", name_localizations: { ko: "내용" },
    description: "실제로 배운 점이나 작업한 내용을 적어 주세요",
    description_localizations: { ko: "실제로 배운 점이나 작업한 내용을 적어 주세요" },
    required: true, min_length: 5, max_length: 1000,
  }],
};

const existingResponse = await fetch(baseUrl, { headers });
if (!existingResponse.ok) {
  console.error(`Could not read Discord commands (${existingResponse.status}): ${await existingResponse.text()}`);
  process.exit(1);
}
const existingCommands = await existingResponse.json();
const existing = existingCommands.find((item) => item.name === command.name);
const response = await fetch(existing ? `${baseUrl}/${existing.id}` : baseUrl, {
  method: existing ? "PATCH" : "POST", headers, body: JSON.stringify(command),
});
if (!response.ok) {
  console.error(`Discord command registration failed (${response.status}): ${await response.text()}`);
  process.exit(1);
}
console.log("Registered or updated the /기록 command for the selected Discord server.");
