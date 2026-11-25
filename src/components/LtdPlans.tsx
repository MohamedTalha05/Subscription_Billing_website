/**
 * LTD (lifetime deal) plans: one-time prices offered only to LTD customers.
 *
 * Keep these hidden from the public site. Use them only on the LTD email-campaign pages
 * (/ltd/, /ltd/benefits/ and /ltd/pricing/, all noindex and unlinked from the site), never on the
 * public pricing page, in structured data, llms.txt or the FAQ. LTD customers have no free plan,
 * so don't pair these with "start free" copy. "Select plan" opens the app, where LTD customers
 * sign in to their existing account to upgrade.
 */
import { ButtonLink, CheckList } from './ui';
import { LINKS } from '../config';

/** The LTD pricing page. Landing and benefits pages link here. */
export const LTD_PRICING_PATH = '/ltd/pricing/';

type LtdPlan = {
  name: string;
  price: string;
  laterPrice: string;
  listPrice: string;
  features: string[];
  recommended?: boolean;
};

const LTD_PLANS: LtdPlan[] = [
  {
    name: 'LTD Start',
    price: '€149',
    laterPrice: '€199',
    listPrice: '€99 / year',
    features: ['150 e-invoices per month, every month', '1 user', 'Future updates to Start features included'],
  },
  {
    name: 'LTD Business',
    price: '€349',
    laterPrice: '€499',
    listPrice: '€290 / year',
    recommended: true,
    features: [
      'Everything in the Start plan, for life',
      '500 e-invoices per month, every month',
      '3 users',
      'Auto-send rules, CRM and API connections',
    ],
  },
  {
    name: 'LTD Scale',
    price: '€899',
    laterPrice: '€1,299',
    listPrice: '€790 / year',
    features: [
      'Everything in the Business plan, for life',
      '2,500 e-invoices per month, every month',
      'Several companies, unlimited users',
      'Peppol delivery when live (network fee passed on)',
    ],
  },
];

export function LtdPlanCards() {
  return (
    <div className="mx-auto grid max-w-6xl items-stretch gap-6 lg:grid-cols-3">
      {LTD_PLANS.map((p) => (
        <article
          key={p.name}
          className={`flex flex-col rounded-2xl border p-8 ${
            p.recommended ? 'border-mint/60 bg-highlight/30 shadow-[0_0_0_1px_rgba(94,234,212,0.25)]' : 'border-line bg-surface'
          }`}
        >
          {p.recommended && (
            <span className="mb-4 w-fit rounded-full bg-mint/15 px-3 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-mint">
              Recommended
            </span>
          )}
          <h2 className="text-xl font-semibold text-fg">{p.name}</h2>
          <p className="mt-5 flex items-baseline gap-2">
            <span className="font-display text-5xl text-fg">{p.price}</span>
            <span className="text-muted">one-time</span>
          </p>
          <p className="mt-2 text-sm text-muted">
            Later price {p.laterPrice} · list price {p.listPrice}
          </p>
          <CheckList className="mt-7 flex-1" items={p.features} />
          <ButtonLink to={LINKS.signIn} size="md" variant={p.recommended ? 'primary' : 'ghost'} className="mt-8 w-full">
            Select plan
          </ButtonLink>
        </article>
      ))}
    </div>
  );
}
