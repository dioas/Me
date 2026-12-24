'use client';

import { useEffect, useState } from 'react';

export default function CopyButton({ value }: { value: string }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [copied]);

  const copy = () =>
    navigator.clipboard.writeText(value).then(
      () => setCopied(true),
      () => setCopied(false),
    );

  return (
    <button
      type="button"
      onClick={copy}
      className="relative z-10 rounded-full border border-line-strong px-3 py-1.5 text-sm text-muted transition duration-150 ease-out-expo hover:bg-raised hover:text-text active:scale-95"
    >
      <span aria-live="polite">{copied ? 'Copied' : 'Copy'}</span>
      <span className="sr-only"> email address</span>
    </button>
  );
}
