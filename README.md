# ChatGPT Multi-Account

[한국어](README.ko.md) · [Installation site](https://lgyethan.github.io/chatgpt-multi-account/)

Keep a second ChatGPT account in its own app window alongside your usual account. This community project supports personal, school, and work accounts.

## Project status

| Track | Status | Scope |
| --- | --- | --- |
| [Browser web app](#install-the-browser-web-app) | Available | Chrome on macOS and Windows, or Edge on Windows |
| [Desktop app duplication](#desktop-app-duplication-planned) | Planned | Separate ChatGPT desktop app instances on macOS, including Codex |

## Install the browser web app

Each person creates a web app on their own computer and signs in directly on the official ChatGPT website. Keep the browser used to install the app on that computer.

### Chrome on macOS and Windows

1. In Chrome’s profile menu, choose **Add Chrome profile**. Create a separate profile for your second account and use that profile window for the remaining steps. [Chrome profiles](https://support.google.com/chrome/answer/2364824?hl=en)
2. In the new profile, open [ChatGPT](https://chatgpt.com/) and sign in to your second account.
3. Click **Install ChatGPT** in the address bar. You can also use **⋮ → Cast, save, and share → Install ChatGPT** or **Install page as app**, depending on the Chrome version. [Chrome web apps](https://support.google.com/chrome/answer/9658361?hl=en)
4. In the same profile, open `chrome://apps`. Right-click **ChatGPT**, choose **App settings**, and under **Opening supported links**, select **Open in Chrome browser**. This keeps links such as personal billing in a regular browser tab. [Chrome link handling](https://developer.chrome.com/docs/capabilities/pwa-navigation-management)
5. Launch the app from the Dock on macOS, the Start menu on Windows, or `chrome://apps` in the second profile.

### Moving from a Safari web app on macOS

Sign in once in the new Chrome app and check the account. Then quit the old Safari web app and move it from your home folder’s Applications folder to the Trash. macOS can route external links for `chatgpt.com` to a Safari web app while it is installed. [Apple’s Safari web app guide](https://support.apple.com/en-gb/104996) · [WebKit link behavior](https://webkit.org/blog/15865/webkit-features-in-safari-18-0/#opening-links)

### Microsoft Edge on Windows

1. Open Edge’s profile menu and create a separate profile for your second account. Use that profile for the remaining steps. [Edge profiles](https://support.microsoft.com/en-us/edge/sign-in-and-create-multiple-profiles-in-microsoft-edge)
2. In the new profile window, type `chatgpt.com` in the address bar and sign in with your second account.
3. Choose **… → More tools → Apps → Install this site as an app**, then launch it from the Start menu or pin it to the taskbar. [Edge web apps](https://support.microsoft.com/en-us/edge/install-manage-or-uninstall-apps-in-microsoft-edge)

### Check the setup

Open the new app and your usual ChatGPT window side by side. Check the account in each window, then close and reopen the new app to confirm it still opens on your second account. If the desktop app has a billing link, check that it opens in a regular browser tab and verify the account shown there.

## Desktop app duplication (planned)

The goal is to run separate instances of the ChatGPT desktop app on macOS for different accounts, with Codex available in those instances. This track is in the planning stage.

## Setup site

The bilingual installation site lives in [`docs/`](docs/). To preview it locally, open [`docs/index.html`](docs/index.html) in your browser or run this command from the repository root and open `http://127.0.0.1:8000/`.

```sh
python3 -m http.server --bind 127.0.0.1 --directory docs 8000
```

To host it on GitHub Pages, choose **Settings → Pages → Deploy from a branch**, then select **main** and **/docs**. The English page is the default. The Korean page is available from the **한국어** link. [GitHub Pages publishing guide](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
