# ChatGPT Multi-Account

[English](README.md) · [설치 사이트](https://lgyethan.github.io/chatgpt-multi-account/ko.html)

평소 쓰는 ChatGPT와 두 번째 계정을 별도 앱 창에서 함께 사용하는 커뮤니티 프로젝트입니다. 개인, 학교, 업무용 계정에 사용할 수 있습니다.

## 프로젝트 현황

| 기능 | 상태 | 범위 |
| --- | --- | --- |
| [브라우저 웹 앱](#브라우저-웹-앱-설치) | 설치 가능 | macOS의 Safari, Windows의 Edge와 Chrome |
| [데스크톱 앱 복제](#데스크톱-앱-복제-개발-예정) | 개발 예정 | macOS에서 Codex를 포함한 ChatGPT 데스크톱 앱을 계정별로 실행 |

## 브라우저 웹 앱 설치

각자 자신의 컴퓨터에서 웹 앱을 만들고 공식 ChatGPT 사이트에서 로그인합니다.

### macOS

macOS Sonoma 14 이상이 필요합니다.

1. 일반 Safari 창에서 [ChatGPT](https://chatgpt.com/)를 여세요. Safari에서 이미 평소 계정을 쓰고 있다면 [새 Safari 프로필](https://support.apple.com/ko-kr/105100)에서 사이트를 여세요.
2. 메뉴 막대의 **파일 → Dock에 추가**를 선택하세요. `ChatGPT Second Account`, `ChatGPT_USYD` 등 구별하기 쉬운 이름을 입력하고 **추가**를 누르세요.
3. Dock이나 Spotlight에서 새 앱을 열고 두 번째 계정으로 로그인하세요.

Safari는 앱을 만들 때 기존 로그인 상태를 복사할 수 있습니다. 새 Safari 프로필에서 시작하면 평소 계정의 쿠키가 복사되지 않습니다. 앱을 만든 뒤에는 Safari와 웹 앱이 각각 웹사이트 데이터를 저장합니다. [Apple 지원](https://support.apple.com/ko-kr/104996) · [WebKit](https://webkit.org/blog/14445/webkit-features-in-safari-17-0/)

Safari의 기본 기능이 각 Mac에서 앱을 만들기 때문에 이 방식은 Apple 공증이 필요 없습니다. [Apple 지원](https://support.apple.com/ko-kr/104996) · [Apple Developer](https://developer.apple.com/documentation/security/notarizing-macos-software-before-distribution)

### Windows

Microsoft Edge 또는 Google Chrome을 사용하세요.

1. 브라우저 프로필 메뉴에서 두 번째 계정용 프로필을 만드세요. 이후 단계는 새 프로필 창에서 진행하세요. [Edge 프로필 안내](https://support.microsoft.com/ko-kr/edge/sign-in-and-create-multiple-profiles-in-microsoft-edge) · [Chrome 프로필 안내](https://support.google.com/chrome/answer/2364824?hl=ko)
2. 새 프로필 창의 주소창에 `chatgpt.com`을 입력한 다음 두 번째 계정으로 로그인하세요.
3. 브라우저 메뉴에서 웹 앱을 설치하세요.
   - **Edge** → **… → 기타 도구 → 앱 → 이 사이트를 앱으로 설치**. [Microsoft 지원](https://support.microsoft.com/ko-kr/edge/install-manage-or-uninstall-apps-in-microsoft-edge)
   - **Chrome** → **⋮ → 전송, 저장 및 공유 → 페이지를 앱으로 설치**. [Chrome 고객센터](https://support.google.com/chrome/answer/9658361?hl=ko)
4. 시작 메뉴에서 새 앱을 여세요. 작업 표시줄에 고정할 수도 있습니다.

Windows에서는 새 브라우저 프로필이 두 번째 계정의 세션을 분리합니다.

### 설치 확인

평소 쓰는 ChatGPT와 새 앱을 나란히 열고 각 창에서 로그인한 계정을 확인하세요. 새 앱을 닫았다 다시 열어 두 번째 계정이 유지되는지도 확인하세요. 세션이 만료되면 해당 계정의 평소 로그인 방식으로 다시 로그인하세요.

## 데스크톱 앱 복제 (개발 예정)

macOS에서 ChatGPT 데스크톱 앱을 계정별로 별도 실행하고 각 앱 창에서 Codex를 사용하는 것이 목표입니다. 현재는 계획 단계입니다.

## 설치 사이트

영문·한국어 설치 사이트는 [`docs/`](docs/)에 있습니다. 로컬에서는 브라우저에서 [`docs/index.html`](docs/index.html)을 열거나 저장소의 최상위 폴더에서 아래 명령을 실행한 뒤 `http://127.0.0.1:8000/`을 여세요.

```sh
python3 -m http.server --bind 127.0.0.1 --directory docs 8000
```

GitHub Pages에서 게시하려면 **Settings → Pages → Deploy from a branch**를 선택하고 **main**과 **/docs**를 지정하세요. 영문 페이지가 기본이며, **한국어** 링크로 언어를 전환할 수 있습니다. [GitHub Pages 게시 안내](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
