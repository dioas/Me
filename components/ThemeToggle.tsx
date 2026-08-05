'use client';

import { MoonIcon, SunIcon } from './Icons';

export default function ThemeToggle() {
  const toggle = () => {
    const isLight = document.documentElement.classList.toggle('light');
    localStorage.setItem('theme', isLight ? 'light' : 'dark');
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Toggle colour theme"
      className="grid h-8 w-8 place-items-center rounded-full border border-line text-muted transition-colors duration-200 hover:border-line-strong hover:text-text"
    >
      {/* Icon choice is pure CSS off the .light class, so it is correct on the
          first paint and cannot mismatch during hydration. */}
      <SunIcon className="h-4 w-4 light:hidden" />
      <MoonIcon className="hidden h-4 w-4 light:block" />
    </button>
  );
}
