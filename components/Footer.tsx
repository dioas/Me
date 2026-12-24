import { profile } from '@/lib/data';

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-6 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p className="label">
          © {new Date().getFullYear()} {profile.name}
        </p>
        <a href="#top" className="label transition-colors hover:text-text">
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
