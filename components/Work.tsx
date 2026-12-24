import type { ComponentType, CSSProperties } from 'react';
import { caseStudies, hueShifts } from '@/lib/data';
import { PlusIcon } from './Icons';
import LoadingVisual from './LoadingVisual';
import ReleaseVisual from './ReleaseVisual';
import Reveal from './Reveal';
import Section from './Section';
import StepIcon from './StepIcon';
import SystemVisual from './SystemVisual';

const visuals: Record<string, ComponentType> = {
  '01': SystemVisual,
  '02': ReleaseVisual,
  '03': LoadingVisual,
};

function StackList({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-1.5">
      {items.map((item) => (
        <li
          key={item}
          className="rounded-md border border-line bg-canvas px-2 py-1 font-mono text-[0.6875rem] text-dim"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}

export default function Work({ index }: { index: string }) {
  return (
    <Section
      id="work"
      index={index}
      label="Selected work"
      title="Three things I own, shown as decisions"
    >
      <p className="mt-6 max-w-[62ch] text-lg leading-relaxed text-muted">
        Most of this lives inside tiket.com and cannot be linked to, so I drew
        it instead. Every number here is one I can defend in an interview.
      </p>

      <div className="mt-14 space-y-4">
        {caseStudies.map((study, i) => {
          const Visual = visuals[study.index];
          return (
            <Reveal
              as="article"
              key={study.index}
              className="panel"
              style={{ '--shift': hueShifts[i] } as CSSProperties}
            >
              <details open={i === 0} className="group">
                <summary className="cursor-pointer list-none rounded-(--radius) p-6 sm:p-9">
                  <div className="flex items-center gap-4 sm:gap-6">
                    <span className="label text-accent-text">
                      {study.index}
                    </span>
                    <span className="label ml-auto text-right">
                      {study.org} · {study.period}
                    </span>
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-line-strong text-muted transition duration-300 ease-out-expo group-open:rotate-45 group-hover:text-text">
                      <PlusIcon className="h-4 w-4" />
                    </span>
                  </div>

                  <div className="mt-5 grid gap-x-12 gap-y-6 lg:grid-cols-[minmax(0,1fr)_20rem]">
                    <div>
                      <h3 className="max-w-[24ch] text-2xl sm:text-[1.875rem]">
                        {study.title}
                      </h3>
                      <p className="mt-4 max-w-[62ch] leading-relaxed text-muted">
                        {study.standfirst}
                      </p>
                    </div>
                    <div className="tinted self-start rounded-xl p-5">
                      <p className="text-3xl font-semibold tracking-tight">
                        {study.result.value}
                      </p>
                      <p className="mt-1.5 text-sm leading-snug text-muted">
                        {study.result.label}
                      </p>
                    </div>
                  </div>
                </summary>

                <div className="px-6 pb-6 sm:px-9 sm:pb-9">
                  <Visual />

                  <ol className="mt-9 grid gap-x-8 gap-y-7 sm:grid-cols-2 lg:grid-cols-4">
                    {study.steps.map((step) => (
                      <li key={step.title} className="flex gap-4 sm:block">
                        <span className="tinted grid h-10 w-10 shrink-0 place-items-center rounded-lg">
                          <StepIcon name={step.icon} />
                        </span>
                        <div className="sm:mt-3.5">
                          <h4 className="font-medium">{step.title}</h4>
                          <p className="mt-1 text-sm leading-relaxed text-muted">
                            {step.body}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ol>

                  <div className="mt-9 flex flex-wrap items-end justify-between gap-6 border-t border-line pt-6">
                    <dl className="flex flex-wrap gap-x-10 gap-y-4">
                      <div>
                        <dt className="text-sm text-dim">What it bought</dt>
                        <dd className="mt-0.5 font-medium">{study.gain}</dd>
                      </div>
                      <div>
                        <dt className="text-sm text-dim">What it cost</dt>
                        <dd className="mt-0.5 font-medium">{study.cost}</dd>
                      </div>
                    </dl>
                    <StackList items={study.stack} />
                  </div>
                </div>
              </details>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
