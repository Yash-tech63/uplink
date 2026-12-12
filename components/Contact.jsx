'use client';
import { useState } from 'react';
export default function Contact() {
  const [s, setS] = useState({ state: 'idle', msg: 'Your details will only be used to respond to your enquiry.' });
  async function submit(e) {
    e.preventDefault(); const f = e.currentTarget, d = Object.fromEntries(new FormData(f));
    setS({ state: 'sending', msg: 'Sending…' });
    try {
      const r = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(d) });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(j.error || 'Something went wrong.');
      f.reset(); setS({ state: 'ok', msg: 'Thank you. We have received your enquiry and will reply shortly.' });
    } catch (err) { setS({ state: 'err', msg: err.message }); }
  }
  return (
    <section id="contact" className="ctc"><div className="ct"><div>
      <span className="eb">05 / START A CONVERSATION</span><h2 className="h2" data-r>{"Let's build what's next."}</h2>
      <p className="lead" data-r>{"Tell us what you're working on. Our specialists will help you find the right path, from first conversation to full-scale delivery."}</p>
      <div className="ci" data-r><i>☎</i><div><small>CALL US</small><a href="tel:+919852111026"><b>+91 98521 11026</b></a></div></div>
      <div className="ci" data-r><i>✉</i><div><small>EMAIL US</small><a href="mailto:enterpriseuplink@gmail.com"><b>enterpriseuplink@gmail.com</b></a></div></div>
      <div className="ci" data-r><i>⌖</i><div><small>REGISTERED OFFICE</small><b>B/37, Ganga Road, Baridih,<br />Jamshedpur – 831017</b></div></div></div>
      <form onSubmit={submit} data-r style={{ '--a': 'var(--t)' }}>
        <span className="eb">ENQUIRY / 01</span><h3 style={{ fontSize: 32 }}>Request a consultation</h3>
        <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: 'absolute', left: '-9999px' }} />
        <label>Full name<input required name="name" placeholder="Your name" autoComplete="name" /></label>
        <div className="r2"><label>Email address<input required type="email" name="email" placeholder="you@company.com" autoComplete="email" /></label><label>Phone number<input name="phone" placeholder="+91 00000 00000" inputMode="tel" autoComplete="tel" /></label></div>
        <label>How can we help?<select name="service"><option>IT Services</option><option>Software &amp; Automation</option><option>Not sure yet</option></select></label>
        <label>Project details<textarea name="message" rows={4} placeholder="Tell us about your requirements..." /></label>
        <button className="btn f mag" disabled={s.state === 'sending'} style={{ justifyContent: 'center', '--a': 'var(--t)' }}>{s.state === 'sending' ? 'Sending…' : 'Send enquiry →'}</button>
        <small role="status" style={{ color: s.state === 'err' ? '#ff8a8a' : s.state === 'ok' ? 'var(--t)' : 'var(--mut)', textAlign: 'center' }}>{s.msg}</small>
      </form></div></section>
  );
}
