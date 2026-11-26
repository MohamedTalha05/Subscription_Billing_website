/**
 * LTD funnel, step 3 of 3: Special pricing (LTD offer + terms + upgrade CTA).
 * After /ltd/ and /ltd/benefits/. Each plan's "Select plan" opens its MYFUNDBOX checkout
 * (checkoutUrl in src/components/LtdPlans.tsx); the other calls to action lead to the plan cards.
 *
 * Deliberately hidden, like the other LTD pages: it is marked noindex in src/seo/routes.ts (so it is
 * left out of sitemap.xml, llms.txt and llms-full.txt) and only the LTD pages and emails link to it.
 * Keep it that way: don't add it to NAV or FOOTER_COLUMNS in src/config.ts or link it from /pricing/.
 *
 * Confirmed terms: one-time payment, prices excl. VAT (added at checkout), offer ends on
 * LTD_OFFER_ENDS (src/components/LtdPlans.tsx), unused e-invoices carry forward.
 */
import { BadgeCheck, CalendarClock, CalendarSync, CircleDollarSign, Mail, Sparkles, UserCheck } from 'lucide-react';
import { ButtonLink, CtaPanel, Eyebrow, SectionHeader } from '../components/ui';
import { LTD_ENDED_NOTE, LTD_OFFER_ENDS, LTD_OFFER_ENDS_TEXT, LtdPlanCards, useLtdOfferEnded } from '../components/LtdPlans';
import { LINKS } from '../config';

const TERMS = [
  {
    icon: CalendarClock,
    title: `Offer ends ${LTD_OFFER_ENDS_TEXT}`,
    desc: `The LTD prices are available until ${LTD_OFFER_ENDS_TEXT}. After that, each plan moves to its later price.`,
  },
  {
    icon: CircleDollarSign,
    title: 'Pay once, prices excl. VAT',
    desc: 'Each LTD plan is a one-time payment, with no monthly or yearly subscription. VAT is added on top of the price shown.',
  },
  {
    icon: CalendarSync,
    title: 'Unused e-invoices carry forward',
    desc: 'Your allowance (150, 500 or 2,500 a month) renews every month, and e-invoices you don’t use are carried forward.',
  },
  { icon: Sparkles, title: 'Future updates included', desc: 'Improvements to the features in your plan are included, for as long as you have it.' },
  { icon: UserCheck, title: 'For LTD customers only', desc: 'The offer applies to existing LTD accounts. Buy with the same email as your Subscription Billing account so it is added to your lifetime deal.' },
  { icon: BadgeCheck, title: 'Peppol on Scale', desc: 'Peppol delivery is added to LTD Scale when it goes live. The network’s own fee is passed on at cost.' },
];

const UPGRADE_STEPS = [
  { title: 'Choose your LTD plan', desc: 'Pick Start, Business or Scale above and select the plan.' },
  { title: 'Check out with the same email', desc: 'On the secure MYFUNDBOX checkout, use the email address of your existing Subscription Billing account.' },
  { title: 'Pay once', desc: 'Complete the one-time payment, and the plan is added to your lifetime deal.' },
];

/** What the page shows after LTD_OFFER_ENDS: no prices, terms or upgrade steps. */
function OfferEnded() {
  return (
    <section className="container-x pb-24 pt-14 text-center sm:pt-20 lg:pt-24">
      <div className="flex flex-wrap items-center justify-center gap-3">
        <span className="rounded-full border border-amber/60 bg-amber-bg px-3 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-amber">
          Offer ended
        </span>
        <Eyebrow tone="muted">For LTD customers</Eyebrow>
      </div>
      <h1 className="font-display mx-auto mt-5 max-w-3xl text-[2.5rem] leading-[1.06] sm:text-[3.25rem] lg:text-[3.5rem]">
        This LTD offer has ended.
      </h1>
      <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed sm:text-[1.1875rem]">
        {LTD_ENDED_NOTE} Thank you for your interest. Your account and your lifetime deal stay exactly as they are.
      </p>
      <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
        <ButtonLink to={LINKS.signIn}>Go to Your Account</ButtonLink>
        <ButtonLink to="/ltd/benefits/" variant="ghost">
          See What E-Invoicing Does
        </ButtonLink>
      </div>
    </section>
  );
}

export default function LtdPricingPage() {
  const ended = useLtdOfferEnded();
  if (ended) return <OfferEnded />;
  return (
    <>
      <section className="container-x pb-14 pt-14 text-center sm:pt-20 lg:pt-24">
        <div className="flex flex-wrap items-center justify-center gap-3">
          <span className="rounded-full bg-mint/15 px-3 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-mint">
            Special LTD pricing
          </span>
          <Eyebrow tone="muted">For LTD customers only</Eyebrow>
        </div>
        <h1 className="font-display mx-auto mt-5 max-w-3xl text-[2.5rem] leading-[1.06] sm:text-[3.25rem] lg:text-[3.5rem]">
          Add e-invoicing to your lifetime deal.
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed sm:text-[1.1875rem]">
          Pay once and send XRechnung and ZUGFeRD e-invoices from your MYFUNDBOX account, with an allowance that renews
          every month and unused e-invoices carried forward.
        </p>
        <p className="mx-auto mt-6 w-fit rounded-full border border-amber/60 bg-amber-bg px-4 py-1.5 text-sm text-amber">
          Offer ends <time dateTime={LTD_OFFER_ENDS}>{LTD_OFFER_ENDS_TEXT}</time> · Prices excl. VAT
        </p>
      </section>

      <section id="ltd-plans" className="container-x scroll-mt-28 pb-20 sm:pb-24" aria-label="LTD plans">
        <LtdPlanCards />
        <div className="mx-auto mt-10 flex max-w-3xl gap-4 rounded-2xl border border-mint/40 bg-highlight/30 p-6 text-left">
          <span className="icon-tile shrink-0">
            <Mail size={20} aria-hidden="true" />
          </span>
          <div>
            <p className="font-semibold text-fg">Use the same email as your Subscription Billing account</p>
            <p className="mt-1.5 leading-relaxed">
              At checkout, use the email address of your existing Subscription Billing account. That is
              how the LTD plan is added to your lifetime deal. A different email creates a separate account without your
              LTD offer.
            </p>
          </div>
        </div>
        <p className="mx-auto mt-8 max-w-2xl text-center text-sm text-muted">
          All prices exclude VAT, which is added at checkout. Select a plan to go to its secure checkout.
        </p>
      </section>

      <section className="border-t border-line" aria-labelledby="ltd-terms">
        <div className="container-x py-20 sm:py-24">
          <SectionHeader eyebrow="Offer terms" title={<span id="ltd-terms">How the LTD offer works</span>} />
          <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {TERMS.map(({ icon: Icon, title, desc }) => (
              <article key={title} className="bg-surface p-7">
                <span className="icon-tile">
                  <Icon size={20} aria-hidden="true" />
                </span>
                <h3 className="mt-6 text-lg font-semibold">{title}</h3>
                <p className="mt-2.5 leading-relaxed">{desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-line" aria-labelledby="ltd-upgrade">
        <div className="container-x py-20 sm:py-24">
          <SectionHeader eyebrow="Upgrade" title={<span id="ltd-upgrade">Upgrade in three steps</span>} />
          <ol className="mt-14 grid gap-6 md:grid-cols-3">
            {UPGRADE_STEPS.map((s, i) => (
              <li key={s.title} className="card p-7">
                <span className="font-mono text-sm text-mint">0{i + 1}</span>
                <h3 className="mt-4 text-lg font-semibold">{s.title}</h3>
                <p className="mt-2.5 leading-relaxed">{s.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CtaPanel
        eyebrow="Ready to upgrade?"
        title="Choose your LTD plan and check out."
        subtitle={`Use the same email as your Subscription Billing account, and you keep the account and invoices you already have. LTD prices end ${LTD_OFFER_ENDS_TEXT}.`}
        primary={{ label: 'Choose Your Plan', to: '#ltd-plans' }}
        secondary={{ label: 'See the Benefits Again', to: '/ltd/benefits/' }}
      />
    </>
  );
}
