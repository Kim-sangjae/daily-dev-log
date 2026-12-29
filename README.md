# Daily Dev Log

짧은 학습·개발 기록을 날짜별 Markdown 파일에 남기고, 실제 기록을 GitHub에 커밋하고 푸시하는 작은 도구입니다.

기록이 있을 때만 커밋합니다. 자동 잔디 생성이나 빈 커밋은 만들지 않습니다. 의미 있는 커밋은 GitHub 활동에 반영될 수 있지만 잔디 표시 여부와 반영 시점은 GitHub 설정에 따릅니다.

## Discord에서 휴대폰으로 기록하기

PC가 꺼져 있어도 Discord의 `/기록` 명령으로 저장할 수 있습니다. 설정 방법은 [DISCORD_SETUP.md](DISCORD_SETUP.md)를 참고하세요.

## 쇼핑몰 단계별 작업 (`/자동기록`)

Discord의 `/자동기록` 명령은 미리 작성해 둔 쇼핑몰 데모를 한 단계씩 커밋합니다. 구조와 새 단계를 추가하는 방법은 [CLAUDE.md](CLAUDE.md)에 있습니다.

## 준비

- Git
- Python 3.9 이상
- 저장소에 푸시할 수 있는 GitHub 인증(SSH 키 또는 Git Credential Manager)

## 사용

최초 1회, 저장소를 복제합니다.

```sh
git clone https://github.com/Kim-sangjae/daily-dev-log.git
cd daily-dev-log
```

한 줄 기록을 추가하고 바로 커밋·푸시합니다.

```sh
python daily.py "오늘 배운 내용이나 실제로 바꾼 점"
```

여러 줄로 쓰려면 따옴표 안에 입력합니다.

```sh
python daily.py "로그인 오류 원인을 찾고 재현 절차를 정리했다.
환경변수 검증을 추가했다."
```

변경사항이 있을 때만 별도 메시지를 지정할 수도 있습니다.

```sh
python daily.py --message "문서에서 설치 절차 보완" "Windows와 Termux 설치 방법을 정리했다."
```

기록만 저장하고 나중에 직접 검토하려면:

```sh
python daily.py --no-push "테스트해 본 내용과 결과"
```

## 기기별 준비

### Windows

Git for Windows와 Python 3 설치 후 PowerShell에서 위 명령을 실행합니다. 처음 푸시할 때 GitHub 로그인을 완료하세요.

### macOS / Linux

Git과 Python 3를 설치하고 터미널에서 위 명령을 실행합니다.

### Android

Termux에서 `pkg install git python`을 실행한 다음 저장소를 복제하고 같은 명령을 사용합니다. GitHub 푸시 인증은 SSH 키 또는 지원되는 자격 증명 도구로 설정해야 합니다.

iPhone/iPad에서는 일반 앱만으로 Git CLI를 바로 쓸 수 없습니다. Git 실행 환경(예: 원격 개발 환경 또는 셸 앱)과 Python이 준비된 뒤 같은 명령을 사용할 수 있습니다.

## 저장 방식

기록은 `devlog/YYYY-MM-DD.md`에 추가됩니다. 날짜는 기기의 현지 날짜를 사용합니다. 각 실행은 그날의 실제 메모를 기록하고, 일자별 파일을 커밋합니다.
