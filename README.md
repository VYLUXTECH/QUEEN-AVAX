# QUEEN AVAX

**The royal WhatsApp bot** — 900+ commands: group management, downloads, AI, fun, games, tools.

This repository is the **loader** (backend only): on boot it downloads the bot core, verifies it and starts the bot. Works on any Node.js 20+ host.

## Host links

<p align="center">
  <a href="https://bot-hosting.net/?aff=VYLUXTECH"><img src="https://img.shields.io/badge/Bot--Hosting-121212?style=for-the-badge&logo=discord&logoColor=white" /></a>
  <a href="https://rl.katabump.fr/005b36"><img src="https://img.shields.io/badge/KataBump-5B4B8A?style=for-the-badge&logo=rocket&logoColor=white" /></a>
  <a href="https://dashboard.heroku.com/new?template=https://github.com/VYLUXTECH/QUEEN-AVAX"><img src="https://img.shields.io/badge/Heroku-430098?style=for-the-badge&logo=heroku&logoColor=white" /></a>
  <a href="https://railway.com/new"><img src="https://img.shields.io/badge/Railway-0B0D0E?style=for-the-badge&logo=railway&logoColor=white" /></a>
  <a href="https://dashboard.render.com/web/new"><img src="https://img.shields.io/badge/Render-46E3B7?style=for-the-badge&logo=render&logoColor=white" /></a>
  <a href="https://app.koyeb.com/services/deploy?type=git&repository=github.com/VYLUXTECH/QUEEN-AVAX&service_type=web"><img src="https://img.shields.io/badge/Koyeb-121212?style=for-the-badge&logo=koyeb&logoColor=white" /></a>
</p>

## Deploy

1. Create a deployment on your host (Bot-Hosting / KataBump / Pterodactyl / Render / Railway / Koyeb / Heroku) from this repository — runtime **Node.js 20+**, start command `npm start`.
2. Set the environment variable **`PAIR_NUMBER`** to your WhatsApp number with country code (e.g. `256701234567`).
3. Start the deployment and open its **console/logs** — after boot the bot prints:

   ```
   ==================================================
     *WHATSAPP PAIRING CODE for +256701234567:  XXXXXXXX
     Phone: WhatsApp → Linked devices → Link with phone number
   ==================================================
   ```

4. On your phone: **WhatsApp → Linked devices → Link with phone number** and type that code.
5. Connected. Send `.menu` in your own chat (message yourself).

The code expires in ~2 minutes. If it times out, restart the deployment to get a fresh one.
Once paired, your session is saved in `sessions/` and the bot reconnects automatically — you can remove `PAIR_NUMBER` after pairing.

Full guide: **[BH_README.md](./BH_README.md)**

## Environment variables

| Variable | What it does |
|---|---|
| `PAIR_NUMBER` | Your WhatsApp number (country code first) — the bot pairs at boot and prints the code in the logs. **Required for first pairing.** |
| `PORT` / `SERVER_PORT` | Optional — most panels set it; used internally by the bot's server |
| `ADMIN_PASS` | Optional password for the `/admin` endpoints |

## Notes

- This is the **backend-only** build — there is no web pair page; pairing happens in the console with `PAIR_NUMBER`.
- The bot core updates itself on each boot (internet access is required).
- Free hosts that sleep (e.g. Render free) may take a moment to wake.

## Credits

**VYLUX TECH** · QUEEN AVAX
