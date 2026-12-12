import { Chars, Words } from './Text';
export const Card = ({ t, p, children }) => (<article className="card" data-r><div className="dot" /><h3>{t}</h3>{p && <p>{p}</p>}{children}</article>);
export const Timeline = ({ items }) => (<div className="tl"><i />{items.map(([t, p], i) => (<div className="st" data-n={`0${i + 1}`} data-r key={t}><h3>{t}</h3><p>{p}</p></div>))}</div>);
export const Pin = ({ label, words }) => (<section className="pin"><small>{label}</small>{words.map((w) => <h2 key={w}>{w}</h2>)}</section>);
export const Orbit = ({ items, title, sub }) => (
  <div className="orbwrap"><div className="orb">{items.map((t, i) => { const r = (360 / items.length) * i; return (
    <div className="slot" key={t} style={{ transform: `rotate(${r}deg) translateY(calc(min(220px,40vw) * -1)) rotate(${-r}deg)` }}><div className="cw"><div className="chip"><span>{t}</span></div></div></div>); })}</div>
    <div className="core"><div><b>{title}</b><small>{sub}</small></div></div></div>);
export const Hero = ({ eyebrow, title, lead, cta, orbit }) => (
  <section className="ihero" style={{ paddingTop: 150, minHeight: '100vh', display: 'grid', gap: 40, alignItems: 'center' }}>
    <div><span className="eb">{eyebrow}</span><h1 className="h2" style={{ fontSize: 'clamp(36px,5.6vw,84px)', maxWidth: '12ch' }} data-h><Chars text={title} /></h1>
      <p className="lead" data-r>{lead}</p><div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 30 }}>{cta}</div></div>{orbit}</section>);
export { Words };
