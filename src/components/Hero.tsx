import { ArrowDown } from 'lucide-react';

export default function Hero() {
  return (
    <section id="top" className="relative flex min-h-[100svh] items-center overflow-hidden">
      <img
        src="./860031061_1113859768032395_7795015095183799017_n.jpg"
        alt="Zwei Tennisspieler am Netz"
        className="absolute inset-0 h-full w-full -scale-x-100 object-cover object-top"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-stone-950/90 via-stone-950/60 to-stone-950/20" />
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-stone-950 to-transparent" />

      <div className="relative mx-auto w-full max-w-6xl px-6 pt-16">
        <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-lime-400/40 bg-lime-400/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-lime-300">
          Tennisunterricht in Graz
        </p>
        <h1 className="max-w-2xl text-5xl font-bold leading-[1.1] tracking-tight text-white sm:text-6xl md:text-7xl">
          Hi :)<br />
          Lust auf <span className="text-lime-400">Tennis</span>?
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-stone-200">
          Ich unterrichte Anfänger*innen und fortgeschrittene Spieler*innen –
          egal ob du zum ersten Mal einen Schläger in die Hand nimmst oder deine
          Technik verfeinern möchtest.
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-4">
          <a
            href="#kontakt"
            className="rounded-full bg-lime-400 px-7 py-3.5 text-base font-semibold text-stone-950 shadow-lg shadow-lime-400/20 transition hover:-translate-y-0.5 hover:bg-lime-300"
          >
            Stunde anfragen
          </a>
          <a
            href="#about"
            className="rounded-full border border-white/30 px-7 py-3.5 text-base font-semibold text-white transition hover:border-white hover:bg-white/10"
          >
            Mehr über mich
          </a>
        </div>
      </div>

      <a
        href="#about"
        aria-label="Nach unten scrollen"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce rounded-full border border-white/30 p-3 text-white/80 transition hover:text-white"
      >
        <ArrowDown className="h-4 w-4" />
      </a>
    </section>
  );
}
