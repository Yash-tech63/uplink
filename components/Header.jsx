import Link from 'next/link';
import Logo from './Logo';
export default function Header() {
  return (
    <header>
      <Link href="/" className="logo" aria-label="Uplink Enterprises home"><Logo /><span><b>UPLINK</b><small>ENTERPRISES</small></span></Link>
      <nav aria-label="Main">
        <Link className="l" href="/#about">About</Link><Link className="l" href="/">Divisions</Link><Link className="l" href="/#services">Services</Link><Link className="l" href="/#approach">Approach</Link><Link className="l" href="#contact">Contact</Link>
        <a className="btn mag" href="#contact">Start a project ↗</a>
      </nav>
    </header>
  );
}
