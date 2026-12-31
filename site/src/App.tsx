import { FormEvent, useEffect, useRef, useState } from 'react';
import { BANK, CONTACT, content, Content, Language, LANGUAGE_NAMES, LANGUAGES, PHOTOS } from './content.ts';
import { mailLink, pickLanguage, whatsappLink } from './links.ts';
import { WeaveBand, WeavePanel } from './Weave.tsx';

const STORAGE_KEY = 'scco_lang';

function readSaved() {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

function Copyable({ label, value, t }: { label: string; value: string; t: Content['give'] }) {
  const [copied, setCopied] = useState(false);
  const valueRef = useRef<HTMLElement>(null);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard blocked: select the text so it can be copied by hand.
      window.getSelection()?.selectAllChildren(valueRef.current!);
    }
  };

  return (
    <div className="detail">
      <dt>{label}</dt>
      <dd>
        <bdi ref={valueRef} dir="ltr">
          {value}
        </bdi>
        <button type="button" className="copy" onClick={copy} aria-label={`${t.copy}: ${label}`}>
          <span aria-live="polite">{copied ? t.copied : t.copy}</span>
        </button>
      </dd>
    </div>
  );
}

function MessageForm({ t }: { t: Content['contact'] }) {
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [missing, setMissing] = useState(false);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  const send = (channel: 'whatsapp' | 'email') => {
    if (!message.trim()) {
      setMissing(true);
      messageRef.current?.focus();
      return;
    }
    const text = [message.trim(), name.trim()].filter(Boolean).join('\n\n');
    if (channel === 'whatsapp') window.open(whatsappLink(text), '_blank', 'noopener');
    else window.location.href = mailLink(t.subject, text);
  };

  return (
    <form
      className="message"
      noValidate
      onSubmit={(e: FormEvent) => {
        e.preventDefault();
        send('whatsapp');
      }}
    >
      <label htmlFor="name">{t.nameLabel}</label>
      <input id="name" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} />
      <label htmlFor="message">{t.messageLabel}</label>
      <textarea
        id="message"
        ref={messageRef}
        rows={5}
        value={message}
        aria-invalid={missing}
        aria-describedby={missing ? 'message-error' : 'message-hint'}
        onChange={(e) => {
          setMessage(e.target.value);
          setMissing(false);
        }}
      />
      {missing && (
        <p id="message-error" className="error" role="alert">
          {t.missing}
        </p>
      )}
      <div className="actions">
        <button type="submit" className="button">
          {t.whatsapp}
        </button>
        <button type="button" className="button quiet" onClick={() => send('email')}>
          {t.emailSend}
        </button>
      </div>
      <p id="message-hint" className="hint">
        {t.hint}
      </p>
    </form>
  );
}

export default function App() {
  const [lang, setLang] = useState<Language>(() =>
    pickLanguage(window.location.search, readSaved(), navigator.languages)
  );
  const t = content[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title = t.title;
  }, [lang, t]);

  const changeLanguage = (next: Language) => {
    setLang(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // The address below still carries the choice.
    }
    const url = new URL(window.location.href);
    url.searchParams.set('lang', next);
    window.history.replaceState(null, '', url);
  };

  return (
    <>
      <a className="skip" href="#main">
        {t.skip}
      </a>
      <header className="site-header wrap">
        <a className="brand" href="#main">
          <img src="logo.svg" alt="" width="44" height="50" />
          <span>{t.name}</span>
        </a>
        <nav className="links">
          <a href="#programs">{t.nav.programs}</a>
          <a href="#about">{t.nav.about}</a>
          <a href="#contact">{t.nav.contact}</a>
        </nav>
        <div className="languages" role="group" aria-label={t.nav.language}>
          {LANGUAGES.map((code) => (
            <button key={code} type="button" lang={code} aria-pressed={code === lang} onClick={() => changeLanguage(code)}>
              {LANGUAGE_NAMES[code]}
            </button>
          ))}
        </div>
      </header>

      <main id="main" tabIndex={-1}>
        <section className="hero wrap">
          <div>
            <h1>{t.hero.motto}</h1>
            <p className="lead">{t.hero.text}</p>
            <div className="actions">
              <a className="button" href="#donate">
                {t.donate}
              </a>
              <a className="button quiet" href="#programs">
                {t.hero.programs}
              </a>
            </div>
            <p className="registered">{t.hero.registered}</p>
          </div>
          <WeavePanel />
        </section>

        <section className="impact">
          <p className="wrap">
            {t.impact.before} <strong>{t.impact.mothers}</strong> {t.impact.and}
            <strong>{t.impact.children}</strong> {t.impact.after} <strong>{t.impact.school}</strong> {t.impact.end}
          </p>
        </section>

        <section className="focus wrap split">
          <h2>{t.focus.title}</h2>
          <div>
            <p>{t.focus.text}</p>
            <p className="belief">{t.focus.belief}</p>
          </div>
        </section>

        <section id="programs" className="programs wrap">
          <h2>{t.programs.title}</h2>
          <ul>
            {Object.entries(t.programs.items).map(([key, item]) => (
              <li key={key}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </li>
            ))}
          </ul>
        </section>

        {PHOTOS.length > 0 && (
          <section className="photos wrap">
            <h2>{t.photos.title}</h2>
            <div>
              {PHOTOS.map((photo) => (
                <img key={photo.src} src={photo.src} alt={photo.alt[lang]} loading="lazy" />
              ))}
            </div>
          </section>
        )}

        <section id="donate" className="give">
          <div className="wrap split">
            <div>
              <h2>{t.give.title}</h2>
              <p>{t.give.text}</p>
              <p>{t.give.after}</p>
              <a className="button light" href={whatsappLink(t.give.tellMessage)} target="_blank" rel="noopener">
                {t.give.tell}
              </a>
              <p className="safety">{t.give.safety}</p>
            </div>
            <div className="slip">
              <h3>{t.give.bankTitle}</h3>
              <dl>
                <div className="detail">
                  <dt>{t.give.bank}</dt>
                  <dd>{t.give.bankName}</dd>
                </div>
                <Copyable label={t.give.accountName} value={BANK.accountName} t={t.give} />
                <Copyable label={t.give.accountNumber} value={BANK.accountNumber} t={t.give} />
                <Copyable label={t.give.swift} value={BANK.swift} t={t.give} />
              </dl>
              <h3>{t.give.telebirrTitle}</h3>
              <dl>
                <Copyable label={t.give.telebirrNumber} value={BANK.telebirr} t={t.give} />
              </dl>
            </div>
          </div>
        </section>

        <section id="about" className="about wrap">
          <div className="split">
            <h2>{t.about.title}</h2>
            <p className="lead">{t.about.intro}</p>
          </div>
          <div className="split">
            <h3>{t.about.visionTitle}</h3>
            <p>{t.about.vision}</p>
            <h3>{t.about.missionTitle}</h3>
            <p>{t.about.mission}</p>
            <h3>{t.about.futureTitle}</h3>
            <p>{t.about.future}</p>
            <h3>{t.about.valuesTitle}</h3>
            <dl className="values">
              {Object.entries(t.about.values).map(([key, value]) => (
                <div key={key}>
                  <dt>{value.title}</dt>
                  <dd>{value.text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section id="contact" className="contact wrap">
          <div>
            <h2>{t.contact.title}</h2>
            <p>{t.contact.text}</p>
            <dl>
              <dt>{t.contact.phone}</dt>
              <dd>
                {CONTACT.phones.map((phone) => (
                  <a key={phone} href={`tel:${phone}`} dir="ltr">
                    {phone}
                  </a>
                ))}
              </dd>
              <dt>{t.contact.email}</dt>
              <dd>
                <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
              </dd>
              <dt>{t.contact.telegram}</dt>
              <dd>
                <a href={`https://t.me/${CONTACT.telegram}`} dir="ltr">
                  @{CONTACT.telegram}
                </a>
              </dd>
              <dt>{t.contact.address}</dt>
              <dd>{t.contact.addressValue}</dd>
              <dt>{t.contact.hours}</dt>
              <dd>{t.contact.hoursValue}</dd>
            </dl>
          </div>
          <MessageForm t={t.contact} />
        </section>
      </main>

      <footer>
        <WeaveBand />
        <p className="wrap">
          © {new Date().getFullYear()} {t.name}. {t.footer.rights} {t.hero.registered}.
        </p>
      </footer>
    </>
  );
}
