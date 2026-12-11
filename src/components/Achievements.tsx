import { Trophy } from 'lucide-react';

const achievements = [
  'Turniersieger Uhrturmtrophy GTC 2026 ITN+3',
  'Turniersieger Uhrturmtrophy GTC 2026 ITN+5,5',
  'STTV Mannschaftsmeister Winter 2025 – Kl. II',
  'STTV Mannschaftsmeister Sommer 2025 – Kl. IV',
  'Turniersieger Uhrturmtrophy GTC 2024 ITN+6',
  'Turniersieger Uhrturmtrophy Neujahr 2024 ITN+7',
  'STTV Mannschaftsmeister Winter 2024 – Kl. III',
  'GTC Clubmeister ITN+6 2023',
  'STTV Mannschaftsmeister Sommer 2023 – Kl. V',
  'WTV Mannschaftsmeister 2022 Kl. IV',
  'WTV Mannschaftsmeister 2021 Kl. V',
  'WTV Mannschaftsmeister 2020 Kl. VI',
];

export default function Achievements() {
  return (
    <section id="erfolge" className="scroll-mt-20 border-y border-white/5 bg-stone-900/50 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-lime-400">
            Erfolge
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Meine Erfolge
          </h2>
        </div>

        <ul className="mt-12 grid gap-3 sm:grid-cols-2">
          {achievements.map((a) => (
            <li
              key={a}
              className="group flex items-center gap-4 rounded-xl border border-white/5 bg-stone-950/60 px-5 py-4 transition hover:border-lime-400/30 hover:bg-stone-900"
            >
              <span className="flex h-10 w-10 flex-none items-center justify-center rounded-full bg-lime-400/10 text-lime-400 transition group-hover:bg-lime-400 group-hover:text-stone-950">
                <Trophy className="h-4.5 w-4.5" strokeWidth={2.2} />
              </span>
              <span className="font-medium text-stone-200">{a}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
