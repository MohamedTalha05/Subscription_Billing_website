/**
 * LTD (lifetime deal) plans: one-time prices offered only to LTD customers.
 *
 * Keep these hidden from the public site. Use them only on the LTD email-campaign pages
 * (/ltd/, /ltd/benefits/ and /ltd/pricing/, all noindex and unlinked from the site), never on the
 * public pricing page, in structured data, llms.txt or the FAQ. LTD customers have no free plan,
 * so don't pair these with "start free" copy. "Select plan" opens that plan's MYFUNDBOX checkout
 * (checkoutUrl), where the customer pays with the email of their existing account.
 */
import { useEffect, useState } from 'react';
import { ButtonLink, CheckList } from './ui';

/** The LTD pricing page. Landing and benefits pages link here. */
export const LTD_PRICING_PATH = '/ltd/pricing/';

/**
 * Last day of the LTD offer. Update this one date to extend or rerun the campaign; every LTD page
 * reads it from here.
 */
export const LTD_OFFER_ENDS = '2026-12-15';
export const LTD_OFFER_ENDS_TEXT = new Date(`${LTD_OFFER_ENDS}T12:00:00Z`).toLocaleDateString('en-GB', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
});

/** Short line shown under LTD calls to action. LTD prices exclude VAT, which is added at checkout. */
export const LTD_PRICE_NOTE = `LTD plans from €149, paid once, excl. VAT · Offer ends ${LTD_OFFER_ENDS_TEXT}`;

/** Shown in place of the offer once it has ended. */
export const LTD_ENDED_NOTE = `The LTD offer ended on ${LTD_OFFER_ENDS_TEXT}.`;

/** The offer runs to the end of LTD_OFFER_ENDS, German time (CET, UTC+1 in December). */
const LTD_OFFER_ENDS_AT = new Date(`${LTD_OFFER_ENDS}T23:59:59+01:00`).getTime();

/**
 * True once the LTD offer has ended. The pages are prerendered at build time, so the check runs in
 * the visitor's browser: the first render always shows the offer (matching the prebuilt HTML), and
 * the page switches to "offer ended" as soon as it loads after the deadline, or at the deadline
 * itself if the page is open at that moment. No rebuild or deploy is needed when the offer ends.
 */
export function useLtdOfferEnded(): boolean {
  const [ended, setEnded] = useState(false);
  useEffect(() => {
    const check = () => setEnded(Date.now() > LTD_OFFER_ENDS_AT);
    check();
    const msLeft = LTD_OFFER_ENDS_AT - Date.now();
    // setTimeout only accepts delays up to ~24.8 days; longer waits are covered by the check on load.
    if (msLeft > 0 && msLeft < 2 ** 31 - 1) {
      const timer = setTimeout(check, msLeft + 1000);
      return () => clearTimeout(timer);
    }
  }, []);
  return ended;
}

export type LtdPlan = {
  name: string;
  /** E-invoices included each month (renews monthly; unused ones carry forward). */
  perMonth: number;
  price: string;
  laterPrice: string;
  listPrice: string;
  features: string[];
  recommended?: boolean;
  /** MYFUNDBOX payment page for this plan. "Select plan" goes straight here. */
  checkoutUrl: string;
};

/** Also used by the German LTD page (src/pages/LtdDePage.tsx), so prices and checkout links stay in one place. */
export const LTD_PLANS: LtdPlan[] = [
  {
    name: 'LTD Start',
    perMonth: 150,
    price: '€149',
    laterPrice: '€199',
    listPrice: '€99 / year',
    checkoutUrl: 'https://pay.myfundbox.com/OVP/?token=NH169ErmrwthLl46PeHz4w',
    features: [
      '150 e-invoices per month, every month',
      'Unused e-invoices carry forward',
      '1 user',
      'Future updates to Start features included',
    ],
  },
  {
    name: 'LTD Business',
    perMonth: 500,
    price: '€349',
    laterPrice: '€499',
    listPrice: '€290 / year',
    recommended: true,
    checkoutUrl: 'https://pay.myfundbox.com/OVP/?token=CVyo8ZVH2F-E7qNZDJ_3SA',
    features: [
      'Everything in the Start plan, for life',
      '500 e-invoices per month, every month',
      '3 users',
      'Auto-send rules, CRM and API connections',
    ],
  },
  {
    name: 'LTD Scale',
    perMonth: 2500,
    price: '€899',
    laterPrice: '€1,299',
    listPrice: '€790 / year',
    checkoutUrl: 'https://pay.myfundbox.com/OVP/?token=oi1F2MaxMMENN4mXgUEzSA',
    features: [
      'Everything in the Business plan, for life',
      '2,500 e-invoices per month, every month',
      'Several companies, unlimited users',
      'Peppol delivery when live (network fee passed on)',
    ],
  },
];

/**
 * The three LTD plan cards. `tags` adds an extra label to a plan by name (e.g. the US page marks
 * LTD Start "Best for small businesses"); prices, limits and checkout links always come from LTD_PLANS.
 */
export function LtdPlanCards({ tags = {} }: { tags?: Record<string, string> }) {
  return (
    <div className="mx-auto grid max-w-6xl items-stretch gap-6 lg:grid-cols-3">
      {LTD_PLANS.map((p) => (
        <article
          key={p.name}
          className={`flex flex-col rounded-2xl border p-8 ${
            p.recommended ? 'border-mint/60 bg-highlight/30 shadow-[0_0_0_1px_rgba(94,234,212,0.25)]' : 'border-line bg-surface'
          }`}
        >
          {(p.recommended || tags[p.name]) && (
            <span className="mb-4 w-fit rounded-full bg-mint/15 px-3 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-mint">
              {tags[p.name] ?? 'Recommended'}
            </span>
          )}
          <h2 className="text-xl font-semibold text-fg">{p.name}</h2>
          <p className="mt-5 flex items-baseline gap-2">
            <span className="font-display text-5xl text-fg">{p.price}</span>
            <span className="text-muted">one-time, excl. VAT</span>
          </p>
          <p className="mt-2 text-sm text-muted">
            Later price {p.laterPrice} · list price {p.listPrice}
          </p>
          <CheckList className="mt-7 flex-1" items={p.features} />
          <ButtonLink to={p.checkoutUrl} size="md" variant={p.recommended ? 'primary' : 'ghost'} className="mt-8 w-full">
            Select plan
          </ButtonLink>
        </article>
      ))}
    </div>
  );
}
