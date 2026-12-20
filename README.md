# QUEEN AVAX

**The royal WhatsApp bot** — 900+ commands: group management, downloads, AI, fun, games, tools.

This repository is the **loader**: on boot it downloads the bot core (obfuscated), verifies it and starts the bot. Works on any Node.js 20+ host.

<p align="center">
  <a href="https://dashboard.heroku.com/new?template=https://github.com/VYLUXTECH/QUEEN-AVAX"><img src="https://img.shields.io/badge/Heroku-430098?style=for-the-badge&logo=heroku&logoColor=white" /></a>
  <a href="https://railway.com/new"><img src="https://img.shields.io/badge/Railway-0B0D0E?style=for-the-badge&logo=railway&logoColor=white" /></a>
  <a href="https://dashboard.render.com/web/new"><img src="https://img.shields.io/badge/Render-46E3B7?style=for-the-badge&logo=render&logoColor=white" /></a>
  <a href="https://app.koyeb.com/services/deploy?type=git&repository=github.com/VYLUXTECH/QUEEN-AVAX&service_type=web"><img src="https://img.shields.io/badge/Koyeb-121212?style=for-the-badge&logo=koyeb&logoColor=white" /></a>
  <a href="https://bot-hosting.net/"><img src="https://img.shields.io/badge/Bot--Hosting-121212?style=for-the-badge" /></a>
  <a href="https://dashboard.katabump.com/auth/login"><img src="https://img.shields.io/badge/KataBump-5B4B8A?style=for-the-badge&logo=rocket&logoColor=white" /></a>
</p>

## Deploy

**Any Node.js host / panel (Bot-Hosting, KataBump, Pterodactyl, Railway, Render, Koyeb, Heroku):**

1. Create a project from this repo — runtime **Node.js 20+**, start command `npm start`.
2. Choose **one** of the pairing methods:
   - **Web pair page** — open the public URL / port of your deployment and enter your number there; or
   - **Console pairing** — set environment variable `PAIR_NUMBER=256XXXXXXXXX` (your WhatsApp number, country code first). The bot requests the code at boot and prints it in the logs.
3. On your phone: **WhatsApp → Linked devices → Link with phone number** → type the code.
4. Send `.menu` in your own chat (message yourself).

Full guide: **[BH_README.md](./BH_README.md)**

## Environment variables (all optional)

| Variable | What it does |
|---|---|
| `PORT` | The port your host exposes for the pair page (most hosts set it automatically) |
| `PAIR_NUMBER` | WhatsApp number to pair at boot (prints the pairing code in the logs) |
| `ADMIN_PASS` | Password for the `/admin` panel (optional) |

## Notes

- Your session is stored in `sessions/` on your deployment and reconnects automatically.
- The bot core updates itself on each boot (internet access is required).
- For free panels that sleep (Render free, etc.) the bot may take a moment to wake.

## Credits

**VYLUX TECH** · QUEEN AVAX
