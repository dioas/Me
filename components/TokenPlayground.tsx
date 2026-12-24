'use client';

import { useState } from 'react';
import { tokenDefaults, tokenRamp } from '@/lib/data';

export default function TokenPlayground() {
  const [hue, setHue] = useState(tokenDefaults.hue);
  const [radius, setRadius] = useState(tokenDefaults.radius);

  const apply = (nextHue: number, nextRadius: number) => {
    setHue(nextHue);
    setRadius(nextRadius);
    const { style } = document.documentElement;
    style.setProperty('--hue', String(nextHue));
    style.setProperty('--radius', `${nextRadius}px`);
  };

  const isDefault =
    hue === tokenDefaults.hue && radius === tokenDefaults.radius;

  return (
    <div>
      <div className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
        <label className="block">
          <span className="flex justify-between font-mono text-xs text-muted">
            --hue <output>{hue}</output>
          </span>
          <input
            type="range"
            min={0}
            max={360}
            value={hue}
            onChange={(e) => apply(Number(e.target.value), radius)}
            className="slider slider-hue mt-3"
          />
        </label>
        <label className="block">
          <span className="flex justify-between font-mono text-xs text-muted">
            --radius <output>{radius}px</output>
          </span>
          <input
            type="range"
            min={0}
            max={32}
            value={radius}
            onChange={(e) => apply(hue, Number(e.target.value))}
            className="slider mt-3"
          />
        </label>
      </div>

      <div className="mt-7 flex flex-wrap items-center gap-1.5">
        <ul className="contents">
          {tokenRamp.map((token) => (
            <li
              key={token.name}
              className="flex items-center gap-2 rounded-md border border-line bg-canvas py-1.5 pr-2.5 pl-1.5"
            >
              <span
                aria-hidden
                className="h-4 w-4 rounded-[4px] border border-line-strong"
                style={{ background: `var(${token.variable})` }}
              />
              <span className="font-mono text-[0.6875rem] text-dim">
                {token.name}
              </span>
            </li>
          ))}
        </ul>
        <button
          type="button"
          disabled={isDefault}
          onClick={() => apply(tokenDefaults.hue, tokenDefaults.radius)}
          className="ml-auto rounded-md px-2.5 py-1.5 text-sm text-accent-text transition-opacity duration-200 hover:underline disabled:pointer-events-none disabled:opacity-0"
        >
          Reset
        </button>
      </div>
    </div>
  );
}
