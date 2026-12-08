import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS } from '../constants';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-paper/95 backdrop-blur border-b border-ink/10">
      {/* HashRouter owns the URL hash, so the skip link moves focus itself instead of navigating */}
      <a
        href="#conteudo"
        onClick={e => { e.preventDefault(); document.getElementById('conteudo')?.focus(); }}
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 btn btn-solid">
        Pular para o conteúdo
      </a>
      <nav className="max-w-6xl mx-auto px-6 md:px-10 h-16 flex items-center justify-between" aria-label="Principal">
        <Link to="/" className="text-lg tracking-display font-medium" onClick={() => setIsOpen(false)}>
          Guilherme Araújo
        </Link>

        <ul className="hidden md:flex items-center gap-8">
          {NAV_ITEMS.map(item => (
            <li key={item.path}>
              <NavLink to={item.path} className="draw py-2">
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={() => setIsOpen(o => !o)}
          aria-expanded={isOpen}
          aria-controls="menu-celular"
          className="md:hidden -mr-2 h-11 w-11 inline-flex items-center justify-center rounded-[10px]"
        >
          <span className="sr-only">{isOpen ? 'Fechar menu' : 'Abrir menu'}</span>
          {isOpen ? <X size={24} aria-hidden /> : <Menu size={24} aria-hidden />}
        </button>
      </nav>

      {isOpen && (
        <ul id="menu-celular" className="md:hidden border-t border-ink/10 px-6 py-3">
          {NAV_ITEMS.map(item => (
            <li key={item.path}>
              <NavLink to={item.path} onClick={() => setIsOpen(false)} className="block py-3 text-lg">
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
};

export default Navbar;
