/**
 * Contact form endpoint — POST /api/contact
 *
 * Receives the portfolio contact form (index.html #contactForm) and sends
 * the message to the site owner by email via the Resend API.
 *
 * Configure in Vercel environment variables:
 *   RESEND_API_KEY   (required to actually send)
 *   CONTACT_TO       (optional, defaults to the owner gmail below)
 *   CONTACT_FROM     (optional, e.g. "Portfolio <contact@yourdomain.com>";
 *                     defaults to Resend's shared onboarding sender, which
 *                     can only deliver to the Resend account owner's inbox)
 *
 * Until RESEND_API_KEY is set this endpoint returns 503, and the frontend
 * falls back to opening the visitor's email client with a prefilled
 * message (mailto) so no message is ever silently lost.
 */

const OWNER_EMAIL = 'mohammed.tarek.abdelhady.ali@gmail.com';
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_BODY = 16384;
const RATE_LIMIT = 5; // messages per IP per 10 minutes (best-effort, in-memory)
const RATE_WINDOW_MS = 10 * 60 * 1000;
const hits = new Map();

function json(res, code, obj) {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.statusCode = code;
  res.end(JSON.stringify(obj));
}

function clientIp(req) {
  const fwd = req.headers['x-forwarded-for'];
  if (typeof fwd === 'string' && fwd.trim()) return fwd.split(',')[0].trim();
  return (req.socket && req.socket.remoteAddress) || 'unknown';
}

function rateLimited(ip) {
  const now = Date.now();
  const arr = (hits.get(ip) || []).filter((t) => now - t < RATE_WINDOW_MS);
  arr.push(now);
  hits.set(ip, arr);
  return arr.length > RATE_LIMIT;
}

function parseBody(raw, contentType) {
  if (!raw) return {};
  if ((contentType || '').includes('application/x-www-form-urlencoded')) {
    return Object.fromEntries(new URLSearchParams(raw));
  }
  return JSON.parse(raw);
}

async function readBody(req) {
  const contentType = (req.headers && req.headers['content-type']) || '';
  if (req.body !== undefined && req.body !== null) {
    return typeof req.body === 'string' ? parseBody(req.body, contentType) : req.body;
  }
  const chunks = [];
  let size = 0;
  for await (const chunk of req) {
    size += chunk.length;
    if (size > MAX_BODY) throw new Error('body-too-large');
    chunks.push(chunk);
  }
  const raw = Buffer.concat(chunks).toString('utf-8');
  return parseBody(raw, contentType);
}

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  res.setHeader('Vary', 'Origin');

  if (req.method === 'OPTIONS') {
    res.statusCode = 204;
    return res.end();
  }
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST, OPTIONS');
    return json(res, 405, { ok: false, error: 'method-not-allowed' });
  }

  let data;
  try {
    data = await readBody(req);
  } catch {
    return json(res, 400, { ok: false, error: 'invalid-json' });
  }

  const name = String(data.name || '').trim().slice(0, 100);
  const email = String(data.email || '').trim().slice(0, 200);
  const subject = String(data.subject || '').trim().slice(0, 200) || 'Portfolio contact';
  const message = String(data.message || '').trim().slice(0, 5000);
  const website = String(data.website || '').trim(); // honeypot — bots fill this

  if (website) {
    // Silently accept: looks successful to the bot, nothing is sent.
    return json(res, 200, { ok: true });
  }
  if (!name || !EMAIL_RE.test(email) || message.length < 10) {
    return json(res, 400, { ok: false, error: 'invalid-fields' });
  }
  if (rateLimited(clientIp(req))) {
    return json(res, 429, { ok: false, error: 'rate-limited' });
  }

  const apiKey = (process.env.RESEND_API_KEY || '').trim();
  if (!apiKey) {
    return json(res, 503, { ok: false, error: 'not-configured' });
  }

  const to = (process.env.CONTACT_TO || OWNER_EMAIL).trim();
  const from = (process.env.CONTACT_FROM || 'Portfolio Contact <onboarding@resend.dev>').trim();

  try {
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email,
        subject: `[Portfolio] ${subject}`,
        text: `Name: ${name}\nEmail: ${email}\n\n${message}`
      })
    });
    if (!r.ok) {
      return json(res, 502, { ok: false, error: 'send-failed' });
    }
    return json(res, 200, { ok: true });
  } catch {
    return json(res, 502, { ok: false, error: 'send-failed' });
  }
}
