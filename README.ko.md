# ChatGPT Multi-Account

[English](README.md) · [설치 사이트](https://lgyethan.github.io/chatgpt-multi-account/ko.html)

평소 쓰는 ChatGPT와 두 번째 계정을 별도 앱 창에서 함께 사용하는 커뮤니티 프로젝트입니다. 개인, 학교, 업무용 계정에 사용할 수 있습니다.

## 프로젝트 현황

| 기능 | 상태 | 범위 |
| --- | --- | --- |
| [브라우저 웹 앱](#브라우저-웹-앱-설치) | 설치 가능 | macOS·Windows의 Chrome, Windows의 Edge |
| [데스크톱 앱 복제](#데스크톱-앱-복제-개발-예정) | 개발 예정 | macOS에서 Codex를 포함한 ChatGPT 데스크톱 앱을 계정별로 실행 |

## 브라우저 웹 앱 설치

각자 자신의 컴퓨터에서 웹 앱을 만들고 공식 ChatGPT 사이트에서 로그인합니다. 웹 앱을 실행하려면 설치에 사용한 브라우저가 해당 컴퓨터에 있어야 합니다.

### macOS·Windows의 Chrome

1. Chrome의 프로필 메뉴에서 **Chrome 프로필 추가**를 선택하세요. 두 번째 계정 전용 프로필을 만든 뒤 모든 설치 단계를 새 프로필 창에서 진행하세요. [Chrome 프로필 안내](https://support.google.com/chrome/answer/2364824?hl=ko)
2. 새 프로필에서 [ChatGPT](https://chatgpt.com/)를 열고 두 번째 계정으로 로그인하세요.
3. 주소창의 **ChatGPT 설치** 버튼을 누르세요. Chrome 버전에 따라 **⋮ → 전송, 저장 및 공유 → ChatGPT 설치** 또는 **페이지를 앱으로 설치**에서도 설치할 수 있습니다. [Chrome 웹 앱 안내](https://support.google.com/chrome/answer/9658361?hl=ko)
4. 같은 프로필에서 `chrome://apps`를 열고 **ChatGPT**를 오른쪽 클릭하세요. **앱 설정 → 지원되는 링크 열기 → Chrome 브라우저에서 열기**를 선택하면 개인 계정 결제 등의 링크가 일반 브라우저 탭에 열립니다. [Chrome 링크 처리 안내](https://developer.chrome.com/docs/capabilities/pwa-navigation-management)
5. Mac의 Dock, Windows의 시작 메뉴 또는 두 번째 프로필의 `chrome://apps`에서 앱을 여세요.

### Mac에서 Safari 웹 앱을 쓰고 있었다면

새 Chrome 앱에서 두 번째 계정으로 한 번 로그인하고 계정을 확인하세요. 그런 다음 이전 Safari 웹 앱을 종료하고 홈 폴더의 응용 프로그램에서 휴지통으로 옮기세요. Safari 웹 앱이 설치돼 있으면 macOS에서 외부의 `chatgpt.com` 링크를 그 앱으로 열 수 있습니다. [Safari 웹 앱 안내](https://support.apple.com/ko-kr/104996) · [WebKit 링크 처리 안내](https://webkit.org/blog/15865/webkit-features-in-safari-18-0/#opening-links)

### Windows의 Microsoft Edge

1. Edge의 프로필 메뉴에서 두 번째 계정용 프로필을 만드세요. 이후 단계는 새 프로필 창에서 진행하세요. [Edge 프로필 안내](https://support.microsoft.com/ko-kr/edge/sign-in-and-create-multiple-profiles-in-microsoft-edge)
2. 새 프로필 창의 주소창에 `chatgpt.com`을 입력한 다음 두 번째 계정으로 로그인하세요.
3. **… → 기타 도구 → 앱 → 이 사이트를 앱으로 설치**를 선택하세요. 시작 메뉴에서 앱을 열거나 작업 표시줄에 고정할 수 있습니다. [Edge 웹 앱 안내](https://support.microsoft.com/ko-kr/edge/install-manage-or-uninstall-apps-in-microsoft-edge)

### 설치 확인

평소 쓰는 ChatGPT와 새 앱을 나란히 열어 각 창의 계정을 확인하세요. 새 앱을 닫았다 다시 열어 두 번째 계정이 유지되는지도 확인하세요. 기존 데스크톱 앱에 결제 링크가 있다면 일반 브라우저 탭에 열리는지, 그 탭에 어떤 계정이 표시되는지도 확인하세요.

## 데스크톱 앱 복제 (개발 예정)

macOS에서 ChatGPT 데스크톱 앱을 계정별로 별도 실행하고 각 앱 창에서 Codex를 사용하는 것이 목표입니다. 현재는 계획 단계입니다.

## 설치 사이트

영문·한국어 설치 사이트는 [`docs/`](docs/)에 있습니다. 로컬에서는 브라우저에서 [`docs/index.html`](docs/index.html)을 열거나 저장소의 최상위 폴더에서 아래 명령을 실행한 뒤 `http://127.0.0.1:8000/`을 여세요.

```sh
python3 -m http.server --bind 127.0.0.1 --directory docs 8000
```

GitHub Pages에서 게시하려면 **Settings → Pages → Deploy from a branch**를 선택하고 **main**과 **/docs**를 지정하세요. 영문 페이지가 기본이며, **한국어** 링크로 언어를 전환할 수 있습니다. [GitHub Pages 게시 안내](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
