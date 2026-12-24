'use client';

import { useEffect, useState } from 'react';
import type { CSSProperties } from 'react';
import { architecture, hueShifts } from '@/lib/data';
import Segmented from './Segmented';

type Mode = 'federated' | 'train';
type Point = [x: number, y: number, z: number];

const MODES = [
  { value: 'federated', label: 'Module Federation' },
  { value: 'train', label: 'Release train' },
] as const;

const CELL = 100;
const GAP = 18;
const MARGIN = 24;
const SLAB = { width: 384, depth: 266, height: 20 };
const BLOCK_HEIGHTS = [84, 58, 42, 66, 34];

const project = ([x, y, z]: Point) =>
  [(x - y) * 0.866, (x + y) * 0.5 - z] as const;

const polygon = (...points: Point[]) =>
  points.map((point) => project(point).join(',')).join(' ');

function prism(x: number, y: number, z: number, w: number, d: number, h: number) {
  const top = z + h;
  return {
    top: polygon([x, y, top], [x + w, y, top], [x + w, y + d, top], [x, y + d, top]),
    left: polygon([x, y + d, top], [x + w, y + d, top], [x + w, y + d, z], [x, y + d, z]),
    right: polygon([x + w, y, top], [x + w, y + d, top], [x + w, y + d, z], [x + w, y, z]),
  };
}

const cellOrigin = (i: number) => ({
  x: MARGIN + (i % 3) * (CELL + GAP),
  y: MARGIN + Math.floor(i / 3) * (CELL + GAP),
});

const blocks = architecture.domains.map((name, i) => {
  const { x, y } = cellOrigin(i);
  const height = BLOCK_HEIGHTS[i];
  const [labelX, labelY] = project([x + 14, y + CELL / 2 + 7, height]);
  const [versionX, versionY] = project([x + 12, y + CELL, height - 22]);
  return {
    name,
    faces: prism(x, y, 0, CELL, CELL, height),
    base: polygon([x, y, 0], [x + CELL, y, 0], [x + CELL, y + CELL, 0], [x, y + CELL, 0]),
    labelTransform: `matrix(.866 .5 -.866 .5 ${labelX} ${labelY})`,
    versionTransform: `matrix(.866 .5 0 1 ${versionX} ${versionY})`,
  };
});

const slab = prism(0, 0, -SLAB.height, SLAB.width, SLAB.depth, SLAB.height);
const spare = cellOrigin(blocks.length);
const spareSlot = polygon(
  [spare.x, spare.y, 0],
  [spare.x + CELL, spare.y, 0],
  [spare.x + CELL, spare.y + CELL, 0],
  [spare.x, spare.y + CELL, 0],
);

export default function Platform() {
  const [mode, setMode] = useState<Mode>('federated');
  const [releases, setReleases] = useState(() => blocks.map(() => 0));
  const [lit, setLit] = useState<number[]>([]);
  const [status, setStatus] = useState('Pick a squad and ship it.');

  const release = (targets: number[]) => {
    setLit(targets);
    setReleases((prev) => prev.map((n, i) => (targets.includes(i) ? n + 1 : n)));
  };

  const ship = (index: number) => {
    const { name } = blocks[index];
    if (mode === 'train') {
      release(blocks.map((_, i) => i));
      setStatus(`${name} was ready, so all five had to go together.`);
      return;
    }
    release([index]);
    setStatus(`${name} shipped. The other four never moved.`);
  };

  useEffect(() => {
    const hint = setTimeout(() => release([1]), 1200);
    return () => clearTimeout(hint);
  }, []);

  return (
    <figure className="min-w-0">
      <svg
        viewBox="-236 -92 576 446"
        aria-hidden
        className="platform block w-full overflow-visible"
      >
        <g className="platform-slab">
          <polygon points={slab.left} className="face-left" />
          <polygon points={slab.right} className="face-right" />
          <polygon points={slab.top} className="face-top" />
          <polygon points={spareSlot} className="platform-slot" />
        </g>
        {blocks.map((block, i) => (
          <g
            key={`${block.name}-${releases[i]}`}
            onClick={() => ship(i)}
            style={{ '--shift': hueShifts[i] } as CSSProperties}
            className={`platform-block ${lit.includes(i) ? 'is-lit' : ''} ${releases[i] > 0 ? 'is-shipping' : ''}`}
          >
            <polygon points={block.base} className="platform-ring" />
            <g className="platform-body">
              <polygon points={block.faces.left} className="face-left" />
              <polygon points={block.faces.right} className="face-right" />
              <polygon points={block.faces.top} className="face-top" />
              <text transform={block.labelTransform} className="platform-label">
                {block.name}
              </text>
              <text transform={block.versionTransform} className="platform-version">
                v1.{releases[i]}
              </text>
            </g>
          </g>
        ))}
      </svg>

      <figcaption className="mt-6 flex flex-col items-start gap-4">
        <Segmented
          legend="Release model"
          options={MODES}
          value={mode}
          onChange={setMode}
        />
        <div className="flex flex-wrap gap-1.5">
          {blocks.map((block, i) => (
            <button
              key={block.name}
              type="button"
              onClick={() => ship(i)}
              className="rounded-md border border-line bg-surface px-2.5 py-1.5 text-sm text-muted transition duration-150 ease-out-expo hover:border-line-strong hover:text-text active:scale-95"
            >
              <span className="sr-only">Ship </span>
              {block.name}
            </button>
          ))}
        </div>
        <p aria-live="polite" className="min-h-6 text-sm text-dim">
          {status}
        </p>
      </figcaption>
    </figure>
  );
}
