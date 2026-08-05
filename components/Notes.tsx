import { notes } from '@/lib/data';
import { ArrowIcon } from './Icons';
import Reveal from './Reveal';
import Section from './Section';

export default function Notes({ index }: { index: string }) {
  return (
    <Section id="notes" index={index} label="Notes">
      <div className="mt-12 grid gap-3 sm:grid-cols-2">
        {notes.map((note) => (
          <Reveal as="article" key={note.href} className="panel panel-hover">
            <a href={note.href} className="group block p-6">
              <p className="label">{note.date}</p>
              <h3 className="mt-3 max-w-[30ch] text-xl leading-snug tracking-tight">
                {note.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-muted">
                {note.summary}
              </p>
              <span className="label mt-5 inline-flex items-center gap-1.5 text-accent-text">
                Read
                <ArrowIcon className="h-3 w-3 transition-transform duration-200 ease-out-expo group-hover:translate-x-0.5" />
              </span>
            </a>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
