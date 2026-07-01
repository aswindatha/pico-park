# 🎮 Pico Park Clone

A browser-based, **local-network multiplayer** puzzle platformer inspired by [PICO PARK](https://picoparkgame.com/). Built from scratch with vanilla JavaScript, Matter.js physics, PeerJS WebRTC, and Vite.

> **Repository:** https://github.com/aswindatha/pico-park.git

---

## ✨ Features

- 🌐 **Real-time local multiplayer** via WebRTC (PeerJS) — no account needed
- 🔒 **Single fixed room code `PICO`** — one link for host, one link for players
- 🧩 **29+ levels** including 10 original SADX adaptive levels
- 🎭 **8 character skins** — red, blue, yellow, green, orange, pink, purple, gray
- 🏷️ **Your character is visually highlighted** in-game with a black arrow indicator
- 🔗 **Rope/chain mechanic** — players can be bound together for co-op puzzles
- 📦 **Push blocks**, 🔑 **keys**, 🚪 **doors**, 🔫 **lasers**, ⬆️ **jump pads**, 🔘 **buttons**
- 🖥️ **Level editor** (`lvl.html`) for creating custom levels
- ⚡ **Crypto UUID fallback** — works on both `localhost` and local-IP network connections (insecure context safe)

---

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) v16+
- npm

### Install & Run

```bash
git clone https://github.com/aswindatha/pico-park.git
cd pico-park
npm install
npm start
```

The console will print two links:

```
==================================================================
   🎮   PICO PARK CLONE LOCAL MULTIPLAYER STARTED   🎮
==================================================================
  👉 Link 1 (Host - Open first on host laptop):
     http://localhost:5174/game.html?host=true

  👉 Link 2 (Player Join Link - Share with other laptops):
     http://192.168.x.x:5174/
==================================================================
```

- **Host** opens Link 1 on their machine
- **All other players** open Link 2 on any device on the same Wi-Fi/LAN

---

## 🎮 How to Play

### Lobby
1. **Host** opens Link 1 → enters their name → picks a character → clicks **Mark Ready**
2. **Players** open Link 2 → enter their name → pick character → click **Mark Ready**
3. Once everyone is ready, host selects a level and clicks **🚀 Start Game**

### Controls
| Key | Action |
|-----|--------|
| `←` `→` | Move left / right |
| `↑` | Jump |
| `↓` | Crouch / interact |

### Level Objective
- Collect all 🔑 **keys** in the level
- Open the 🚪 **door** to advance to the next level
- Some levels require all players to cooperate — buttons must be held, lasers avoided, and blocks pushed together

---

## 🗺️ Level List

### Classic Levels (19)
| # | Name | Notes |
|---|------|-------|
| 1–10 | Classic Levels | Core platformer puzzles |
| 11 | Level 11 | |
| 12 | Level 12 *(Hard)* | |
| 13–18 | Level 13–18 | |
| 19 | Level 19 *(Endless)* | |

### SADX Levels — Adaptive & Creative (10)
Fully adaptive to player count — difficulty, laser count, and required pushers all scale.

| # | Name | Key Mechanic |
|---|------|-------------|
| SADX 1 | **The Divide** | Two shafts split by a center wall; single gap requires co-op bridging |
| SADX 2 | **Stairway** | Rising staircase; mid-climb button disables laser blocking the peak |
| SADX 3 | **Laser Cross** | Open arena; corner pressure pads clear crossing laser beams |
| SADX 4 | **Vault** | Key at the bottom of a pit; jump pads are the only way out |
| SADX 5 | **The Squeeze** | S-shaped corridor; one player holds button while others sprint through |
| SADX 6 | **Mirror Run** | Perfectly symmetrical map; teams split left/right simultaneously |
| SADX 7 | **Chain Gang** | Players are **bound together** — corridor walls demand chain coordination |
| SADX 8 | **Scatter** | Keys spread across heights; more players = more keys to collect |
| SADX 9 | **The Gate** | Laser gates only open when **all** corner buttons are held simultaneously |
| SADX 10 | **Exodus** | All mechanics combined: block → button → laser → key → door chain |

---

## 🏗️ Project Structure

```
pico-park/
├── index.html          # Home / landing page
├── game.html           # Main game + lobby UI
├── lvl.html            # Level editor
├── start.js            # Node server launcher (Vite + PeerJS)
├── package.json
├── assets/
│   └── imgs/
│       ├── atlas.png   # Character sprite sheet
│       └── favicon.png
├── libs/
│   ├── matter.min.js   # Matter.js physics engine
│   ├── peer.js         # PeerJS WebRTC library
│   ├── common.js
│   ├── words.js
│   └── matterjsRaycast.js
└── src/
    ├── game.js         # Core game loop & state
    ├── player.js       # Player physics, rendering, controls
    ├── render.js       # Canvas renderer
    ├── levels.js       # All level definitions (classic + SADX)
    ├── level.js        # Level loader & transition logic
    ├── host.js         # Host WebRTC connection manager (room ID: PICO)
    ├── client.js       # Client WebRTC connection manager
    ├── multiplayer.js  # Shared multiplayer sync utilities
    ├── syncController.js
    ├── matterInit.js   # Matter.js engine setup + UUID polyfill
    ├── atlasSetup.js   # Sprite atlas configuration
    ├── controls.js     # Keyboard input handler
    ├── update.js       # Game update loop
    ├── menu.js         # Lobby menu logic
    ├── blocks.js       # Pushable block entities
    ├── buttons.js      # Pressure button entities
    ├── door.js         # Door / exit entities
    ├── lasers.js       # Laser beam entities
    ├── jumppad.js      # Jump pad entities
    ├── trigger.js      # Trigger zone system
    ├── constraints.js  # Rope / chain constraints
    ├── entity.js       # Base entity class
    ├── particles.js    # Particle effects
    └── editor.js       # Level editor logic
```

---

## 🛠️ Tech Stack

| Technology | Purpose |
|-----------|---------|
| **Vanilla JS** | Core game logic |
| **Matter.js** | 2D physics engine |
| **PeerJS / WebRTC** | Peer-to-peer multiplayer |
| **Vite** | Dev server & hot reload |
| **Node.js** | PeerJS signaling server (`start.js`) |
| **HTML5 Canvas** | Rendering |

---

## 🔧 Development

```bash
# Dev mode with hot reload
npm run dev

# Start with signaling server (recommended for multiplayer)
npm start

# Run PeerJS server only
npm run peer-server

# Build for production
npm run build
```

### Level Editor
Open `http://localhost:5174/lvl.html` to use the built-in level editor. Levels can be exported and loaded as temp levels via localStorage.

---

## 🌐 Multiplayer Architecture

```
Host (localhost)
    │
    │  WebRTC (PeerJS)
    │  Room ID: "PICO" (hardcoded)
    │
    ├── Player 2 (192.168.x.x)
    ├── Player 3 (192.168.x.x)
    └── Player N (192.168.x.x)

Signaling: PeerJS server on port 9000
Game data: Direct peer-to-peer (no relay)
```

- The host's PeerJS ID is always **`PICO`** — players connect to this fixed ID
- Game state (positions, events) syncs every 10 ms host → clients
- Client input syncs every 5 ms client → host

### Insecure Context Fix
`crypto.randomUUID()` is unavailable on non-HTTPS local IPs (browsers block it as insecure). A UUID v4 fallback in `matterInit.js` ensures the game works on both `localhost` and `http://192.168.x.x` without HTTPS.

---

## 📝 License

MIT — feel free to fork, mod, and build on top of it.