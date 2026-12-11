import { Mail } from 'lucide-react';
import { TennisBall } from '@/components/Header';

export default function Footer() {
  return (
    <footer className="border-t border-white/5 py-10">
      <div className="mx-auto max-w-6xl px-6 pb-10">
        <div className="overflow-hidden rounded-3xl border border-white/5 bg-stone-900/50">
          <img
            src="./47022a6e-6127-4db6-ac9e-e3a67d9afa48.JPG"
            alt="Füße in bunten Schuhen auf dem Tennisplatz"
            className="h-52 w-full object-cover object-center sm:h-64"
          />
        </div>
      </div>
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
