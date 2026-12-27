import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { company } from '../data/company';
import logo from '../assets/logo.png';

const links = [
  ['/services', 'Services'],
  ['/projects', 'Projects'],
  ['/about', 'About'],
  ['/contact', 'Contact'],
];

function Navbar() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <nav className="nav" aria-label="Main" onKeyDown={(e) => e.key === 'Escape' && close()}>
      <div className="nav-bar">
        <Link to="/" className="nav-logo" onClick={close}>
          <img src={logo} width="640" height="297" alt="Greania Build Solutions, home" />
        </Link>
        <button type="button" className="nav-toggle" aria-expanded={open} aria-controls="nav-links" onClick={() => setOpen(!open)}>
          {open ? 'Close' : 'Menu'}
        </button>
        <ul id="nav-links" className={open ? 'nav-links open' : 'nav-links'}>
          {links.map(([to, label]) => (
            <li key={to}><NavLink to={to} onClick={close}>{label}</NavLink></li>
          ))}
        </ul>
        <a className="nav-phone" href={company.tel}>{company.phone}</a>
        <Link to="/contact" className="btn btn-main nav-quote" onClick={close}>Request a quote</Link>
      </div>
    </nav>
  );
}

export default Navbar;
