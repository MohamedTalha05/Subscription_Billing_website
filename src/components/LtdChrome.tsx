/**
 * Header and footer for the LTD email-campaign pages (/ltd/, /ltd/benefits/, /ltd/pricing/).
 *
 * LTD customers arrive from an email and should only see the LTD offer, so these replace the
 * site header and footer on those pages: no product menu, no public pricing, no free trial.
 * The navigation follows the campaign funnel:
 *   Introduction (problem, solution, compliance) → Benefits (features, demo, advantages)
 *   → LTD Pricing (offer, terms) → Upgrade inside the app.
 *
 * The footer keeps only the legal links German law requires on every page (Impressum, privacy).
 */
import { NavLink } from 'react-router-dom';
import { Logo } from './Logo';
import { ButtonLink } from './ui';
import { CONTACT, LINKS } from '../config';
import { useLtdOfferEnded } from './LtdPlans';
import { openCookieSettings } from './LtdAnalytics';

const LTD_NAV = [
  { to: '/ltd/', label: 'Introduction' },
  { to: '/ltd/benefits/', label: 'Benefits' },
  { to: '/ltd/pricing/', label: 'LTD Pricing' },
];

/** True for the LTD campaign pages, which use this header and footer instead of the site's. */
export function isLtdPath(pathname: string): boolean {
  return /^\/ltd(\/|$)/.test(pathname);
}

function LtdNavLinks({ className = '' }: { className?: string }) {
  return (
    <nav aria-label="LTD offer" className={className}>
      <ul className="flex items-center gap-1">
        {LTD_NAV.map((item) => (
          <li key={item.to}>
            <NavLink
              to={item.to}
              end
              className={({ isActive }) =>
                `whitespace-nowrap rounded-lg px-3 py-2 text-[0.9375rem] font-medium transition ${
                  isActive ? 'bg-surface text-fg' : 'text-body hover:text-fg'
                }`
              }
            >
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
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-canvas/85 backdrop-blur-md">
      <div className="container-x flex h-[4.5rem] items-center justify-between gap-4">
        <Logo to="/ltd/" label="LTD offer: introduction" />
        <LtdNavLinks className="hidden md:block" />
        {/* Step 4 of the funnel: upgrading happens inside the app, after signing in. */}
        {/* Before the deadline, "Upgrade" leads to the plan cards and their checkout links. */}
        <ButtonLink to={ended ? LINKS.signIn : '/ltd/pricing/#ltd-plans'} size="sm">
          {ended ? 'Sign In' : 'Upgrade'}
        </ButtonLink>
      </div>
      <div className="border-t border-line md:hidden">
        <LtdNavLinks className="container-x overflow-x-auto py-1.5" />
      </div>
    </header>
  );
}

export function LtdFooter() {
  return (
    <footer className="border-t border-line">
      <div className="container-x flex flex-col gap-4 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <span>
          © {new Date().getFullYear()} {CONTACT.company} · Offer for LTD customers only
        </span>
        <nav aria-label="Legal" className="flex flex-wrap gap-x-5 gap-y-1">
          <NavLink to="/impressum/" className="transition hover:text-fg">
            Impressum
          </NavLink>
          <NavLink to="/privacy/" className="transition hover:text-fg">
            Privacy Policy
          </NavLink>
          <NavLink to="/terms/" className="transition hover:text-fg">
            Terms & Conditions
          </NavLink>
          <NavLink to="/cookies/" className="transition hover:text-fg">
            Cookie Policy
          </NavLink>
          <button type="button" onClick={openCookieSettings} className="transition hover:text-fg">
            Cookie settings
          </button>
        </nav>
      </div>
    </footer>
  );
}
