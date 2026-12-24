'use client';

import { useEffect, useState } from 'react';
import { asset } from '@/lib/asset';
import { navLinks, profile, tmii } from '@/lib/data';
import { MapIcon } from './Icons';
import ThemeToggle from './ThemeToggle';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeHref, setActiveHref] = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const href = `#${entry.target.id}`;
          if (entry.isIntersecting) setActiveHref(href);
          else setActiveHref((prev) => (prev === href ? '' : prev));
        });
      },
      { rootMargin: '-45% 0px -54% 0px' },
    );
    navLinks.forEach(({ href }) => {
      const section = document.querySelector(href);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMenuOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  const shellTone =
    scrolled || menuOpen
      ? 'border-line bg-canvas/70 backdrop-blur-xl'
      : 'border-transparent bg-transparent';

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-3 sm:px-6 sm:pt-4">
      <div
        className={`ease-out-expo relative mx-auto max-w-6xl overflow-clip rounded-3xl border transition-all duration-300 ${shellTone}`}
      >
        <nav className="flex items-center justify-between gap-4 px-4 py-2 sm:px-5">
          <a
            href="#top"
            className="flex items-center gap-2.5 text-sm font-medium tracking-tight"
          >
            <span
              aria-hidden
              className="bg-accent grid h-6 w-6 place-items-center rounded-md font-mono text-[0.6875rem] font-semibold text-white"
            >
              D
            </span>
            {/* Stays in the accessibility tree on mobile, where the mark alone
                would leave the link without a name. */}
            <span className="sr-only sm:not-sr-only">{profile.name}</span>
          </a>

          <div className="flex items-center gap-1">
            <div className="hidden items-center md:flex">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  aria-current={activeHref === link.href ? 'location' : undefined}
                  className="text-muted hover:text-text aria-[current]:bg-raised aria-[current]:text-text rounded-full px-3 py-1.5 text-sm transition-colors duration-200"
                >
                  {link.label}
                </a>
              ))}
              <a
                href={asset(tmii.href)}
                className="text-accent-text bg-accent-soft hover:text-text ml-1 inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm transition-colors duration-200"
              >
                <MapIcon className="h-3.5 w-3.5" />
                {tmii.navLabel}
              </a>
            </div>

            <div className="bg-line mx-1 hidden h-4 w-px md:block" />

            <ThemeToggle />

            <a
              href={asset(profile.cvUrl)}
              className="bg-text text-canvas ease-out-expo ml-1 rounded-full px-3.5 py-1.5 text-sm font-medium transition-transform duration-150 hover:opacity-90 active:scale-[0.97]"
            >
              CV
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              aria-label="Toggle navigation"
              className="border-line text-muted hover:border-line-strong hover:text-text ml-1 grid h-8 w-8 place-items-center rounded-full border transition-colors duration-200 md:hidden"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.8}
                strokeLinecap="round"
                aria-hidden
                className="h-4 w-4"
              >
                {menuOpen ? (
                  <path d="m6 6 12 12M18 6 6 18" />
                ) : (
                  <path d="M4 8h16M4 16h16" />
                )}
              </svg>
            </button>
          </div>
        </nav>

        {menuOpen && (
          <div id="mobile-nav" className="border-line border-t px-3 py-2 md:hidden">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="text-muted hover:bg-raised hover:text-text block rounded-xl px-3 py-2.5 text-sm transition-colors duration-200"
              >
                {link.label}
              </a>
            ))}
            <a
              href={asset(tmii.href)}
              className="text-accent-text hover:bg-raised flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm transition-colors duration-200"
            >
              <MapIcon className="h-4 w-4" />
              {tmii.navLabel}
            </a>
          </div>
        )}
        <div
          aria-hidden
          className="scroll-progress bg-accent absolute inset-x-0 bottom-0 h-0.5"
        />
      </div>
    </header>
  );
}
