/**
 * Netlify Function: contact
 * Port of api/contact.js (Vercel) for dual-deploy.
 * POST /api/contact (redirected here by netlify.toml) sends the portfolio
 * contact-form message via Resend. Configure RESEND_API_KEY (+ optional
 * CONTACT_TO / CONTACT_FROM) in Netlify environment variables; without a
 * key it returns 503 and the frontend falls back to a prefilled mailto.
 */

const OWNER_EMAIL = 'mohammed.tarek.abdelhady.ali@gmail.com';
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const RATE_LIMIT = 5;
const RATE_WINDOW_MS = 10 * 60 * 1000;
const hits = new Map();

function json(obj, code = 200) {
  return new Response(JSON.stringify(obj), {
    status: code,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type'
    }
  });
}

function rateLimited(ip) {
  const now = Date.now();
  const arr = (hits.get(ip) || []).filter((t) => now - t < RATE_WINDOW_MS);
  arr.push(now);
  hits.set(ip, arr);
  return arr.length > RATE_LIMIT;
}

export default async function handler(req) {
  if (req.method === 'OPTIONS') return new Response(null, { status: 204 });
  if (req.method !== 'POST') return json({ ok: false, error: 'method-not-allowed' }, 405);

  let data;
  try {
    const ct = req.headers.get('content-type') || '';
    if (ct.includes('application/x-www-form-urlencoded')) {
      data = Object.fromEntries(new URLSearchParams(await req.text()));
    } else {
      data = await req.json();
    }
  } catch {
    return json({ ok: false, error: 'invalid-json' }, 400);
  }

  const name = String(data.name || '').trim().slice(0, 100);
  const email = String(data.email || '').trim().slice(0, 200);
  const subject = String(data.subject || '').trim().slice(0, 200) || 'Portfolio contact';
  const message = String(data.message || '').trim().slice(0, 5000);
  if (String(data.website || '').trim()) return json({ ok: true }); // honeypot

  if (!name || !EMAIL_RE.test(email) || message.length < 10) {
    return json({ ok: false, error: 'invalid-fields' }, 400);
  }
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
  if (rateLimited(ip)) return json({ ok: false, error: 'rate-limited' }, 429);

  const apiKey = (process.env.RESEND_API_KEY || '').trim();
  if (!apiKey) return json({ ok: false, error: 'not-configured' }, 503);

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
    if (!r.ok) return json({ ok: false, error: 'send-failed' }, 502);
    return json({ ok: true });
  } catch {
    return json({ ok: false, error: 'send-failed' }, 502);
  }
}
