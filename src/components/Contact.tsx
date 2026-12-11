import { FormEvent, useState } from 'react';
import { Instagram, Mail, Globe, Send, Loader2, CheckCircle2 } from 'lucide-react';

const contactLinks = [
  {
    icon: Instagram,
    label: 'Instagram',
    value: '@martin.supnig',
    href: 'https://www.instagram.com/martin.supnig/',
  },
  {
    icon: Globe,
    label: 'superprof.com',
    value: 'Tennis mit Martin',
    href: 'https://www.superprof.at/ich-bin-staatlich-zertifizierter-tennistrainer-und-unterrichte-anfanger-innen-und-fortgeschrittene-tennisspieler-innen-egal.html',
  },
  {
    icon: Mail,
    label: 'E-Mail',
    value: 'Martin Supnig',
    href: '#kontakt-form',
  },
];

type Status = 'idle' | 'sending' | 'sent' | 'error';

const functionsUrl = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/send-contact-email`;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string;

export default function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<Status>('idle');

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('sending');

    const formData = new FormData(e.currentTarget);
    const website = String(formData.get('website') ?? '');

    try {
      const response = await fetch(functionsUrl, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${supabaseAnonKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
          website,
        }),
      });

      const result = await response.json().catch(() => null) as { ok?: boolean } | null;
      if (!response.ok || result?.ok !== true) {
        throw new Error('E-Mail konnte nicht versendet werden');
      }

      setStatus('sent');
      setName('');
      setEmail('');
      setMessage('');
    } catch {
      setStatus('error');
    }
  }

  const inputClass =
    'w-full rounded-xl border border-white/10 bg-stone-950/60 px-4 py-3 text-stone-100 placeholder-stone-500 outline-none transition focus:border-lime-400/60 focus:ring-2 focus:ring-lime-400/20';

  return (
    <section id="kontakt" className="scroll-mt-20 py-24 sm:py-32">
      <div className="mx-auto grid max-w-6xl gap-14 px-6 lg:grid-cols-2 lg:gap-20">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-lime-400">
            Kontakt
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Melde dich bei mir
          </h2>
          <p className="mt-4 max-w-md leading-relaxed text-stone-300">
            Egal ob du noch nie am Platz gestanden bist oder du deine Technik
            verfeinern möchtest – wir finden bestimmt einen passenden Modus für
            dich.
          </p>

          <div className="mt-10 space-y-4">
            {contactLinks.map((c) => (
              <a
                key={c.label}
                href={c.href}
                target={c.href.startsWith('http') ? '_blank' : undefined}
                rel={c.href.startsWith('http') ? 'noreferrer' : undefined}
                className="group flex items-center gap-4 rounded-xl border border-white/5 bg-stone-900/50 px-5 py-4 transition hover:border-lime-400/30 hover:bg-stone-900"
              >
                <span className="flex h-11 w-11 flex-none items-center justify-center rounded-full bg-lime-400/10 text-lime-400 transition group-hover:bg-lime-400 group-hover:text-stone-950">
                  <c.icon className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-xs font-semibold uppercase tracking-wider text-stone-500">
                    {c.label}
                  </span>
                  <span className="font-medium text-stone-100">{c.value}</span>
                </span>
              </a>
            ))}
          </div>
        </div>

        <div className="rounded-3xl border border-white/5 bg-stone-900/50 p-8 sm:p-10">
          {status === 'sent' ? (
            <div className="flex h-full min-h-[380px] flex-col items-center justify-center text-center">
              <CheckCircle2 className="h-14 w-14 text-lime-400" />
              <h3 className="mt-6 text-2xl font-semibold text-white">
                Anfrage wurde versendet
              </h3>
              <p className="mt-3 max-w-sm leading-relaxed text-stone-400">
                Deine Nachricht wurde direkt an Martin Supnig gesendet. Er meldet
                sich so bald wie möglich bei dir.
              </p>
              <button
                onClick={() => setStatus('idle')}
                className="mt-8 rounded-full border border-white/20 px-6 py-2.5 text-sm font-semibold text-stone-200 transition hover:border-lime-400 hover:text-lime-300"
              >
                Weitere Anfrage senden
              </button>
            </div>
          ) : (
            <form id="kontakt-form" onSubmit={handleSubmit} className="scroll-mt-28 space-y-5">
              <h3 className="text-xl font-semibold text-white">
                Stunde direkt anfragen
              </h3>
              <div>
                <label htmlFor="name" className="mb-2 block text-sm font-medium text-stone-300">
                  Name
                </label>
                <input
                  id="name"
                  type="text"
                  required
                  maxLength={120}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Dein Name"
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="email" className="mb-2 block text-sm font-medium text-stone-300">
                  E-Mail
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  maxLength={200}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="du@beispiel.at"
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="message" className="mb-2 block text-sm font-medium text-stone-300">
                  Nachricht
                </label>
                <textarea
                  id="message"
                  required
                  rows={5}
                  maxLength={2000}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Wann würdest du spielen wollen? Hast du schon Erfahrung?"
                  className={`${inputClass} resize-none`}
                />
              </div>

              <div className="hidden" aria-hidden="true">
                <label htmlFor="website">Website</label>
                <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
              </div>

              {status === 'error' && (
                <p className="rounded-lg bg-red-500/10 px-4 py-3 text-sm text-red-300">
                  Deine Nachricht konnte gerade nicht versendet werden. Bitte versuche es noch einmal.
                </p>
              )}

              <button
                type="submit"
                disabled={status === 'sending'}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-lime-400 px-6 py-3.5 font-semibold text-stone-950 transition hover:bg-lime-300 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {status === 'sending' ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Wird gesendet …
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    Anfrage senden
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
