'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="nav">
      <div className="container header-container">
        <Link href="/" className="logo-link">
          <img className="logo" src="/images/logo.png" alt="Coral Food" />
          <span className="logo-text">Coral Food</span>
        </Link>

        {/* Menu Mobile Toggle */}
        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <nav className={`links ${menuOpen ? 'open' : ''}`}>
          <Link href="/" className="link-item" onClick={() => setMenuOpen(false)}>
             Inicio
          </Link>
          <Link href="/menu" className="link-item" onClick={() => setMenuOpen(false)}>
             Menu
          </Link>
          <Link href="/sobre" className="link-item" onClick={() => setMenuOpen(false)}>
             Sobre
          </Link>
          <Link href="/contato" className="link-item" onClick={() => setMenuOpen(false)}>
             Contato
          </Link>
          <Link href="/cliente/login" className="link-item" onClick={() => setMenuOpen(false)}>
             Login
          </Link>
        </nav>

        <Link className="btn reserve-btn" href="/reserva">
          Reservar Mesa
        </Link>
      </div>
    </header>
  );
}
