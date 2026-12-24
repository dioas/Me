import { asset } from '@/lib/asset';
import { profile } from '@/lib/data';
import CopyButton from './CopyButton';
import {
  ArrowIcon,
  DownloadIcon,
  GithubIcon,
  LinkedinIcon,
  MailIcon,
} from './Icons';
import Reveal from './Reveal';
import Section from './Section';

const channels = [
  {
    label: 'Email',
    value: profile.email,
    href: `mailto:${profile.email}`,
    Icon: MailIcon,
  },
  {
    label: 'LinkedIn',
    value: 'dio-adhita-saputra',
    href: profile.linkedin,
    Icon: LinkedinIcon,
  },
  { label: 'GitHub', value: 'dioas', href: profile.github, Icon: GithubIcon },
  {
    label: 'CV',
    value: 'PDF, two pages',
    href: asset(profile.cvUrl),
    Icon: DownloadIcon,
  },
];

export default function Contact({ index }: { index: string }) {
  return (
    <Section
      id="contact"
      index={index}
      label="Contact"
      className="field"
      title="Happy to talk about design systems, frontend platforms, or making slow things fast."
    >
      <Reveal className="mt-12 grid grid-cols-1 gap-3 sm:grid-cols-2">
        {channels.map(({ label, value, href, Icon }) => {
          const external = href.startsWith('http');
          return (
            <div
              key={label}
              className="panel panel-hover group flex items-center gap-4 p-5"
            >
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-line bg-raised text-muted transition-colors duration-200 group-hover:border-line-strong group-hover:text-text">
                <Icon className="h-4 w-4" />
              </span>
              <a
                href={href}
                target={external ? '_blank' : undefined}
                rel={external ? 'noreferrer' : undefined}
                className="min-w-0 flex-1 after:absolute after:inset-0 after:rounded-(--radius)"
              >
                <span className="label block">{label}</span>
                <span className="mt-1 block truncate text-sm">{value}</span>
              </a>
              {href.startsWith('mailto:') ? (
                <CopyButton value={value} />
              ) : (
                <ArrowIcon className="h-4 w-4 shrink-0 text-dim transition-transform duration-200 ease-out-expo group-hover:translate-x-0.5 group-hover:text-text" />
              )}
            </div>
          );
        })}
      </Reveal>
    </Section>
  );
}
