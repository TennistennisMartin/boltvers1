import useScrolled from '@/hooks/useScrolled';

export function TennisBall({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="10" fill="currentColor" />
      <path
        d="M4.5 5.5c3.5 2 5 6.5 2.5 13M19.5 5.5c-3.5 2-5 6.5-2.5 13"
        stroke="#1c1917"
        strokeWidth="1.6"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}

const links = [
  { href: '#about', label: 'Über mich' },
  { href: '#erfolge', label: 'Erfolge' },
  { href: '#fragen', label: 'Fragen' },
  { href: '#kontakt', label: 'Kontakt' },
];

export default function Header() {
  const scrolled = useScrolled();

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-stone-950/90 backdrop-blur-md shadow-lg shadow-black/20'
          : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <a href="#top" className="flex items-center gap-2.5 font-semibold tracking-tight">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-lime-400 text-stone-950">
            <TennisBall className="h-5 w-5" />
          </span>
          <span className={scrolled ? 'text-stone-100' : 'text-white'}>
            Tennis mit Martin
          </span>
        </a>

        <nav className="hidden items-center gap-8 text-sm font-medium sm:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={`transition-colors ${
                scrolled
                  ? 'text-stone-300 hover:text-lime-400'
                  : 'text-white/80 hover:text-white'
              }`}
            >
              {l.label}
            </a>
          ))}
        </nav>

        <a
          href="#kontakt"
          className="rounded-full bg-lime-400 px-5 py-2 text-sm font-semibold text-stone-950 transition hover:bg-lime-300"
        >
          Stunde buchen
        </a>
      </div>
    </header>
  );
}
