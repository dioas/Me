import { asset } from '@/lib/asset';
import { architecture, perfMethods, profile, tokenRamp } from '@/lib/data';
import Reveal from './Reveal';

function TokenRamp() {
  return (
    <ul className="flex flex-wrap gap-1.5">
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
  );
}

function ArchDiagram() {
  return (
    <div>
      <p className="rounded-lg border border-dashed border-line-strong bg-canvas px-3 py-2.5 text-center font-mono text-[0.6875rem] text-muted">
        {architecture.shell}
      </p>
      <div aria-hidden className="mx-auto h-4 w-px bg-line-strong" />
      <div aria-hidden className="border-t border-line-strong" />
      <ul className="mt-3 grid grid-cols-5 gap-1.5">
        {architecture.domains.map((domain) => (
          <li
            key={domain}
            className="relative rounded-md border border-line bg-raised px-1 py-2.5 text-center font-mono text-[0.625rem] text-muted before:absolute before:-top-3 before:left-1/2 before:h-3 before:w-px before:bg-line-strong"
          >
            {domain}
          </li>
        ))}
      </ul>
    </div>
  );
}

type TileProps = {
  eyebrow: string;
  title: string;
  body: string;
  className?: string;
  children?: React.ReactNode;
};

function Tile({ eyebrow, title, body, className = '', children }: TileProps) {
  return (
    <article className={`panel panel-hover flex flex-col p-6 sm:p-7 ${className}`}>
      <p className="label">{eyebrow}</p>
      <h3 className="mt-3 text-xl tracking-tight">{title}</h3>
      <p className="mt-2.5 text-sm leading-relaxed text-muted">{body}</p>
      {children && <div className="mt-auto pt-8">{children}</div>}
    </article>
  );
}

export default function Signals() {
  return (
    <section
      aria-labelledby="signals-heading"
      className="mx-auto max-w-5xl px-6 pb-16 sm:px-8 sm:pb-24"
    >
      <h2 id="signals-heading" className="sr-only">
        What I work on
      </h2>

      <Reveal className="grid grid-cols-1 gap-3 sm:grid-cols-6">
        <Tile
          eyebrow="Design systems"
          title="Tokens as the contract"
          body="Colour, type and spacing settled first, so components have something stable to compose against. The chips below are this site's own token layer — they re-resolve when you switch theme."
          className="sm:col-span-6 lg:col-span-4"
        >
          <TokenRamp />
        </Tile>

        <div className="panel panel-hover flex flex-col overflow-hidden sm:col-span-3 lg:col-span-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={asset(profile.photo)}
            alt={`Portrait of ${profile.name}`}
            width={400}
            height={400}
            className="aspect-square w-full object-cover object-top"
          />
          <div className="border-t border-line p-6">
            <p className="text-sm font-medium">{profile.name}</p>
            <p className="mt-1 text-sm text-muted">{profile.location}</p>
            <p className="label mt-3">{profile.timezone}</p>
          </div>
        </div>

        <div className="panel panel-hover flex flex-col justify-between p-6 sm:col-span-3 lg:col-span-2 sm:p-7">
          <div>
            <p className="label">Performance</p>
            <p className="mt-4 font-mono text-5xl font-medium tracking-tighter tabular-nums sm:text-6xl">
              −40%
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Off booking funnel load time, measured in the field on mid-range
              Android rather than in the lab.
            </p>
          </div>
          <ul className="mt-6 flex flex-wrap gap-1.5">
            {perfMethods.map((method) => (
              <li
                key={method}
                className="rounded-md border border-line bg-canvas px-2 py-1 font-mono text-[0.625rem] text-dim"
              >
                {method}
              </li>
            ))}
          </ul>
        </div>

        <Tile
          eyebrow="Architecture"
          title="Five squads, five release cadences"
          body="Module Federation split on product domains rather than technical layers, behind one shell that owns routing, auth and the design-system runtime."
          className="sm:col-span-6 lg:col-span-4"
        >
          <ArchDiagram />
        </Tile>
      </Reveal>
    </section>
  );
}
