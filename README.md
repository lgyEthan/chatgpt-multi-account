# ChatGPT Multi-Account

[한국어](README.ko.md) · [Installation site](https://lgyethan.github.io/chatgpt-multi-account/)

Keep a second ChatGPT account in its own app window alongside your usual account. This community project supports personal, school, and work accounts.

## Project status

| Track | Status | Scope |
| --- | --- | --- |
| [Browser web app](#install-the-browser-web-app) | Available | Safari on macOS, or Edge and Chrome on Windows |
| [Desktop app duplication](#desktop-app-duplication-planned) | Planned | Separate ChatGPT desktop app instances on macOS, including Codex |

## Install the browser web app

Each person creates a web app on their own computer and signs in directly on the official ChatGPT website.

### macOS

Requires macOS Sonoma 14 or later.

1. Open [ChatGPT](https://chatgpt.com/) in a regular Safari window. If you already use your usual ChatGPT account in Safari, open the site in a [new Safari profile](https://support.apple.com/en-gb/105100).
2. In the menu bar, choose **File → Add to Dock**. Name the app `ChatGPT Second Account`, `ChatGPT_USYD`, or another name you will recognize, and click **Add**.
3. Open the app from the Dock or Spotlight and sign in with your second account.

Safari can copy the site's current sign-in when it creates the app. Starting from a fresh Safari profile prevents your usual account's cookies from being copied. After creation, Safari and the web app keep separate site data. [Apple Support](https://support.apple.com/en-gb/104996) · [WebKit](https://webkit.org/blog/14445/webkit-features-in-safari-17-0/)

Safari creates the web app locally through its built-in feature, so this setup requires no Apple notarization. [Apple Support](https://support.apple.com/en-gb/104996) · [Apple Developer](https://developer.apple.com/documentation/security/notarizing-macos-software-before-distribution)

### Windows

Use Microsoft Edge or Google Chrome.

1. Open the browser's profile menu and create a separate profile for your second account. Use that profile for the remaining steps. [Edge profile setup](https://support.microsoft.com/en-us/edge/sign-in-and-create-multiple-profiles-in-microsoft-edge) · [Chrome profile setup](https://support.google.com/chrome/answer/2364824?hl=en)
2. In the new profile window, type `chatgpt.com` in the address bar and sign in with your second account.
3. Install the page as an app using the browser menu.
   - **Edge** → **… → More tools → Apps → Install this site as an app**. [Microsoft Support](https://support.microsoft.com/en-us/edge/install-manage-or-uninstall-apps-in-microsoft-edge)
   - **Chrome** → **⋮ → Cast, save, and share → Install page as app**. [Google Chrome Help](https://support.google.com/chrome/answer/9658361?hl=en)
4. Open the app from the Start menu. You can also pin it to the taskbar.

The new browser profile keeps the second account's session separate on Windows.

### Check the setup

Open the new app and your usual ChatGPT window side by side. Check the account shown in each window, then close and reopen the new app to confirm that it still opens on your second account. If a session expires, sign in again using that account's usual sign-in method.

## Desktop app duplication (planned)

The goal is to run separate instances of the ChatGPT desktop app on macOS for different accounts, with Codex available in those instances. This track is in the planning stage.

## Setup site

The bilingual installation site lives in [`docs/`](docs/). To preview it locally, open [`docs/index.html`](docs/index.html) in your browser or run this command from the repository root and open `http://127.0.0.1:8000/`.

```sh
python3 -m http.server --bind 127.0.0.1 --directory docs 8000
```

To host it on GitHub Pages, choose **Settings → Pages → Deploy from a branch**, then select **main** and **/docs**. The English page is the default. The Korean page is available from the **한국어** link. [GitHub Pages publishing guide](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
