<p align="center">
  <img src="assets/icon-192.png" width="88" alt="Clony app icon">
</p>

<h1 align="center">Clony</h1>
<p align="center"><strong>Seven party games. One screen to pass around.</strong></p>
<p align="center"><a href="README.fa.md">فارسی</a> · <a href="#install-on-your-device">Install</a> · <a href="#publish-on-github-pages">GitHub Pages</a></p>

![Clony desktop launcher in light mode](previews/desktop-light.png)

## Pick a game

| Game | What you do |
| --- | --- |
| **SPY** | Pass the device around, reveal one private role at a time, and find the spy. |
| **Odd One Out** | Answer out loud using your private card, then compare answers and find who got a different situation. |
| **UNO+** | Draw a black card to reveal a new challenge for your round. |
| **Charades** | Act out a word, race the clock, and score with your team. |
| **5 Seconds** | Read the question, tap start, and answer before the timer runs out. |
| **Spin the Wheel** | Add names and let the wheel make the pick. |
| **RollBit** | Roll dice, flip a coin, or play rock paper scissors. |

<p align="center">
  <img src="previews/mobile-dark.png" width="30%" alt="Persian game launcher in dark mode">
  <img src="previews/mobile-settings.png" width="30%" alt="Light, dark, and device theme buttons">
  <img src="previews/mobile-rollbit.png" width="30%" alt="RollBit dice stage in dark mode">
</p>

Clony adapts to phones, tablets, and computers. Switch between Persian and English, choose light, dark, or device appearance, and adjust text size from Settings. The game assets and fonts ship with the app. In the 5 Seconds game settings, set separate timers for normal and special questions. In UNO+ settings, choose the font and size for card text.

Open the gear icon in Odd One Out to load a Rentry link or import a TXT or JSON bank. The [editable sample bank](odd-one-out-questions.txt) uses category headings and one `Question | First situation | Second situation` row per question.

## Install on your device

- **Android** — Open the HTTPS site in Chrome. Use the install button in Clony or choose **Install app** / **Add to Home screen** from the browser menu.
- **iPhone and iPad** — Open the site in Safari. From the page menu or Share sheet, choose **Add to Home Screen**. Enable **Open as Web App** when offered, then tap **Add**. [Apple’s installation guide](https://support.apple.com/en-ie/guide/iphone/iphea86e5236/27/ios/27)
- **Desktop** — Use the install button in supported browsers, including Chrome and Edge, or the app command in your browser’s menu.

After the web app finishes caching its first visit, the bundled games can reopen offline. For a portable copy, download [Clony-4-Offline.html](Clony-4-Offline.html) and open it in a browser that runs local HTML and JavaScript. On iPhone, the installed Safari web app is the most direct route. Importing a new bank from Rentry requires a connection and depends on the availability of the external reader. TXT and JSON imports work locally.

## Publish on GitHub Pages

1. Put the **contents** of this folder in the repository root, including the hidden `.nojekyll` file and the asset folders.
2. Open **Settings → Pages**, choose **Deploy from a branch**, select the branch with these files, and choose **/(root)**.
3. Save and open the HTTPS URL shown by Pages once the deployment is ready. [GitHub Pages publishing guide](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## Run locally

```sh
python -m http.server 8000
```

Open [localhost:8000](http://localhost:8000). Run `python tools/build_offline.py` from the project directory after editing the web files to regenerate the portable HTML.

Third-party notices for [Vazirmatn](licenses/Vazirmatn-OFL.txt), [React](licenses/React-MIT.txt), and [Lucide](licenses/Lucide-ISC.txt).

## Automated tests

Run `node --test tests/*.test.cjs` from the project directory (Node.js 18 or newer). These tests cover the shared game rules and hub routing; they do not replace browser and mobile visual testing.
