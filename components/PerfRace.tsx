'use client';

import { useState } from 'react';

const MS_PER_PERCENT = 26;
const lanes = [
  { label: 'Before', share: 100, value: '100%', bar: 'bg-line-strong' },
  { label: 'After', share: 60, value: '~60%', bar: 'bg-pop' },
];

export default function PerfRace() {
  const [run, setRun] = useState(0);

  return (
    <div>
      <ul className="space-y-4">
        {lanes.map((lane) => (
          <li key={lane.label}>
            <div className="flex justify-between text-sm">
              <span className="text-muted">{lane.label}</span>
              <span className="font-mono tabular-nums">{lane.value}</span>
            </div>
            <div className="mt-2 h-3 overflow-hidden rounded-full bg-raised">
              <div
                key={run}
                className={`h-full rounded-full ${lane.bar} ${run > 0 ? 'race-bar' : ''}`}
                style={{
                  width: `${lane.share}%`,
                  animationDuration: `${lane.share * MS_PER_PERCENT}ms`,
                }}
              />
            </div>
          </li>
        ))}
      </ul>
      <button
        type="button"
        onClick={() => setRun((n) => n + 1)}
        className="mt-6 rounded-full border border-line-strong px-4 py-2 text-sm font-medium transition duration-150 ease-out-expo hover:bg-raised active:scale-[0.97]"
      >
        {run > 0 ? 'Race again' : 'Race them'}
      </button>
    </div>
  );
}
