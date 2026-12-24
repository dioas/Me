import type { ReactNode, Ref } from 'react';

type VisualFrameProps = {
  ref?: Ref<HTMLElement>;
  controls: ReactNode;
  caption: string;
  note: string;
  children: ReactNode;
};

export default function VisualFrame({
  ref,
  controls,
  caption,
  note,
  children,
}: VisualFrameProps) {
  return (
    <figure
      ref={ref}
      className="rounded-xl border border-line bg-wash p-5 sm:p-7"
    >
      <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
        {controls}
        <p aria-live="polite" className="min-w-0 flex-1 basis-72 font-medium">
          {caption}
        </p>
      </div>
      <div className="mt-6">{children}</div>
      <figcaption className="mt-5 text-sm text-dim">{note}</figcaption>
    </figure>
  );
}
