import type { ReactNode } from 'react';

type SectionProps = {
  id: string;
  index: string;
  label: string;
  title?: string;
  className?: string;
  children: ReactNode;
};

export default function Section({
  id,
  index,
  label,
  title,
  className = '',
  children,
}: SectionProps) {
  return (
    <section id={id} className={`border-t border-line ${className}`}>
      <div className="mx-auto max-w-6xl px-6 py-20 sm:px-8 sm:py-28">
        <div className="flex items-center gap-4">
          <span className="label text-accent-text">{index}</span>
          <span aria-hidden className="h-px flex-1 bg-line" />
          <span className="label">{label}</span>
        </div>

        {title && (
          <h2 className="mt-8 max-w-[22ch] text-3xl sm:text-[2.5rem]">
            {title}
          </h2>
        )}

        {children}
      </div>
    </section>
  );
}
