import { asset } from '@/lib/asset';
import { focus, metrics, profile } from '@/lib/data';
import { ArrowIcon, DownloadIcon } from './Icons';
import Platform from './Platform';
import Spotlight from './Spotlight';

export default function Hero() {
  return (
    <header id="top" className="relative overflow-hidden bg-wash">
      <div
        aria-hidden
        className="dot-grid pointer-events-none absolute inset-x-0 top-0 h-[620px] [mask-image:radial-gradient(85%_75%_at_50%_-5%,black,transparent)]"
      />
      <Spotlight />

      <div className="relative mx-auto max-w-6xl px-6 pt-32 pb-16 sm:px-8 sm:pt-40 sm:pb-24">
        <div className="grid items-center gap-x-10 gap-y-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,29rem)]">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1 text-xs text-muted">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
              </span>
              {profile.role} at {profile.company}
            </p>

            <h1 className="mt-7 max-w-[16ch] text-[2.75rem] sm:text-[4rem]">
              {profile.headline}
            </h1>

            <p className="mt-7 max-w-[58ch] text-lg leading-relaxed text-muted sm:text-xl">
              {profile.standfirst}
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-3">
              <a
                href={asset(profile.cvUrl)}
                className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-white transition-transform duration-150 ease-out-expo hover:opacity-90 active:scale-[0.97]"
              >
                <DownloadIcon className="h-4 w-4" />
                Download CV
              </a>
              <a
                href={`mailto:${profile.email}`}
                className="group inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 text-sm font-medium transition-colors duration-200 hover:border-line-strong hover:bg-raised"
              >
                {profile.email}
                <ArrowIcon className="h-3.5 w-3.5 transition-transform duration-200 ease-out-expo group-hover:translate-x-0.5" />
              </a>
            </div>
          </div>
          <Platform />
        </div>

        <dl className="mt-16 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-line pt-8 sm:grid-cols-4">
          {metrics.map((metric) => (
            <div key={metric.label}>
              <dt className="font-mono text-2xl font-medium tracking-tight tabular-nums sm:text-3xl">
                {metric.value}
              </dt>
              <dd className="mt-1.5 max-w-[18ch] text-sm leading-snug text-dim">
                {metric.label}
              </dd>
            </div>
          ))}
        </dl>

        <ul className="label mt-10 flex flex-wrap gap-x-2 gap-y-2">
          {focus.map((item) => (
            <li
              key={item}
              className="rounded-md border border-line bg-surface px-2 py-1"
            >
              {item}
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
