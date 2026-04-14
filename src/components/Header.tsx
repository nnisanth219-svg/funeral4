'use client';
import React, { useState, useEffect } from 'react';
import AppLogo from '@/components/ui/AppLogo';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const links = [
    { label: 'About Us', href: '#origin' },
    { label: 'Why Trees Matter', href: '#ecology' },
    { label: 'Our Species', href: '#species' },
    { label: 'Memorials', href: '#stories' },
  ];

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        scrolled
          ? 'py-3 backdrop-blur-md bg-mist/90 border-b border-fern/20 shadow-sm'
          : 'py-5 bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 group">
          <AppLogo
            size={32}
            text="Living Grove"
            iconName="HeartIcon"
            className="opacity-90 group-hover:opacity-100 transition-opacity"
          />
        </a>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium" style={{ color: 'var(--fern-dark)' }}>
          {links?.map((l) => (
            <a
              key={l?.href}
              href={l?.href}
              className="hover:text-moss transition-colors duration-200 tracking-wide"
              style={{ color: 'var(--fern-dark)' }}
              onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--moss)')}
              onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--fern-dark)')}
            >
              {l?.label}
            </a>
          ))}
        </div>

        {/* CTA */}
        <a
          href="#guide"
          className="hidden md:inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-xs font-semibold tracking-widest uppercase transition-all duration-300 btn-shimmer"
          style={{ background: 'var(--moss)', color: 'var(--mist)' }}
        >
          Begin a Memorial
        </a>

        {/* Mobile hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span className={`block w-5 h-0.5 transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} style={{ background: 'var(--stone)' }} />
          <span className={`block w-5 h-0.5 transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} style={{ background: 'var(--stone)' }} />
          <span className={`block w-5 h-0.5 transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} style={{ background: 'var(--stone)' }} />
        </button>
      </div>
      {/* Mobile menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-500 ${menuOpen ? 'max-h-64 opacity-100' : 'max-h-0 opacity-0'}`}
        style={{ background: 'var(--mist)' }}
      >
        <div className="px-6 py-4 flex flex-col gap-4 border-t" style={{ borderColor: 'var(--fern-light)' }}>
          {links?.map((l) => (
            <a
              key={l?.href}
              href={l?.href}
              className="text-sm font-medium tracking-wide py-1"
              style={{ color: 'var(--stone-mid)' }}
              onClick={() => setMenuOpen(false)}
            >
              {l?.label}
            </a>
          ))}
          <a
            href="#guide"
            className="mt-2 px-5 py-2.5 rounded-lg text-xs font-semibold tracking-widest uppercase text-center btn-shimmer"
            style={{ background: 'var(--moss)', color: 'var(--mist)' }}
            onClick={() => setMenuOpen(false)}
          >
            Begin a Memorial
          </a>
        </div>
      </div>
    </nav>
  );
}