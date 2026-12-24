import { sideProjects } from '@/lib/data';
import { ArrowIcon } from './Icons';
import Reveal from './Reveal';
import Section from './Section';
import TmiiPreview from './TmiiPreview';

export default function SideProjects({ index }: { index: string }) {
  return (
    <Section
      id="side-projects"
      index={index}
      label="Side projects"
      className="bg-wash"
      title="Two you can open right now"
    >
      <Reveal className="mt-14">
        <TmiiPreview />
      </Reveal>

      {sideProjects.map((project) => (
        <Reveal
          as="article"
          key={project.title}
          className="panel mt-4 flex flex-col gap-x-12 gap-y-6 p-6 sm:p-9 lg:flex-row lg:items-center"
        >
          <div className="flex-1">
            <h3 className="text-2xl">{project.title}</h3>
            <p className="mt-3 max-w-[62ch] leading-relaxed text-muted">
              {project.description}
            </p>
          </div>
          <a
            href={project.href}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-2 self-start rounded-full border border-line-strong px-4 py-2 text-sm font-medium transition-colors duration-200 hover:bg-raised lg:self-center"
          >
            {project.hrefLabel}
            <ArrowIcon className="h-3.5 w-3.5 -rotate-45 transition-transform duration-200 ease-out-expo group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </Reveal>
      ))}
    </Section>
  );
}
