import { about, education, profile } from '@/lib/data';
import LocalTime from './LocalTime';
import Reveal from './Reveal';
import Section from './Section';

export default function About({ index }: { index: string }) {
  return (
    <Section id="about" index={index} label="About">
      <Reveal className="mt-12 grid gap-12 lg:grid-cols-[minmax(0,1fr)_18rem]">
        <div className="max-w-[62ch] space-y-6 text-lg leading-relaxed">
          {about.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <dl className="panel h-fit divide-y divide-line">
          <div className="p-6">
            <dt className="label">Based in</dt>
            <dd className="mt-2">{profile.location}</dd>
            <dd className="mt-1 text-sm text-dim">
              <LocalTime /> there now, {profile.timezone} — a full working day of overlap with Singapore,
              most of a morning with Europe.
            </dd>
          </div>
          <div className="p-6">
            <dt className="label">Education</dt>
            <dd className="mt-2">{education.degree}</dd>
            <dd className="mt-1 text-sm text-dim">
              {education.school} · {education.period}
            </dd>
          </div>
        </dl>
      </Reveal>
    </Section>
  );
}
