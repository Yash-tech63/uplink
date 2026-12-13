import { NextResponse } from 'next/server';

export const runtime = 'nodejs';

const RATE_WINDOW_MS = 60_000;
const RATE_MAX = 5;
const UPSTREAM_TIMEOUT_MS = 8_000;
const rateStore = new Map();

const esc = (s) =>
  String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const clean = (s, n) =>
  String(s ?? '')
    .replace(/[\r\n]+/g, ' ')
    .trim()
    .slice(0, n);

function ok(message, data = {}, status = 200) {
  return NextResponse.json({ success: true, ok: true, message, data }, { status });
}

function fail(message, status = 400, errors = [], headers = {}) {
  return NextResponse.json(
    { success: false, message, error: message, errors },
    { status, headers }
  );
}

function checkRateLimit(ip) {
  const now = Date.now();
  const entry = rateStore.get(ip);
  if (!entry || now - entry.start > RATE_WINDOW_MS) {
    rateStore.set(ip, { start: now, count: 1 });
    return true;
  }
  if (entry.count >= RATE_MAX) return false;
  entry.count += 1;
  return true;
}

export async function POST(req) {
  const ip =
    req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    req.headers.get('x-real-ip') ||
    'unknown';

  if (!checkRateLimit(ip)) {
    return fail(
      'Too many requests. Please wait a minute before trying again.',
      429,
      [{ code: 'RATE_LIMITED' }],
      { 'Retry-After': '60' }
    );
  }

  let body;
  try {
    body = await req.json();
  } catch {
    return fail('Invalid JSON request payload.', 400, [{ field: 'body', message: 'Malformed JSON' }]);
  }

  if (!body || typeof body !== 'object') {
    return fail('Invalid request.', 400);
  }

  // Honeypot: bots fill this hidden field
  if (body.website) {
    return ok('Enquiry received.');
  }

  const name = clean(body.name, 120);
  const email = clean(body.email, 200);
  const phone = clean(body.phone, 40);
  const service = clean(body.service, 60);
  const message = String(body.message ?? '').trim().slice(0, 4000);

  const errors = [];
  if (!name) errors.push({ field: 'name', message: 'Full name is required.' });
  if (!email || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
    errors.push({ field: 'email', message: 'A valid email address is required.' });
  }
  if (errors.length > 0) {
    return fail('Please enter your name and a valid email.', 400, errors);
  }

  const key = process.env.RESEND_API_KEY;
  if (!key) {
    return fail('Email service is not configured yet.', 500);
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), UPSTREAM_TIMEOUT_MS);

  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      signal: controller.signal,
      headers: {
        Authorization: `Bearer ${key}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM || 'Uplink Website <onboarding@resend.dev>',
        to: [process.env.CONTACT_TO || 'enterpriseuplink@gmail.com'],
        reply_to: email,
        subject: `New enquiry: ${service || 'General'} – ${name}`,
        html: `<h2>New website enquiry</h2><p><b>Name:</b> ${esc(name)}<br><b>Email:</b> ${esc(email)}<br><b>Phone:</b> ${esc(phone) || '–'}<br><b>Interested in:</b> ${esc(service)}</p><p style="white-space:pre-wrap">${esc(message) || '(no details provided)'}</p>`,
      }),
    });

    if (!res.ok) {
      console.error('Resend upstream error status:', res.status);
      return fail('Could not send your message. Please try again or call us.', 502);
    }

    return ok('Thank you. We have received your enquiry and will reply shortly.');
  } catch (err) {
    if (err?.name === 'AbortError') {
      return fail('Request timed out while sending your enquiry. Please try again.', 504);
    }
    console.error('Contact handler failure:', err?.message || 'Unknown error');
    return fail('Could not send your message. Please try again or call us.', 500);
  } finally {
    clearTimeout(timer);
  }
}
