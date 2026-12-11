import { Check } from 'lucide-react';

const highlights = [
  'Staatlich geprüfter Tennisinstruktor',
  'Anfänger*innen & Fortgeschrittene',
  'Einzel- und Gruppendaten möglich',
];

export default function About() {
  return (
    <section id="about" className="scroll-mt-20 py-24 sm:py-32">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-6 lg:grid-cols-2 lg:gap-20">
        <div className="relative">
          <div className="overflow-hidden rounded-3xl">
            <img
              src="./cf4e2055-a5f5-4dd2-86d3-1ac363e701de.JPG"
              alt="Tennisspieler beim Aufschlag"
              className="aspect-[4/3] w-full object-cover transition duration-500 hover:scale-105"
            />
          </div>
          <div className="absolute -bottom-6 -right-4 hidden w-52 overflow-hidden rounded-2xl border-4 border-stone-950 shadow-2xl sm:block lg:-right-8">
            <img
              src="./47022a6e-6127-4db6-ac9e-e3a67d9afa48.JPG"
              alt="Tennisbälle"
              className="aspect-[4/5] w-full object-cover"
            />
          </div>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-lime-400">
            Über mich
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Martin Supnig, MSc
          </h2>
          <p className="mt-2 text-lg font-medium text-lime-300">
            staatlich geprüfter Tennisinstruktor
          </p>

          <div className="mt-8 space-y-5 leading-relaxed text-stone-300">
            <p>
              Hi, ich bin Martin. Ich habe in Graz und Wien studiert und lebe
              seit einigen Jahren in Graz. Ich bin im Kunst- &amp;
              Kulturbereich tätig und befinde mich in der Ausbildung zum
              Psychotherapeuten. Seit 3 Jahren bin ich Tennistrainer.
            </p>
            <p>
              Da mein Vater schon Tennistrainer war, stehe ich seit meinem dritten
              Lebensjahr auf dem Tennisplatz. Tennis begleitet mich also mein
              ganzes Leben – beim Spielen mit Freund*innen, bei Turnieren,
              Meisterschaften und Tenniscamps. Tennis sehe ich als eine der
              wichtigsten Glücksressourcen in meinem Leben. Vor drei Jahren habe
              ich mir das Ziel gesetzt, diese Begeisterung weiterzugeben – als
              Tennistrainer.
            </p>
          </div>

          <ul className="mt-8 space-y-3">
            {highlights.map((h) => (
              <li key={h} className="flex items-center gap-3 text-stone-200">
                <span className="flex h-6 w-6 flex-none items-center justify-center rounded-full bg-lime-400/15 text-lime-400">
                  <Check className="h-3.5 w-3.5" strokeWidth={3} />
                </span>
                {h}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
