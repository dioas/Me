'use client';

import { useEffect, useRef, useState } from 'react';
import { useOnceVisible } from '@/lib/useOnceVisible';
import VisualFrame from './VisualFrame';

const AFTER_DONE = 60;
const AFTER_USEFUL = 24;
const PLAY_MS = 3600;

type PhoneProps = { label: string; useful: number; done: number; time: number };

function Phone({ label, useful, done, time }: PhoneProps) {
  const top = time >= useful ? 'is-loaded' : '';
  const rest = time >= done ? 'is-loaded' : '';
  let status = 'Blank screen';
  if (time >= useful) status = 'Usable, still loading';
  if (time >= done) status = 'Done';

  return (
    <div className="min-w-0 max-w-52 flex-1">
      <div aria-hidden className="phone">
        {time < useful && <span className="phone-spinner" />}
        <span className={`phone-part h-5 bg-accent ${top}`} />
        <span
          className={`phone-part h-8 border border-line-strong bg-surface ${top}`}
        />
        <span className={`phone-part phone-card ${top}`}>
          <i /> <b>Rp 850k</b>
        </span>
        <span className={`phone-part phone-card ${top}`}>
          <i /> <b>Rp 920k</b>
        </span>
        <span className={`phone-part h-14 bg-accent-soft ${rest}`} />
        <span className={`phone-part h-3 w-3/4 bg-line ${rest}`} />
        <span className={`phone-part h-3 w-1/2 bg-line ${rest}`} />
      </div>
      <p className="mt-3 text-center font-medium">{label}</p>
      <p className="text-center text-sm text-muted">{status}</p>
    </div>
  );
}

export default function LoadingVisual() {
  const [time, setTime] = useState(AFTER_DONE);
  const frame = useRef(0);

  const play = () => {
    cancelAnimationFrame(frame.current);
    const start = performance.now();
    const step = (now: number) => {
      const next = Math.min(100, ((now - start) / PLAY_MS) * 100);
      setTime(Math.max(0, next));
      if (next < 100) frame.current = requestAnimationFrame(step);
    };
    frame.current = requestAnimationFrame(step);
  };

  const scrub = (next: number) => {
    cancelAnimationFrame(frame.current);
    setTime(next);
  };

  const ref = useOnceVisible<HTMLElement>(play, 500);
  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  return (
    <VisualFrame
      ref={ref}
      controls={
        <button
          type="button"
          onClick={play}
          className="rounded-full bg-accent px-4 py-2 text-sm font-medium text-white transition duration-150 ease-out-expo hover:opacity-90 active:scale-[0.97]"
        >
          Load both again
        </button>
      }
      caption="The page became useful before it became complete."
      note="Prices and the order things appear in are illustrative. The finish line, about 40% earlier, is the measured part."
    >
      <div className="flex justify-center gap-3 sm:gap-14">
        <Phone label="Before" useful={100} done={100} time={time} />
        <Phone
          label="After"
          useful={AFTER_USEFUL}
          done={AFTER_DONE}
          time={time}
        />
      </div>
      <label className="mx-auto mt-7 block max-w-md">
        <span className="flex justify-between text-sm text-muted">
          Drag through the load
          <output className="font-mono tabular-nums">
            {Math.round(time)}%
          </output>
        </span>
        <input
          type="range"
          min={0}
          max={100}
          value={Math.round(time)}
          onChange={(e) => scrub(Number(e.target.value))}
          className="slider mt-3"
        />
      </label>
    </VisualFrame>
  );
}
