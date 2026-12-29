# Discord에서 `/기록` 사용하기

이 기능은 PC를 켜 두지 않아도 작동합니다. Discord가 Cloudflare Worker로 명령을 보내고, Worker가 GitHub API를 통해 기록 파일을 커밋합니다. 저장소의 파일은 본인 PC에 있는 Git 도구가 아니라 GitHub 서버에 바로 기록됩니다.

한 번만 Discord 애플리케이션과 Worker를 설정하면 됩니다. 봇 토큰과 GitHub 토큰은 Worker 코드에 쓰거나 저장소에 올리지 않습니다.

## 준비

- Discord 서버에서 본인 계정으로 명령을 사용합니다.
- Cloudflare 계정에서 Workers를 배포할 수 있어야 합니다.
- GitHub fine-grained personal access token을 만듭니다. `daily-dev-log` 저장소 하나만 선택하고 **Contents: Read and write**만 부여합니다.

## 1. Discord 앱 만들기

1. [Discord Developer Portal](https://discord.com/developers/applications)에서 새 애플리케이션을 만듭니다.
2. **General Information**에서 `Application ID`와 `Public Key`를 복사해 둡니다.
3. **Bot**에서 봇을 추가하고 `Bot Token`을 복사합니다. 이 토큰은 명령 등록에만 잠시 사용하며 Worker에는 저장하지 않습니다.
4. 봇 초대 링크를 만들어 개인 서버에 추가할 때 `applications.commands` 권한을 포함합니다.
5. Discord 설정에서 개발자 모드를 켜고, 서버 이름을 우클릭해 서버 ID를 복사합니다. 본인 프로필을 우클릭해 사용자 ID도 복사합니다.

## 2. Discord에 `/기록` 명령 등록

Node.js가 설치된 Git Bash를 열고 프로젝트 폴더로 이동합니다. 아래 값을 본인 정보로 바꿔 실행하세요.

```bash
read -r -p 'Discord Application ID: ' DISCORD_APPLICATION_ID
read -r -p 'Discord server ID: ' DISCORD_GUILD_ID
read -r -s -p 'Discord bot token: ' DISCORD_BOT_TOKEN
printf '\n'
export DISCORD_APPLICATION_ID DISCORD_GUILD_ID DISCORD_BOT_TOKEN
node scripts/register-discord-command.mjs
unset DISCORD_BOT_TOKEN
```

성공 메시지가 나오면 해당 서버에 `/기록` 명령이 등록됩니다. `내용` 입력란에 실제로 배운 점이나 한 작업을 적습니다.

## 3. GitHub 토큰 만들기

GitHub의 **Settings → Developer settings → Personal access tokens → Fine-grained tokens**에서 토큰을 만듭니다.

- Repository access: `Only select repositories` → `daily-dev-log`
- Repository permissions: `Contents` → `Read and write`

토큰 값은 복사해 두되, Discord 채팅이나 프로젝트 파일에 붙여 넣지 마세요.

## 4. Cloudflare Worker 배포

Git Bash에서 Worker 폴더로 이동해 Cloudflare에 로그인합니다.

```bash
cd discord-worker
npx wrangler login
```

Discord ID 세 개는 `wrangler.toml`에 적지 않고, 첫 배포 뒤 Cloudflare 대시보드의 Worker → **설정 → 변수 및 비밀**에 일반 변수로 추가합니다. `keep_vars = true`라서 다시 배포해도 유지됩니다.

- `DISCORD_APPLICATION_ID`: Discord 앱의 Application ID
- `DISCORD_GUILD_ID`: 사용할 서버 ID
- `DISCORD_USER_ID`: 명령을 내릴 본인 사용자 ID

Worker를 먼저 배포한 뒤 프롬프트에서 비밀값을 입력합니다.

```bash
npx wrangler deploy
npx wrangler secret put DISCORD_PUBLIC_KEY
npx wrangler secret put GITHUB_TOKEN
```

각 명령이 값을 물으면 해당 Public Key 또는 GitHub 토큰을 입력합니다. 첫 배포에서 출력한 `https://daily-dev-log-discord.<계정>.workers.dev` 주소를 다음 단계에서 사용합니다.

## 5. Discord와 Worker 연결

Discord Developer Portal의 앱 설정으로 돌아가 **Interactions Endpoint URL**에 방금 받은 Worker 주소를 입력하고 저장합니다. Discord가 자동 검증을 통과하면 연결이 끝납니다.

## 사용

Discord 서버에서 다음처럼 입력합니다.

```text
/기록 내용: 오늘 CSV 인코딩 문제를 재현하고 UTF-8 처리 방식을 정리했다
```

저장에 성공하면 Discord가 확인 메시지와 GitHub 커밋 링크를 보여줍니다. 기록은 `devlog/YYYY-MM-DD/` 아래에 한국 시간과 함께 별도 파일로 저장됩니다. 빈 기록은 받지 않으며, 허용된 사용자와 서버 외의 요청은 거부합니다.

Discord 표시 언어가 한국어일 때는 `/기록 내용`, 영어일 때는 `/record note`로 표시됩니다.
