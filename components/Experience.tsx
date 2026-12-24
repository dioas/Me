import type { CSSProperties } from 'react';
import { hueShifts, roles } from '@/lib/data';
import Reveal from './Reveal';
import Section from './Section';

const now = new Date();
const today = now.getFullYear() + now.getMonth() / 12;
const oldestFirst = roles
  .map((role, i) => ({
    ...role,
    shift: hueShifts[i],
    years: (role.to ?? today) - role.from,
  }))
  .reverse();

export default function Experience({ index }: { index: string }) {
  return (
    <Section
      id="experience"
      index={index}
      label="Experience"
      title="Ten years, four teams"
    >
      <Reveal className="mt-12">
        <ol className="flex gap-1.5">
          {oldestFirst.map((role) => (
            <li
              key={role.company}
              className="min-w-0"
              style={{ flexGrow: role.years, flexBasis: 0 }}
            >
              <span
                aria-hidden
                className="career-bar"
                style={{ '--shift': role.shift } as CSSProperties}
              />
              <span className="mt-2.5 hidden truncate text-sm font-medium sm:block">
                {role.company}
              </span>
              <span className="mt-2 block font-mono text-xs text-dim sm:mt-0.5">
                {`’${Math.floor(role.from) % 100}`}
              </span>
            </li>
          ))}
        </ol>
      </Reveal>

      <ol className="mt-14">
        {roles.map((role, i) => (
          <Reveal
            as="li"
            key={role.company}
            style={{ '--shift': hueShifts[i] } as CSSProperties}
            className="grid gap-x-10 gap-y-5 border-t border-line py-8 last:border-b lg:grid-cols-[minmax(0,1fr)_minmax(0,30rem)]"
          >
            <div>
              <p className="flex items-center gap-2.5 text-sm text-muted">
                <span aria-hidden className="career-dot" />
                {role.company} · {role.period}
              </p>
              <h3 className="mt-2.5 text-xl tracking-tight">{role.role}</h3>
              <p className="mt-3 max-w-[58ch] leading-relaxed text-muted">
                {role.note}
              </p>
            </div>

            {role.highlights && (
              <dl className="flex flex-wrap gap-3 self-start lg:justify-end">
                {role.highlights.map((highlight) => (
                  <div
                    key={highlight.label}
                    className="tinted min-w-36 flex-1 rounded-xl p-4 lg:max-w-48"
                  >
                    <dt className="text-2xl font-semibold tracking-tight">
                      {highlight.value}
                    </dt>
                    <dd className="mt-1 text-sm leading-snug text-muted">
                      {highlight.label}
                    </dd>
                  </div>
                ))}
              </dl>
            )}
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
