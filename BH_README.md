# QUEEN AVAX — deploy guide

QUEEN AVAX is a WhatsApp bot. This repo is the **loader** (backend only): it downloads the bot core at boot, verifies it and starts it. No web page — pairing is done from the console.

## Recommended hosts

- **Bot-Hosting** — https://bot-hosting.net/?aff=VYLUXTECH
- **KataBump** — https://rl.katabump.fr/005b36
- or any Node.js 20+ host (Render, Railway, Koyeb, Heroku, Pterodactyl)

## Deploy steps (any host)

1. **New deployment** → **Application** → source **GitHub** → pick `VYLUXTECH/QUEEN-AVAX` → branch `main`.
2. **Runtime:** Node.js 20 (or newer). **Start command:** `npm start` (the default for this repo).
3. In the **Environment / Variables** tab, add:

   | Variable | Value |
   |---|---|
   | `PAIR_NUMBER` | your WhatsApp number with country code, e.g. `256701234567` |

4. Start the deployment and open **Console / Logs**. After the core downloads (a few seconds) you'll see:

   ```
   ==================================================
     *WHATSAPP PAIRING CODE for +256701234567:  XXXXXXXX
     Phone: WhatsApp → Linked devices → Link with phone number
   ==================================================
   ```

5. On your phone: **WhatsApp → Linked devices → Link with phone number** → type the code.
6. Send `.menu` in your own chat (message yourself) to open the royal menu.

The code expires in about 2 minutes — if it times out, restart the deployment for a fresh one.
After pairing, the session is saved in `sessions/` and the bot reconnects automatically on every restart. You can delete `PAIR_NUMBER` once paired.

## Env variables

| Variable | What it does |
|---|---|
| `PAIR_NUMBER` | WhatsApp number to pair at boot (code printed in logs). Required for the first pairing. |
| `PORT` / `SERVER_PORT` | Optional — set automatically by most panels |
| `ADMIN_PASS` | Optional password for the `/admin` endpoints |

## Troubleshooting

- **No pairing code printed?** Make sure `PAIR_NUMBER` includes the country code (digits only) and the logs show `[loader] starting QUEEN AVAX…`. Wait ~15 seconds after boot.
- **"bundle fetch failed"** — the deployment needs internet access to download the bot core.
- **Session logged out?** Remove `sessions/` from the files and pair again with a fresh code.
- **Bot silent on free hosts?** Some free panels sleep idle processes — a paid/always-on plan is recommended.

## Credits

Built by **VYLUX TECH** · QUEEN AVAX
