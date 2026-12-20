Pawn Runner: The Lost Egg
Open index.html in a browser (Chrome/Edge/Firefox).
Images are in the assets/ folder (replace a file with the same name to change an image).
Levels are in game.js (LV array).

--- Creative mode ---
Settings -> MODE: CREATIVE, then press the normal Start button to open the level editor (NORMAL = normal game).
The map starts empty (background only). Pick a tool in the top palette and click/drag on the map (right-click = erase). Palette (images, gray until selected): ground, stone, block, bridge, dirt, dig egg, ladder (it can also sit on ground/stone cells so it reaches the top surface), coin, gem, egg, heart, frog, checkpoint flag, finish flag, player spawn. ERASE, PAN and THEME are text buttons in the bottom bar. THEME cycles the level look (JUNGLE / SWAMP / SUNSET, the same tints as levels 1-3) and is used in PLAY too.
Scroll the map with A/D or arrow keys, mouse wheel, the LEFT / RIGHT buttons or the PAN tool. PLAY (or Enter) runs your level with infinite lives; finishing it (or Quit from the pause menu) returns to the editor.
- / + change the map length, CLEAR resets it. The level is auto-saved in the browser (localStorage). All graphics are the built-in assets (text where there is no image).

--- Build EXE / Linux / APK (GitHub Actions) ---
1. Push this folder to a GitHub repo (branch main).
2. Open the Actions tab -> "Build EXE, Linux and APK" (runs on every push, or press "Run workflow").
3. Download the artifacts: PawnRunner-windows (.exe installer + portable) and PawnRunner-linux (.AppImage + .deb) and PawnRunner-android (.apk).
4. Push a tag like v1.0.0 to also attach them to a GitHub Release.

Local build:  npm install, then  npm start (run in Electron)  or  npm run build:win / npm run build:linux.
The APK is a debug build (installable, not Play Store ready). For a signed release APK add these repo secrets:
ANDROID_KEYSTORE_BASE64, ANDROID_KEYSTORE_PASSWORD, ANDROID_KEY_ALIAS, ANDROID_KEY_PASSWORD.

--- License ---
MIT License (see LICENSE). It covers the code and all the art, music and sound effects in assets/.
