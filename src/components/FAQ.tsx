import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const questions = [
  {
    question: 'Brauche ich einen eigenen Tennisschläger?',
    answer:
      'Nein. Einen passenden Leihschläger stelle ich dir für das Training kostenlos zur Verfügung. Du musst dir vorab also nichts kaufen.',
  },
  {
    question: 'Was muss ich zur ersten Stunde mitbringen?',
    answer:
      'Wenn es dein erstes Mal auf dem Platz ist, schlage ich vor, dass wir auf einem öffentlichen Platz beginnen (Hartplatz). Dann brauchst du lediglich normale Sportbekleidung und Sportschuhe.',
  },
  {
    question: 'Wo wird gespielt?',
    answer:
      'Wir können flexibel auf öffentlichen Plätzen spielen. Das ist besonders für die ersten Stunden die unkomplizierteste und günstigste Variante. Wenn du möchtest, ist das Training nach Absprache aber auch auf klassischen Sandplätzen möglich.',
  },
  {
    question: 'Wie läuft die erste Stunde ab?',
    answer:
      'Wir starten direkt auf dem Platz. Wenn du Anfänger bist, gewöhnen wir dich zuerst an den Schläger, Ball und die Technik und schauen, was dir Spaß macht. Erwarte am ersten Tag keine Profi-Ballwechsel – wir arbeiten realistisch an der richtigen Schlagbewegung (Vorhand/Rückhand) und dem Ballgefühl, damit du schnellstmöglich selbstständig spielen kannst.',
  },
  {
    question: 'Einzelstunde?',
    answer:
      'Du kannst alleine kommen oder mit Freund*innen, maximal aber zu viert. Du kannst eine oder zwei Stunden auf einmal nehmen. Mehr würde ich an einem Tag aber nicht empfehlen.',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="fragen" className="scroll-mt-20 border-y border-white/5 bg-stone-900/50 py-24 sm:py-32">
      <div className="mx-auto grid max-w-6xl items-start gap-14 px-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div className="lg:sticky lg:top-28">
          <div className="relative overflow-hidden rounded-3xl">
            <img
              src="./mario-gogh-8xaMOOkKNsw-unsplash.jpeg"
              alt="Tennisball auf einem blauen Tennisplatz"
              className="aspect-[4/5] w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-stone-950/50 via-transparent to-transparent" />
            <div className="absolute bottom-5 left-5 rounded-full border border-white/20 bg-stone-950/70 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-lime-300 backdrop-blur-sm">
              Gut zu wissen
            </div>
          </div>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-lime-400">
            Fragen
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Hast du Fragen?
          </h2>
          <p className="mt-4 max-w-2xl leading-relaxed text-stone-300">
            Du kannst dich immer gern per E-Mail bei mir melden. Vielleicht beantworten aber einige der FAQs deine Fragen schon im Voraus:
          </p>

          <div className="mt-10 divide-y divide-white/10 rounded-2xl border border-white/10 bg-stone-950/40 px-6">
            {questions.map((item, index) => {
              const isOpen = openIndex === index;
              const answerId = `faq-answer-${index}`;

              return (
                <div key={item.question}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={answerId}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="flex w-full items-center justify-between gap-6 py-5 text-left text-base font-semibold text-stone-100 transition hover:text-lime-300"
                  >
                    <span>{item.question}</span>
                    <ChevronDown
                      className={`h-5 w-5 flex-none text-lime-400 transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div id={answerId} className="-mt-1 pb-5 pr-8 leading-relaxed text-stone-400">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
