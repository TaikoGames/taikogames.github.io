# taikogames.github.io

Public pages of Taiko Games, served by GitHub Pages from `main` as they are (`.nojekyll`). Everything here is public: no keys and nothing of the game's project.

- `infernoball/`: where the invitations to an Inferno Ball league point, `infernoball/?join-CODE`. Opens the game on Android, or shows the code. Its texts are inside `index.html`, in Spanish and English; what it looks like and does is in `page.css` and `page.js`.
- `infernoball/live/`: the same for a live match, `infernoball/live/?join-CODE`, with its own picture and texts. It is a page apart because the apps that show the picture of a link do not run scripts.
- `starmisfit/`: the web build of Star Misfit, to play on a phone. It is written whole by `npm run publish:phone` in the game's repository: do not edit it here.
- The link to donate, below everything else on both pages: its address is at the top of `page.js`. Empty, there is no link.
- `.well-known/assetlinks.json`: lets Android open those links straight in the game. It holds the fingerprint of the key that signs the APK, now the debug one of the test builds. When the game goes to Google Play, add the fingerprint of the app signing key (Play Console, App integrity).
