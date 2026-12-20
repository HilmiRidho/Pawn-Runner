<p align="center">
  <img src="assets/icon.png" alt="Pawn Runner logo" width="128">
</p>

<h3 align="center">Pawn Runner: The Lost Egg</h3>

<p align="center">
  A 2D jungle platformer. Run, jump, stomp frogs and find the lost eggs.

<p align="center">
  <a href="https://github.com/HilmiRidho/Pawn-Runner/actions/workflows/build.yml"><img src="https://github.com/HilmiRidho/Pawn-Runner/actions/workflows/build.yml/badge.svg" alt="Build"></a>
  <a href="https://github.com/HilmiRidho/Pawn-Runner/stargazers"><img src="https://img.shields.io/github/stars/HilmiRidho/Pawn-Runner?style=flat" alt="Stars"></a>
  <a href="https://github.com/HilmiRidho/Pawn-Runner/forks"><img src="https://img.shields.io/github/forks/HilmiRidho/Pawn-Runner?style=flat" alt="Forks"></a>
  <a href="https://github.com/HilmiRidho/Pawn-Runner/graphs/contributors"><img src="https://img.shields.io/github/contributors/HilmiRidho/Pawn-Runner?style=flat" alt="Contributors"></a>
  <a href="https://github.com/HilmiRidho/Pawn-Runner/pulls"><img src="https://img.shields.io/github/issues-pr/HilmiRidho/Pawn-Runner?style=flat" alt="Pull requests"></a>
  <a href="https://github.com/HilmiRidho/Pawn-Runner/issues"><img src="https://img.shields.io/github/issues/HilmiRidho/Pawn-Runner?style=flat" alt="Issues"></a>
</p>

<p align="center">
  <img src="screenshots/menu.png" alt="Main menu" width="48%">
  <img src="screenshots/gameplay.png" alt="Jungle Trail" width="48%">
</p>
<p align="center">
  <img src="screenshots/gameplay-sunset.png" alt="Sunset Canopy" width="48%">
  <img src="screenshots/creative-editor.png" alt="Creative mode level editor" width="48%">
</p>

### Features

- 3 levels: **Jungle Trail**, **Misty Swamp** and **Sunset Canopy**
- Collect every egg to open the finish flag
- Coins (+10), gems (+50) and hearts (restore a life)
- Stomp frogs, climb ladders, cross collapsing bridges
- Hit `?` blocks from below for a surprise
- Break dirt walls with the axe, some hide an egg
- Checkpoint flags, double jump, 5 lives
- **Creative mode**: build and play your own levels
- Keyboard and touch controls, settings for graphics, sound and screen size

### Controls

| Action | Keyboard | Touch |
| --- | --- | --- |
| Move | `A` / `D` or arrow keys | On-screen arrows |
| Jump (press twice to double jump) | `Space` | Jump button |
| Climb a ladder | `W` / `S` or up / down arrows | On-screen arrows |
| Attack frogs, dig dirt walls (axe) | `Enter` | Jump button turns into an axe near dirt |
| Pause | `Esc` | Pause button |

### Creative mode

1. Open **Settings** and set **MODE** to **CREATIVE**.
2. Press **Start** to open the level editor.
3. Pick a tile from the top palette, then click or drag on the map. Right-click erases.
4. Use **THEME** to switch between Jungle, Swamp and Sunset looks.
5. Press **PLAY** (or `Enter`) to test your level. Your level is saved automatically in the browser.

### Run

Open `index.html` in Chrome, Edge or Firefox. No server and no internet needed.

### Build

```bash
npm install
npm start               # run in Electron
npm run build:win       # Windows installer and portable
npm run build:linux     # AppImage and .deb
```

An Android APK, a Windows build and a Linux build are also produced by the GitHub Actions workflow (`.github/workflows/build.yml`) on every push.

### License

[MIT](LICENSE)
