<h1 align="center">👑 QUEEN AVAX</h1>

<p align="center">
  <img src="https://avx-api.vxlabs.us.ci/api/web-logo" alt="QUEEN AVAX" width="220" style="border-radius: 16px;" />
</p>

<p align="center">
  <b>The Royal WhatsApp Bot</b> — 900+ commands, built on Node.js and Baileys.
</p>

<p align="center">
  <a href="https://git.io/typing-svg"><img src="https://readme-typing-svg.herokuapp.com?font=Fira+Code&weight=600&size=18&pause=1000&color=0066FF&center=true&vCenter=true&width=500&lines=QUEEN+AVAX+MD;THE+ROYAL+WHATSAPP+EXPERIENCE;BY+VYLUX+TECH" alt="Typing SVG" /></a>
</p>

<p align="center">
  <a href="https://github.com/VYLUXTECH/QUEEN-AVAX/stargazers"><img src="https://img.shields.io/github/stars/VYLUXTECH/QUEEN-AVAX?color=FFD700&style=flat-square" alt="Stars" /></a>
  <a href="https://github.com/VYLUXTECH/QUEEN-AVAX/network/members"><img src="https://img.shields.io/github/forks/VYLUXTECH/QUEEN-AVAX?color=00BFFF&style=flat-square" alt="Forks" /></a>
  <a href="https://github.com/VYLUXTECH/QUEEN-AVAX/watchers"><img src="https://img.shields.io/github/watchers/VYLUXTECH/QUEEN-AVAX?label=Watchers&color=orange&style=flat-square" alt="Watchers" /></a>
  <img src="https://img.shields.io/github/repo-size/VYLUXTECH/QUEEN-AVAX?color=green&style=flat-square" alt="Repo size" />
  <img src="https://img.shields.io/badge/Node.js-20%2B-339933?style=flat-square&logo=node.js&logoColor=white" alt="Node" />
  <img src="https://img.shields.io/badge/Baileys-7.2.1-25D366?style=flat-square&logo=whatsapp&logoColor=white" alt="Baileys" />
  <a href="./LICENSE"><img src="https://img.shields.io/github/license/VYLUXTECH/QUEEN-AVAX?style=flat-square&color=blue" alt="License" /></a>
</p>

---

## About

**QUEEN AVAX** is a multi-device WhatsApp bot built on **Node.js** and **Baileys**. It lives in your groups and DMs with **900+ commands** across 20 categories — group administration, media downloads, AI, audio effects, mini-games, tools, utilities and much more — wrapped in a royal card style.

> ⚠️ Use responsibly and for educational purposes only. WhatsApp may ban accounts that violate their Terms of Service.

---

## Deploy — one click

<p align="center">
  <a href="https://bot-hosting.net/?aff=VYLUXTECH"><img src="https://img.shields.io/badge/Bot--Hosting-121212?style=for-the-badge&logo=discord&logoColor=white" /></a>
  <a href="https://rl.katabump.fr/005b36"><img src="https://img.shields.io/badge/KataBump-5B4B8A?style=for-the-badge&logo=rocket&logoColor=white" /></a>
  <a href="https://dashboard.heroku.com/new?template=https://github.com/VYLUXTECH/QUEEN-AVAX"><img src="https://img.shields.io/badge/Heroku-430098?style=for-the-badge&logo=heroku&logoColor=white" /></a>
  <a href="https://railway.com/new"><img src="https://img.shields.io/badge/Railway-0B0D0E?style=for-the-badge&logo=railway&logoColor=white" /></a>
  <a href="https://dashboard.render.com/web/new"><img src="https://img.shields.io/badge/Render-46E3B7?style=for-the-badge&logo=render&logoColor=white" /></a>
  <a href="https://app.koyeb.com/services/deploy?type=git&repository=github.com/VYLUXTECH/QUEEN-AVAX&service_type=web"><img src="https://img.shields.io/badge/Koyeb-121212?style=for-the-badge&logo=koyeb&logoColor=white" /></a>
</p>

### How it works

This repository is the **loader** (backend only, no web panel): on boot it downloads the QUEEN AVAX core, verifies its signature, and starts the bot. Core updates are applied automatically on every restart.

### 1. Create the deployment

- **Bot-Hosting / KataBump / Pterodactyl panels:** New server → *Application* → GitHub → `VYLUXTECH/QUEEN-AVAX` → branch `main` → runtime **Node.js 20+** → start command `npm start`.
- **Render / Railway / Koyeb / Heroku:** create a service from this repository → Node runtime → build `npm install` → start `npm start`.

### 2. Set the environment variable

| Variable | Value |
|---|---|
| `PAIR_NUMBER` | Your WhatsApp number with country code — e.g. `256701234567` |

### 3. Start and read the pairing code

Open the deployment **console / logs**. After the core finishes loading you will see:

```
==================================================
  *WHATSAPP PAIRING CODE for +256701234567:  XXXXXXXX
  Phone: WhatsApp → Linked devices → Link with phone number
==================================================
```

On your phone: **WhatsApp → Linked devices → Link with phone number** → type the code.

The code lives ~2 minutes — if it expires, restart the deployment for a fresh one. After pairing, the session is saved in `sessions/` and the bot reconnects automatically. You can remove `PAIR_NUMBER` once paired.

### Manual install (VPS / any Node.js machine)

```bash
git clone https://github.com/VYLUXTECH/QUEEN-AVAX.git
cd QUEEN-AVAX
npm install
PAIR_NUMBER=256701234567 npm start
```

Then send `.menu` in your own chat (message yourself) and pick a category.

---

## Features

| | Category | Highlights |
|--|----------|------------|
| 👥 | **Group admin** — 70+ commands | Anti-link, antibot, antispam, antitag/antimassmention, welcome & goodbye cards, `.guard` admin-action alerts, promote/demote/kick, warnings, polls, group info, invites |
| 🎮 | **Games** — 30 mini-apps | Chess, Tic-Tac-Toe, 2048, Sudoku, Snake, Tetris, Pac-Man, Connect 4, Minesweeper, Blackjack, Hangman, quizzes, trivia, word games, typing & reaction tests — playable right inside WhatsApp |
| 🤖 | **AI** | `.avax` — the bot's own brain, plus Claude, ChatGPT, Gemini, Grok, DeepSeek, Llama, Qwen, Kimi, Mistral, Perplexity, Copilot & more · image generation (FLUX, Z-Image, Stable Diffusion) · Suno music · text-to-video |
| 📥 | **Downloads** | YouTube, TikTok, Instagram, Facebook, X / Twitter, Spotify, mediafire, aio & more — with quality flags |
| 🎞️ | **Media tools** | Stickers, `.toimg`, `.hd` / `.hd2` / `.remini` image enhancer, `.removebg`, `.stegohide` / `.stegoread` secret-in-image, quote & welcome cards |
| 🎵 | **Audio lab** — 20 commands | bass, blown, chipmunk, deep, earrape, echo, fast, nightcore, reverse, robot, slow, tempo, treble, volume, `.8d`, `.reverb`, `.splitter` (vocals/instrumental), `.gtts`, `.toaudio`, `.toptt` |
| 👁️ | **View-once reveal** | Auto-captures view-onces — `.vv` reveals in chat, `.vv2` saves silently to the bot's own DM, emoji reaction unlock, `.antiviewonce on` |
| 🔎 | **Search & stalk** | IMDb, lyrics, Pinterest, wallpapers, recipes, weather, news, play store, GitHub, TikTok, Instagram, YouTube, Twitter, Roblox |
| 💼 | **Tools & utility** | `.calc`, encode/decode, QR codes, screenshot, OCR, IP lookup, emoji mix, `.obfuscate`, short links, temp mail, `.url` uploads, git clone, pdf tools |
| 💱 | **Finance** | Crypto prices, currency exchange, stocks, forex, odds predictions |
| 🎉 | **Fun** | truth/dare, rate, love calculator, ship, spin the bottle, quotes, memes, facts, roasts, `.daily` coins & `.balance` wallet |
| ⚙️ | **Settings** | public/private mode, prefix, language (14 languages), antidelete, antiedit, autoread, autotyping, autoreact, `.setmsgpic`, `.remind` / `.capsule` scheduled messages |
| 👑 | **Owner tools** | 40+ commands — broadcast, bot control, stats, session control, `.obfuscate`, sudo manage, restart |

> Type `.menu` (or `.allmenu`) to browse the full list of every category and command.

---

## Environment variables

| Variable | Required | What it does |
|---|---|---|
| `PAIR_NUMBER` | first boot | Your WhatsApp number (country code first) — the pairing code is printed in the logs |
| `PORT` / `SERVER_PORT` | no | Port used by the bot's internal server (hosting panels usually set it) |
| `ADMIN_PASS` | no | Password for the `/admin` endpoints |

---

## Requirements

| | Minimum |
|--|---------|
| Node.js | 20.x (22 LTS recommended) |
| npm | 10.x |
| Internet | yes — the core is downloaded on boot |
| WhatsApp | an active mobile account |

*FFmpeg ships with the bot's npm dependencies — nothing else to install.*

---

## Troubleshooting

| Problem | Fix |
|---|---|
| No pairing code in the logs | Check `PAIR_NUMBER` has the country code, digits only — wait ~15 s after boot |
| `bundle fetch failed` | The deployment needs outbound internet access |
| Code expired | Restart the deployment to get a fresh code |
| Session logged out | Delete `sessions/` in the files tab, then pair again with a fresh code |
| Bot silent on a free host | Some free panels sleep idle processes — use an always-on plan |

More: **[BH_README.md](./BH_README.md)**

---

## Credits

| | |
|--|--|
| **VYLUX TECH** | Bot, core & design — [github.com/VYLUXTECH](https://github.com/VYLUXTECH) |
| **Baileys** | WhatsApp Web API — [WhiskeySockets/Baileys](https://github.com/WhiskeySockets/Baileys) |
| **Node.js** | Runtime |

---

## Notice

> QUEEN AVAX is independent community software and is **not affiliated with, endorsed by, or sponsored by WhatsApp or Meta**.
> Use it responsibly and for educational purposes only — do not use it for spam, harassment or any illegal activity. You are responsible for your own account.

---

<p align="center">
  <b>👑 QUEEN AVAX — THE ROYAL EXPERIENCE 👑</b><br/>
  <sub>Built with ♥ by VYLUX TECH</sub>
</p>
