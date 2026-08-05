import { roles } from '@/lib/data';
import Reveal from './Reveal';
import Section from './Section';

export default function Experience({ index }: { index: string }) {
  return (
    <Section id="experience" index={index} label="Experience" title="Ten years, four teams">
      <ol className="mt-14">
        {roles.map((role, i) => (
          <Reveal
            as="li"
            key={`${role.company}-${role.period}`}
            delay={i * 60}
            className="group relative grid gap-x-8 gap-y-3 border-t border-line py-8 last:border-b md:grid-cols-[13rem_minmax(0,1fr)]"
          >
            <div className="md:sticky md:top-24 md:self-start">
              <p className="label flex items-center gap-2">
                {role.current && (
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
                  </span>
                )}
                {role.period}
              </p>
              <p className="mt-2 text-sm text-muted">{role.company}</p>
            </div>

            <div>
              <h3 className="text-xl tracking-tight">{role.role}</h3>
              <p className="mt-3 max-w-[64ch] text-muted">{role.note}</p>
            </div>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
