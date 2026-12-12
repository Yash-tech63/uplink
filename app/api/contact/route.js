import { NextResponse } from 'next/server';
export const runtime = 'nodejs';
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const clean = (s, n) => String(s ?? '').replace(/[\r\n]+/g, ' ').trim().slice(0, n);

export async function POST(req) {
  let b;
  try { b = await req.json(); } catch { return NextResponse.json({ error: 'Invalid request.' }, { status: 400 }); }
  if (b.website) return NextResponse.json({ ok: true }); // honeypot: bots fill this hidden field
  const name = clean(b.name, 120), email = clean(b.email, 200), phone = clean(b.phone, 40), service = clean(b.service, 60);
  const message = String(b.message ?? '').trim().slice(0, 4000);
  if (!name || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return NextResponse.json({ error: 'Please enter your name and a valid email.' }, { status: 400 });
  const key = process.env.RESEND_API_KEY;
  if (!key) return NextResponse.json({ error: 'Email service is not configured yet.' }, { status: 500 });
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM || 'Uplink Website <onboarding@resend.dev>',
      to: [process.env.CONTACT_TO || 'enterpriseuplink@gmail.com'],
      reply_to: email,
      subject: `New enquiry: ${service || 'General'} – ${name}`,
      html: `<h2>New website enquiry</h2><p><b>Name:</b> ${esc(name)}<br><b>Email:</b> ${esc(email)}<br><b>Phone:</b> ${esc(phone) || '–'}<br><b>Interested in:</b> ${esc(service)}</p><p style="white-space:pre-wrap">${esc(message) || '(no details provided)'}</p>`,
    }),
  });
  if (!res.ok) { console.error('Resend error', res.status, await res.text()); return NextResponse.json({ error: 'Could not send your message. Please try again or call us.' }, { status: 502 }); }
  return NextResponse.json({ ok: true });
}
