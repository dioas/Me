import { caseStudies, sideProjects } from '@/lib/data';
import { ArrowIcon } from './Icons';
import Reveal from './Reveal';
import Section from './Section';

function StackList({ items }: { items: string[] }) {
  return (
    <ul className="mt-8 flex flex-wrap gap-1.5 border-t border-line pt-6">
      {items.map((item) => (
        <li
          key={item}
          className="rounded-md border border-line bg-canvas px-2 py-1 font-mono text-[0.625rem] tracking-wider text-dim uppercase"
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
      title="Three things I own, written up as decisions"
    >
      <p className="mt-6 max-w-[62ch] text-lg leading-relaxed text-muted">
        Most of this lives inside tiket.com and cannot be linked to, so these
        are the trade-offs rather than screenshots. Every number here is one I
        can defend in an interview.
      </p>

      <div className="mt-14 space-y-4">
        {caseStudies.map((study, i) => (
          <Reveal
            as="article"
            key={study.index}
            delay={i * 70}
            className="panel panel-hover p-6 sm:p-9"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
              <span className="label text-accent-text">{study.index}</span>
              <span className="label">
                {study.org} · {study.period}
              </span>
            </div>

            <h3 className="mt-5 max-w-[24ch] text-2xl sm:text-[1.875rem]">
              {study.title}
            </h3>

            <p className="mt-4 max-w-[62ch] text-lg leading-relaxed">
              {study.standfirst}
            </p>

            <dl className="mt-9 grid gap-8 lg:grid-cols-2">
              <div className="lg:col-span-2">
                <dt className="label">The problem</dt>
                <dd className="mt-2.5 max-w-[64ch] text-muted">
                  {study.problem}
                </dd>
              </div>

              <div>
                <dt className="label">What I did</dt>
                <dd>
                  <ul className="mt-3 space-y-3 text-muted">
                    {study.approach.map((item) => (
                      <li key={item} className="flex gap-3">
                        <span
                          aria-hidden
                          className="mt-[0.6em] h-1 w-1 shrink-0 rounded-full bg-accent"
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>

              <div className="self-start rounded-xl border border-line bg-raised p-5">
                <dt className="label">Where it landed</dt>
                <dd className="mt-2.5">{study.outcome}</dd>
              </div>
            </dl>

            <StackList items={study.stack} />
          </Reveal>
        ))}

        {sideProjects.map((project) => (
          <Reveal
            as="article"
            key={project.title}
            className="panel panel-hover p-6 sm:p-9"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
              <span className="label text-accent-text">Side project</span>
              <span className="label">{project.standfirst}</span>
            </div>

            <h3 className="mt-5 max-w-[24ch] text-2xl sm:text-[1.875rem]">
              {project.title}
            </h3>

            <p className="mt-4 max-w-[62ch] text-lg leading-relaxed text-muted">
              {project.description}
            </p>

            <a
              href={project.href}
              target="_blank"
              rel="noreferrer"
              className="group mt-6 inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm font-medium transition-colors duration-200 hover:border-line-strong hover:bg-raised"
            >
              {project.hrefLabel}
              <ArrowIcon className="h-3.5 w-3.5 -rotate-45 transition-transform duration-200 ease-out-expo group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <StackList items={project.stack} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
