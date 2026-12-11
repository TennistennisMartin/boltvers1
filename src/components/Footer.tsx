import { Mail } from 'lucide-react';
import { TennisBall } from '@/components/Header';

export default function Footer() {
  return (
    <footer className="border-t border-white/5 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-6 sm:flex-row">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-lime-400 text-stone-950">
            <TennisBall className="h-4 w-4" />
          </span>
          <span className="font-semibold text-stone-200">Tennis mit Martin</span>
        </div>
        <a
          href="#kontakt"
          className="flex items-center gap-2 text-sm text-stone-400 transition hover:text-lime-300"
        >
          <Mail className="h-4 w-4" />
          E-Mail an Martin Supnig
        </a>
        <p className="text-sm text-stone-500">
          © {new Date().getFullYear()} Martin Supnig · Graz
        </p>
      </div>
    </footer>
  );
}
