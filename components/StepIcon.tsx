import type { StepIconName } from '@/lib/data';

const paths: Record<StepIconName, string> = {
  swatch: 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM16.500 13v7M13 16.500h7',
  contract: 'M8 7 3 12l5 5M16 7l5 5-5 5M14 4l-4 16',
  book: 'M12 6c-2-1.500-5-2-9-2v14c4 0 7 .500 9 2 2-1.500 5-2 9-2V4c-4 0-7 .500-9 2Zm0 0v14',
  merge: 'M6 3v18M6 5c0 7 5 9 13 9M16 11l3 3-3 3',
  split: 'M12 3v6M12 9 5 15v6M12 9l7 6v6M12 9v12',
  shell: 'M3 4h18v16H3zM3 9h18M8 9v11',
  share:
    'M12 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM5 22a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM19 22a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM10.500 7.500 6.500 16M13.500 7.500l4 8.500',
  gauge: 'M4 18a9 9 0 1 1 16 0M12 14l4-5M12 14h.01',
  server: 'M3 4h18v7H3zM3 13h18v7H3zM7 7.500h.01M7 16.500h.01',
  layers: 'm12 3 9 5-9 5-9-5 9-5ZM3 12l9 5 9-5M3 16l9 5 9-5',
  search: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14ZM16 16l5 5',
  phone: 'M7 2h10v20H7zM11 18.500h2',
};

export default function StepIcon({ name }: { name: StepIconName }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className="h-5 w-5"
    >
      <path d={paths[name]} />
    </svg>
  );
}
