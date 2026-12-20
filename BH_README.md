# QUEEN AVAX — deploy guide (Bot-Hosting)

QUEEN AVAX is a WhatsApp bot. This repo is the **loader**: it downloads the bot core at boot and starts it. Nothing to configure besides your host's port.

## Deploy on Bot-Hosting

1. **New deployment** → **Application** → source **GitHub** → pick `VYLUXTECH/QUEEN-AVAX` → branch `main`.
2. **Runtime:** Node.js (20 or newer). **Start:** leave default (`npm start`).
3. After it starts, open the deployment's **public URL** (or the port the panel shows) — the **pair page** loads.
4. Enter your WhatsApp phone number (with country code, e.g. `256701234567`) → you get a pairing code.
5. On your phone: WhatsApp → **Linked devices → Link with phone number** → type the code.
6. Connected. Send `.menu` in your own chat (message yourself) to start.

Your session is stored on your deployment (`sessions/`) and reconnects automatically after restarts.

## Environment variables (all optional)

| Variable | What it does |
|---|---|
| `PORT` | Port the panel exposes — the pair page is served there (the panel usually sets it for you) |
| `ADMIN_PASS` | Password for the `/admin` panel on your deployment (optional) |

## Notes

- The bot's core code is downloaded and updated automatically at boot. Keep internet access enabled.
- One WhatsApp number per deployment is the intended use (you can pair more from the pair page if your host allows it).
- If the bot says "session closed" / logged out: open the pair page again and re-pair with a fresh code.

## Credits

Built by **VYLUX TECH** · QUEEN AVAX
