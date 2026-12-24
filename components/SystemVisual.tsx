'use client';

import { useState } from 'react';
import type { CSSProperties } from 'react';
import Segmented from './Segmented';
import VisualFrame from './VisualFrame';
import { useOnceVisible } from '@/lib/useOnceVisible';

type Stage = 'before' | 'after';

const STAGES = [
  { value: 'before', label: 'Before' },
  { value: 'after', label: 'With the system' },
] as const;

const CAPTIONS: Record<Stage, string> = {
  before: 'Every squad drew its own buttons, date pickers and forms.',
  after: 'Same screens, one set of tokens and components.',
};

const shared: CSSProperties = {
  background: 'var(--accent)',
  color: '#ffffff',
  borderRadius: 'min(var(--radius), 18px)',
  borderColor: 'var(--line-strong)',
  height: 40,
  letterSpacing: 0,
  fontWeight: 500,
};

const screens: {
  squad: string;
  field: string;
  date: string;
  action: string;
  sharedAction?: string;
  legacy: CSSProperties;
}[] = [
  {
    squad: 'Flights',
    field: 'Jakarta to Bali',
    date: '12 Jan',
    action: 'Search flights',
    legacy: {
      background: '#c2410c',
      color: '#ffffff',
      borderRadius: 0,
      borderColor: '#c2410c',
      height: 48,
      letterSpacing: 0,
      fontWeight: 700,
    },
  },
  {
    squad: 'Hotels',
    field: 'Ubud',
    date: '12/01/26',
    action: 'Find a room',
    legacy: {
      background: '#0f766e',
      color: '#ffffff',
      borderRadius: 24,
      borderColor: '#5eaaa3',
      height: 36,
      letterSpacing: 0,
      fontWeight: 400,
    },
  },
  {
    squad: 'Trains',
    field: 'Gambir',
    date: 'Mon, 12',
    action: 'GO',
    sharedAction: 'Search trains',
    legacy: {
      background: '#e5e5e5',
      color: '#262626',
      borderRadius: 4,
      borderColor: '#737373',
      height: 30,
      letterSpacing: 3,
      fontWeight: 700,
    },
  },
  {
    squad: 'Events',
    field: 'Concerts',
    date: 'Jan 12th',
    action: 'Get tickets',
    legacy: {
      background: '#facc15',
      color: '#1c1917',
      borderRadius: 12,
      borderColor: '#a855f7',
      height: 44,
      letterSpacing: 0.5,
      fontWeight: 800,
    },
  },
];

export default function SystemVisual() {
  const [stage, setStage] = useState<Stage>('before');
  const ref = useOnceVisible<HTMLElement>(() => setStage('after'), 2200);

  return (
    <VisualFrame
      ref={ref}
      controls={
        <Segmented
          legend="Stage"
          options={STAGES}
          value={stage}
          onChange={setStage}
        />
      }
      caption={CAPTIONS[stage]}
      note="Drawn for this page, not real product screens. The buttons follow the colour and radius sliders above."
    >
      <div
        aria-hidden
        className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4"
      >
        {screens.map((screen, i) => {
          const style = stage === 'before' ? screen.legacy : shared;
          const box = {
            borderRadius: style.borderRadius,
            borderColor: style.borderColor,
            height: style.height,
          };
          const delay = { transitionDelay: `${i * 90}ms` };
          return (
            <div
              key={screen.squad}
              className="rounded-xl border border-line bg-surface p-3 sm:p-4"
            >
              <p className="text-sm font-medium">{screen.squad}</p>
              <div className="mt-3 flex min-h-41 flex-col gap-2 text-xs sm:text-sm">
                <span
                  className="morph border bg-surface px-3 text-muted"
                  style={{ ...box, ...delay }}
                >
                  {screen.field}
                </span>
                <span
                  className="morph border bg-surface px-3 text-muted"
                  style={{ ...box, ...delay }}
                >
                  {stage === 'before' ? screen.date : '12 Jan 2026'}
                </span>
                <span
                  className="morph justify-center px-2"
                  style={{ ...style, ...delay }}
                >
                  {stage === 'after'
                    ? (screen.sharedAction ?? screen.action)
                    : screen.action}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </VisualFrame>
  );
}
