'use client';

import { useEffect, useState } from 'react';
import { asset } from '@/lib/asset';
import { tmii } from '@/lib/data';
import { ArrowIcon } from './Icons';
import Segmented from './Segmented';

type Scene = (typeof tmii.scenes)[number]['value'];

const sceneSrc = (scene: Scene) => asset(`/tmii/preview/${scene}.webp`);

function sceneInJakartaNow(): Scene {
  const hour = Number(
    new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Jakarta',
      hour: '2-digit',
      hourCycle: 'h23',
    }).format(new Date()),
  );
  if (hour >= 5 && hour < 9) return 'pagi';
  if (hour >= 9 && hour < 16) return 'siang';
  if (hour >= 16 && hour < 19) return 'senja';
  return 'malam';
}

export default function TmiiPreview() {
  const [scene, setScene] = useState<Scene>('senja');
  const [loaded, setLoaded] = useState<Scene[]>(['senja']);

  const show = (next: Scene) => {
    setLoaded((prev) => (prev.includes(next) ? prev : [...prev, next]));
    setScene(next);
  };

  useEffect(() => {
    const now = sceneInJakartaNow();
    setLoaded([now]);
    setScene(now);
  }, []);

  return (
    <article className="panel overflow-hidden">
      <div className="relative">
        <a
          href={asset(tmii.href)}
          aria-label={`Open ${tmii.title}`}
          className="group relative block aspect-[4/3] overflow-hidden bg-raised sm:aspect-video"
        >
          {loaded.map((key) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={key}
              src={sceneSrc(key)}
              alt=""
              width={1280}
              height={720}
              loading="lazy"
              className={`absolute inset-0 h-full w-full object-cover transition duration-700 ease-out-expo group-hover:scale-[1.03] ${key === scene ? 'opacity-100' : 'opacity-0'}`}
            />
          ))}
        </a>
        <div className="absolute bottom-4 left-4">
          <Segmented
            legend="Time of day in the preview"
            options={tmii.scenes}
            value={scene}
            onChange={show}
          />
        </div>
      </div>

      <div className="grid gap-x-12 gap-y-8 border-t border-line p-6 sm:p-9 lg:grid-cols-[minmax(0,1fr)_16rem]">
        <div>
          <h3 className="text-2xl sm:text-[1.875rem]">{tmii.title}</h3>
          <p className="mt-4 max-w-[62ch] text-lg leading-relaxed text-muted">
            {tmii.description}
          </p>
          <a
            href={asset(tmii.href)}
            className="group mt-7 inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-white transition duration-150 ease-out-expo hover:opacity-90 active:scale-[0.97]"
          >
            Walk around the park
            <ArrowIcon className="h-3.5 w-3.5 transition-transform duration-200 ease-out-expo group-hover:translate-x-0.5" />
          </a>
        </div>
        <dl className="grid grid-cols-3 gap-4 lg:grid-cols-1 lg:gap-5">
          {tmii.facts.map((fact) => (
            <div key={fact.label}>
              <dt className="font-mono text-2xl font-medium tracking-tight">
                {fact.value}
              </dt>
              <dd className="mt-1 text-sm leading-snug text-dim">
                {fact.label}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </article>
  );
}
