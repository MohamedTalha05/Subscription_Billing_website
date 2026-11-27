/**
 * Microsoft Clarity on the LTD campaign pages (/ltd/, /ltd/benefits/, /ltd/pricing/, /de/ltd/), and nowhere else.
 *
 * Clarity sets cookies and records sessions, so under § 25 TDDDG and Art. 6(1)(a) GDPR it may only run
 * after the visitor agrees. Nothing is loaded from Microsoft until "Accept" is chosen in the banner.
 * The choice is kept in localStorage (strictly necessary, no consent needed) and can be changed with
 * "Cookie settings" in the LTD footer. Leaving the LTD pages stops recording.
 *
 * The Cookie Policy (src/pages/CookiesPage.tsx) describes this; update it if this changes.
 */
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useLang } from '../i18n';

const CLARITY_ID = 'zjhy6ra6o2';
const STORAGE_KEY = 'sb-ltd-analytics-consent';
const OPEN_SETTINGS = 'sb-open-cookie-settings';

type Choice = 'granted' | 'denied';

declare global {
  interface Window {
    clarity?: ((...args: unknown[]) => void) & { q?: unknown[] };
  }
}

function readChoice(): Choice | null {
  try {
    const v = window.localStorage.getItem(STORAGE_KEY);
    return v === 'granted' || v === 'denied' ? v : null;
  } catch {
    return null;
  }
}

function saveChoice(choice: Choice) {
  try {
    window.localStorage.setItem(STORAGE_KEY, choice);
  } catch {
    // Private mode or blocked storage: the choice applies to this visit only.
  }
}

/** Microsoft's Clarity tag, as supplied by Clarity, run only after consent. */
function loadClarity() {
  if (document.getElementById('ms-clarity')) return;
  (function (c: Window & Record<string, unknown>, l: Document, a: string, r: string, i: string) {
    c[a] =
      c[a] ||
      function () {
        // eslint-disable-next-line prefer-rest-params
        ((c[a] as { q?: unknown[] }).q = (c[a] as { q?: unknown[] }).q || []).push(arguments);
      };
    const t = l.createElement(r) as HTMLScriptElement;
    t.async = true;
    t.id = 'ms-clarity';
    t.src = 'https://www.clarity.ms/tag/' + i;
    const y = l.getElementsByTagName(r)[0];
    y.parentNode!.insertBefore(t, y);
  })(window as unknown as Window & Record<string, unknown>, document, 'clarity', 'script', CLARITY_ID);
}

/** Remove Clarity's first-party cookies after consent is withdrawn. */
function deleteClarityCookies() {
  const host = window.location.hostname;
  const parent = host.split('.').slice(-2).join('.');
  for (const name of ['_clck', '_clsk']) {
    for (const domain of ['', `; domain=${host}`, `; domain=.${parent}`]) {
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${domain}`;
    }
  }
}

/** Reopen the consent banner (used by "Cookie settings" in the LTD footer). */
export function openCookieSettings() {
  window.dispatchEvent(new Event(OPEN_SETTINGS));
}

let running = false;

/** Rendered on every page by Layout; `active` is true on the LTD pages. */
const BANNER = {
  en: {
    title: 'Help us improve this page?',
    body: 'With your consent, we use Microsoft Clarity on these LTD offer pages to see how visitors use them (clicks, scrolling and session recordings). Clarity sets cookies and sends usage data to Microsoft. You can change your choice at any time under “Cookie settings”.',
    policy: 'Cookie Policy',
    accept: 'Accept',
    decline: 'Decline',
  },
  de: {
    title: 'Helfen Sie uns, diese Seite zu verbessern?',
    body: 'Mit Ihrer Einwilligung nutzen wir Microsoft Clarity auf diesen LTD-Angebotsseiten, um zu sehen, wie Besucher sie nutzen (Klicks, Scrollen und Sitzungsaufzeichnungen). Clarity setzt Cookies und überträgt Nutzungsdaten an Microsoft. Sie können Ihre Wahl jederzeit unter „Cookie-Einstellungen“ ändern.',
    policy: 'Cookie-Richtlinie',
    accept: 'Akzeptieren',
    decline: 'Ablehnen',
  },
};

export function LtdAnalytics({ active }: { active: boolean }) {
  const t = BANNER[useLang()];
  // undefined until mounted, so the prerendered HTML never contains the banner.
  const [choice, setChoice] = useState<Choice | null | undefined>(undefined);
  const [bannerOpen, setBannerOpen] = useState(false);

  useEffect(() => {
    const stored = readChoice();
    setChoice(stored);
    setBannerOpen(stored === null);
    const open = () => setBannerOpen(true);
    window.addEventListener(OPEN_SETTINGS, open);
    return () => window.removeEventListener(OPEN_SETTINGS, open);
  }, []);

  useEffect(() => {
    if (choice === undefined) return;
    if (choice === 'granted' && active) {
      if (!window.clarity) loadClarity();
      else if (!running) window.clarity('start');
      window.clarity?.('consentv2', { ad_Storage: 'denied', analytics_Storage: 'granted' });
      running = true;
    } else if (running && window.clarity) {
      if (choice === 'denied') {
        window.clarity('consentv2', { ad_Storage: 'denied', analytics_Storage: 'denied' });
        deleteClarityCookies();
      }
      window.clarity('stop');
      running = false;
    }
  }, [choice, active]);

  if (!active || !bannerOpen || choice === undefined) return null;

  const decide = (c: Choice) => {
    saveChoice(c);
    setChoice(c);
    setBannerOpen(false);
  };

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-labelledby="ltd-consent-title"
      className="fixed inset-x-4 bottom-4 z-[70] mx-auto max-w-2xl rounded-2xl border border-line bg-surface p-6 shadow-2xl"
    >
      <p id="ltd-consent-title" className="font-semibold text-fg">
        {t.title}
      </p>
      <p className="mt-2 text-sm leading-relaxed">
        {t.body}{' '}
        <Link to="/cookies/" className="link-mint">
          {t.policy}
        </Link>
      </p>
      <div className="mt-5 flex flex-col gap-3 sm:flex-row">
        <button
          type="button"
          onClick={() => decide('granted')}
          className="h-11 flex-1 rounded-lg border border-line bg-surface-2 px-5 font-semibold text-fg transition hover:border-mint/60"
        >
          {t.accept}
        </button>
        <button
          type="button"
          onClick={() => decide('denied')}
          className="h-11 flex-1 rounded-lg border border-line bg-surface-2 px-5 font-semibold text-fg transition hover:border-mint/60"
        >
          {t.decline}
        </button>
      </div>
    </div>
  );
}
