import { useState } from 'react';
import Logo from './Logo.jsx';
import { contacts, phoneHref } from '../contacts.js';
import { pageUrl } from '../paths.js';

const links = [
  { href: '#about', label: 'О компании' },
  { href: '#types', label: 'Виды потолков' },
  { href: '#region', label: 'География' },
  { href: '#process', label: 'Как работаем' },
  { href: '#contacts', label: 'Контакты' },
];

export default function Header({ inner = false }) {
  const [open, setOpen] = useState(false);
  const prefix = inner ? pageUrl('/') : '';

  return (
    <header className="header">
      <div className="container header-inner">
        <Logo href={inner ? pageUrl('/') : '#top'} />
        <nav className={`nav ${open ? 'is-open' : ''}`}>
          {links.map((link) => (
            <a key={link.href} href={`${prefix}${link.href}`} onClick={() => setOpen(false)}>
              {link.label}
            </a>
          ))}
          <a
            className="btn btn-small"
            href={inner && !contacts.phoneTel ? `${pageUrl('/')}#contacts` : phoneHref()}
            onClick={() => setOpen(false)}
          >
            {contacts.phoneDisplay}
          </a>
        </nav>
        <button
          className="menu-btn"
          type="button"
          aria-label="Открыть меню"
          onClick={() => setOpen((value) => !value)}
        >
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}
