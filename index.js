#!/usr/bin/env node
// QUEEN AVAX — public loader (QUEEN-AVAX template repo)
//
// This repo ships NO bot source. On boot it downloads the obfuscated
// QUEEN AVAX core bundle, verifies its integrity, unpacks it and starts it.
//
// Works on: Pterodactyl-style panels (Bot-Hosting, KataBump), Heroku, Render,
// Railway, Koyeb, or any Node.js host.
//
// Env (all optional):
//   PORT / SERVER_PORT    port the host exposes (pair page is served there)
//   PAIR_NUMBER           phone number (e.g. 256701234567) — pairs automatically
//                         at boot and prints the pairing code in the console
//   QUEEN_BUNDLE_URL      override the bundle endpoint
//   QUEEN_BUNDLE_KEY      bundle integrity key (defaults to the public one)
//   QUEEN_BUNDLE_ONLY=1   download + unpack only (diagnostics, no boot)
import fs from 'node:fs';
import path from 'node:path';
import { createHash, createHmac } from 'node:crypto';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const CORE = path.join(ROOT, 'core');
const SIG_FILE = path.join(ROOT, '.bundle-sig');
const BUNDLE_URL = process.env.QUEEN_BUNDLE_URL || 'https://avx-api.vxlabs.us.ci/bundle/queen-avax.json';
const SIG_KEY = process.env.QUEEN_BUNDLE_KEY || 'vylux-queen-avax-bundle-v1';

const log = (...a) => console.log('[loader]', ...a);

function bufOf(v) {
    if (typeof v === 'string') return Buffer.from(v, 'utf8');
    if (v && typeof v === 'object' && typeof v.b === 'string') return Buffer.from(v.b, 'base64');
    throw new Error('bad file entry');
}

function verify(bundle) {
    const hash = createHash('sha256');
    for (const rel of Object.keys(bundle.files).sort()) {
        hash.update(rel).update(bufOf(bundle.files[rel]));
    }
    const expect = createHmac('sha256', SIG_KEY).update(hash.digest('hex')).digest('hex');
    if (typeof bundle.sig !== 'string' || bundle.sig.length !== expect.length) return false;
    let diff = 0;
    for (let i = 0; i < expect.length; i++) diff |= expect.charCodeAt(i) ^ bundle.sig.charCodeAt(i);
    return diff === 0;
}

async function main() {
    let sig = '';
    try { sig = fs.readFileSync(SIG_FILE, 'utf8').trim(); } catch {}
    const coreMaster = path.join(CORE, 'master.js');
    const haveCore = fs.existsSync(coreMaster);

    let bundle = null;
    try {
        log(`fetching bundle ${BUNDLE_URL}`);
        const r = await fetch(BUNDLE_URL, { headers: { 'user-agent': 'queen-avax-loader/1.0' }, signal: AbortSignal.timeout(120000) });
        if (!r.ok) throw new Error('HTTP ' + r.status);
        bundle = await r.json();
        if (!bundle || bundle.name !== 'queen-avax' || !bundle.files) throw new Error('not a queen-avax bundle');
        if (!verify(bundle)) throw new Error('bundle signature mismatch');
        log(`bundle ok — version ${bundle.version} (${Object.keys(bundle.files).length} files)`);
    } catch (e) {
        if (haveCore && sig) {
            log(`bundle fetch failed (${e.message}) — starting cached core (${sig})`);
            bundle = null;
        } else {
            throw e;
        }
    }

    if (bundle && bundle.sig !== sig) {
        log('unpacking core …');
        for (const [rel, v] of Object.entries(bundle.files)) {
            if (rel.includes('..') || path.isAbsolute(rel)) continue;
            const fp = path.join(ROOT, rel);
            fs.mkdirSync(path.dirname(fp), { recursive: true });
            fs.writeFileSync(fp, bufOf(v));
        }
        fs.writeFileSync(SIG_FILE, bundle.sig);
        log(`core unpacked (${bundle.version})`);
    } else if (bundle) {
        log('core already up to date');
    }

    if (!fs.existsSync(coreMaster)) throw new Error('core missing after unpack');
    if (process.env.QUEEN_BUNDLE_ONLY) { log('bundle-only mode — exiting'); return; }

    // The pair page / API needs a known port: honour PORT (Heroku/Render/…),
    // SERVER_PORT (Pterodactyl-style panels) or default 25553.
    const port = Number(process.env.PORT || process.env.SERVER_PORT || 25553);
    process.env.PORT = String(port);
    process.chdir(ROOT);

    log('starting QUEEN AVAX…');
    await import(pathToFileURL(coreMaster).href);

    // ── console pairing (for hosts without a reachable URL in the panel) ──
    const number = String(process.env.PAIR_NUMBER || process.env.BOT_NUMBER || '').replace(/\D/g, '');
    if (number) {
        const sessDir = path.join(ROOT, 'sessions');
        const already = fs.existsSync(sessDir) && fs.readdirSync(sessDir)
            .some((d) => fs.existsSync(path.join(sessDir, d, 'creds.json')));
        if (already) {
            log('session already paired — skipping PAIR_NUMBER');
        } else {
            log(`PAIR_NUMBER=${number} — waiting for the web server, then requesting a pairing code…`);
            let up = false;
            for (let i = 0; i < 40 && !up; i++) {
                await new Promise((r) => setTimeout(r, 2000));
                try { up = (await fetch(`http://127.0.0.1:${port}/jayo/health`, { signal: AbortSignal.timeout(2500) })).ok; } catch {}
            }
            if (!up) log('warning: web server did not answer /jayo/health');
            try {
                const r = await fetch(`http://127.0.0.1:${port}/jayo/pair`, {
                    method: 'POST', headers: { 'content-type': 'application/json' },
                    body: JSON.stringify({ number }), signal: AbortSignal.timeout(135000),
                });
                const j = await r.json().catch(() => ({}));
                if (j?.success && j.code) {
                    console.log(`\n==================================================`);
                    console.log(`  *WHATSAPP PAIRING CODE for +${number}:  ${j.code}`);
                    console.log(`  Phone: WhatsApp → Linked devices → Link with phone number`);
                    console.log(`  (code expires in ~2 minutes; restart to get a fresh one)`);
                    console.log(`==================================================\n`);
                } else {
                    log('pair request failed:', j?.message || JSON.stringify(j).slice(0, 200));
                }
            } catch (e) { log('pair request error:', e.message); }
        }
    } else if (!fs.existsSync(path.join(ROOT, 'sessions'))) {
        log('NOT PAIRED YET. Set the environment variable PAIR_NUMBER=<your number with country code> and restart — the pairing code will be printed here in the logs.');
    }
}

main().catch((e) => { console.error('[loader] fatal:', e?.stack || e); process.exit(1); });
