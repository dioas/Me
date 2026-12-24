import { asset } from '@/lib/asset';
import { perfMethods, profile } from '@/lib/data';
import PerfRace from './PerfRace';
import Reveal from './Reveal';
import TokenPlayground from './TokenPlayground';

export default function Signals() {
  return (
    <section
      aria-labelledby="signals-heading"
      className="mx-auto max-w-6xl px-6 py-16 sm:px-8 sm:py-24"
    >
      <h2 id="signals-heading" className="sr-only">
        What I work on
      </h2>

      <Reveal className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <article className="panel flex flex-col p-6 sm:p-9 lg:col-span-2">
          <p className="label">Design systems</p>
          <h3 className="mt-3 text-2xl">Tokens as the contract</h3>
          <p className="mt-3 max-w-[58ch] leading-relaxed text-muted">
            Colour, type and spacing settled first, so components have something
            stable to compose against. These two sliders are this site&apos;s
            own tokens. Drag one and watch the whole page follow.
          </p>
          <div className="mt-auto pt-10">
            <TokenPlayground />
          </div>
        </article>

        <div className="panel flex overflow-hidden sm:max-lg:h-56 lg:flex-col">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={asset(profile.photo)}
            alt={`Portrait of ${profile.name}`}
            width={400}
            height={400}
            className="aspect-square w-2/5 object-cover object-[50%_65%] sm:max-lg:w-56 lg:aspect-[4/3] lg:w-full"
          />
          <div className="self-center p-6 lg:self-stretch lg:border-t lg:border-line">
            <p className="font-medium">{profile.name}</p>
            <p className="mt-1 text-sm text-muted">{profile.location}</p>
            <p className="label mt-3">{profile.timezone}</p>
          </div>
        </div>

        <article className="panel field grid gap-x-14 gap-y-10 p-6 sm:p-9 lg:col-span-3 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="label">Performance</p>
            <p className="mt-4 font-mono text-6xl font-medium tracking-tighter tabular-nums sm:text-7xl">
              −40%
            </p>
            <p className="mt-4 max-w-[46ch] leading-relaxed text-muted">
              Off booking funnel load time, measured in the field on mid-range
              Android rather than in the lab.
            </p>
            <ul className="mt-6 flex flex-wrap gap-1.5">
              {perfMethods.map((method) => (
                <li
                  key={method}
                  className="rounded-md border border-line bg-canvas px-2 py-1 font-mono text-[0.6875rem] text-dim"
                >
                  {method}
                </li>
              ))}
            </ul>
          </div>
          <PerfRace />
        </article>
      </Reveal>
    </section>
  );
}
