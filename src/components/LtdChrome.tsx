/**
 * Header and footer for the LTD email-campaign pages: English /ltd/, /ltd/benefits/, /ltd/pricing/
 * and German /de/ltd/.
 *
 * LTD customers arrive from an email and should only see the LTD offer, so these replace the
 * site header and footer on those pages: no product menu, no public pricing, no free trial.
 * English navigation follows the campaign funnel:
 *   Introduction (problem, solution, compliance) → Benefits (features, demo, advantages)
 *   → LTD Pricing (offer, terms) → Upgrade inside the app.
 * The German page is a single page, so its navigation jumps to sections on it.
 * The EN/DE switch moves between the two versions and stays inside the LTD pages.
 *
 * The footer keeps only the legal links German law requires on every page (Impressum, privacy).
 * The legal pages exist in English only, so the German footer links to those.
 */
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Logo } from './Logo';
import { ButtonLink } from './ui';
import { FlagDE, FlagGB } from './Header';
import { CONTACT, LINKS } from '../config';
import { useLtdOfferEnded } from './LtdPlans';
import { openCookieSettings } from './LtdAnalytics';
import { useLang, type Lang } from '../i18n';

export const LTD_DE_PATH = '/de/ltd/';

const LTD_NAV = [
  { to: '/ltd/', label: 'Introduction' },
  { to: '/ltd/benefits/', label: 'Benefits' },
  { to: '/ltd/pricing/', label: 'LTD Pricing' },
];

/** Sections of /de/ltd/ (ids set in src/pages/LtdDePage.tsx). */
const LTD_NAV_DE = [
  { to: `${LTD_DE_PATH}#so-funktionierts`, label: 'So funktioniert’s' },
  { to: `${LTD_DE_PATH}#leistungen`, label: 'Leistungen' },
  { to: `${LTD_DE_PATH}#preise`, label: 'Preise' },
  { to: `${LTD_DE_PATH}#faq`, label: 'FAQ' },
];

/** True for the LTD campaign pages, which use this header and footer instead of the site's. */
export function isLtdPath(pathname: string): boolean {
  return /^\/(de\/)?ltd(\/|$)/.test(pathname);
}

/** The same LTD content in the other language. English pricing maps to the German pricing section. */
function ltdCounterpart(pathname: string, lang: Lang): { en: string; de: string } {
  if (lang === 'de') return { en: '/ltd/', de: pathname };
  return { en: pathname, de: /^\/ltd\/pricing/.test(pathname) ? `${LTD_DE_PATH}#preise` : LTD_DE_PATH };
}

function LtdLanguageSwitch() {
  const { pathname } = useLocation();
  const lang = useLang();
  const paths = ltdCounterpart(pathname, lang);
  const options = [
    { code: 'en' as Lang, short: 'EN', label: 'English', Flag: FlagGB, to: paths.en },
    { code: 'de' as Lang, short: 'DE', label: 'Deutsch', Flag: FlagDE, to: paths.de },
  ];
  return (
    <nav aria-label={lang === 'de' ? 'Sprache' : 'Language'} className="flex items-center gap-0.5">
      {options.map(({ code, short, label, Flag, to }) => {
        const current = code === lang;
        return (
          <Link
            key={code}
            to={to}
            hrefLang={code}
            lang={code}
            title={label}
            aria-current={current ? 'true' : undefined}
            className={`flex h-9 items-center gap-1.5 rounded-lg border px-2 text-sm font-bold tracking-wide transition sm:px-2.5 ${
              current ? 'border-mint/50 bg-mint/10 text-fg' : 'border-transparent text-muted hover:bg-surface-2 hover:text-fg'
            }`}
          >
            <Flag />
            <span className="hidden sm:inline">{short}</span>
          </Link>
        );
      })}
    </nav>
  );
}

const linkClass = (active: boolean) =>
  `whitespace-nowrap rounded-lg px-3 py-2 text-[0.9375rem] font-medium transition ${
    active ? 'bg-surface text-fg' : 'text-body hover:text-fg'
  }`;

function LtdNavLinks({ className = '' }: { className?: string }) {
  const lang = useLang();
  return (
    <nav aria-label={lang === 'de' ? 'LTD-Angebot' : 'LTD offer'} className={className}>
      <ul className="flex items-center gap-1">
        {lang === 'de'
          ? LTD_NAV_DE.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className={linkClass(false)}>
                  {item.label}
                </Link>
              </li>
            ))
          : LTD_NAV.map((item) => (
              <li key={item.to}>
                <NavLink to={item.to} end className={({ isActive }) => linkClass(isActive)}>
                  {item.label}
                </NavLink>
              </li>
            ))}
      </ul>
    </nav>
  );
}

export function LtdHeader() {
  const ended = useLtdOfferEnded();
  const de = useLang() === 'de';
  // Before the deadline, the button leads to the plans and their checkout links; after it, to sign-in.
  const cta = ended
    ? { to: LINKS.signIn, label: de ? 'Anmelden' : 'Sign In' }
    : de
      ? { to: `${LTD_DE_PATH}#preise`, label: 'LTD sichern' }
      : { to: '/ltd/pricing/#ltd-plans', label: 'Upgrade' };
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-canvas/85 backdrop-blur-md">
      <div className="container-x flex h-[4.5rem] items-center justify-between gap-3">
        <Logo to={de ? LTD_DE_PATH : '/ltd/'} label={de ? 'LTD-Angebot: Startseite' : 'LTD offer: introduction'} />
        <LtdNavLinks className="hidden lg:block" />
        <div className="flex items-center gap-2">
          <LtdLanguageSwitch />
          <ButtonLink to={cta.to} size="sm">
            {cta.label}
          </ButtonLink>
        </div>
      </div>
      <div className="border-t border-line lg:hidden">
        <LtdNavLinks className="container-x overflow-x-auto py-1.5" />
      </div>
    </header>
  );
}

export function LtdFooter() {
  const de = useLang() === 'de';
  const links = de
    ? [
        ['/impressum/', 'Impressum'],
        ['/privacy/', 'Datenschutz'],
        ['/terms/', 'AGB'],
        ['/cookies/', 'Cookie-Richtlinie'],
      ]
    : [
        ['/impressum/', 'Impressum'],
        ['/privacy/', 'Privacy Policy'],
        ['/terms/', 'Terms & Conditions'],
        ['/cookies/', 'Cookie Policy'],
      ];
  return (
    <footer className="border-t border-line">
      <div className="container-x flex flex-col gap-4 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <span>
          © {new Date().getFullYear()} {CONTACT.company} · {de ? 'Angebot nur für LTD-Kunden' : 'Offer for LTD customers only'}
        </span>
        <nav aria-label={de ? 'Rechtliches' : 'Legal'} className="flex flex-wrap gap-x-5 gap-y-1">
          {links.map(([to, label]) => (
            <NavLink key={to} to={to} className="transition hover:text-fg">
              {label}
            </NavLink>
          ))}
          <button type="button" onClick={openCookieSettings} className="transition hover:text-fg">
            {de ? 'Cookie-Einstellungen' : 'Cookie settings'}
          </button>
        </nav>
      </div>
    </footer>
  );
}
