# taikogames.github.io

Public pages of Taiko Games, served by GitHub Pages from `main` as they are (`.nojekyll`). Everything here is public: no keys and nothing of the game's project.

- `infernoball/`: where the invitations to an Inferno Ball league point, `infernoball/?join-CODE`. Opens the game on Android, or shows the code. Texts are inside `index.html`, in Spanish and English.
- `.well-known/assetlinks.json`: lets Android open those links straight in the game. It holds the fingerprint of the key that signs the APK, now the debug one of the test builds. When the game goes to Google Play, add the fingerprint of the app signing key (Play Console, App integrity).
