/**
 * LTD funnel, step 1 of 3: Introduction (problem + solution + compliance context).
 * Then /ltd/benefits/ (features, product demonstration, advantages) and /ltd/pricing/ (offer, terms,
 * upgrade). The upgrade itself happens inside the app.
 *
 * Deliberately hidden: it is marked noindex in src/seo/routes.ts (so it is left out of
 * sitemap.xml, llms.txt and llms-full.txt) and nothing on the website links to it.
 * Keep it that way: don't add it to NAV or FOOTER_COLUMNS in src/config.ts.
 */
import { FileCheck2, FileWarning, Inbox, Repeat, ScanLine } from 'lucide-react';
import { BrowserFrame, ButtonLink, CheckList, CtaPanel, Eyebrow, SCREENS, SectionHeader } from '../components/ui';
import { DeadlineStrip, StatusPill } from '../components/einvoicing';
import {
  LTD_ENDED_NOTE,
  LTD_OFFER_ENDS_TEXT,
  LTD_PRICE_NOTE,
  LTD_PRICING_PATH,
  useLtdOfferEnded,
} from '../components/LtdPlans';
import { MANDATE_TIMELINE } from '../content/eInvoicing';

/** The three dates that matter to an LTD customer, from the site-wide mandate timeline. */
const KEY_DATES = MANDATE_TIMELINE.filter((s) => ['2025', '2027', '2028'].includes(s.year));

/**
 * "Explore the Module" stays on this page. LTD pages never link to the public product or pricing
 * pages: those show the subscription plans and free trial, which don't apply to LTD customers.
 */
const MODULES = '/ltd/#ltd-modules';

/**
 * LTD customers already get their invoices as PDFs from their MYFUNDBOX account, so the case here is
 * not "stop invoicing by hand" but "a PDF stops being enough for German B2B invoices".
 * Dates follow the mandate timeline used across the site (src/content/eInvoicing.ts).
 */
const PAINS = [
  {
    icon: FileWarning,
    title: 'A PDF is not an e-invoice',
    desc: 'An e-invoice is structured data, XRechnung or ZUGFeRD, that software can read and check. A PDF, even one generated automatically, doesn’t count.',
  },
  {
    icon: ScanLine,
    title: 'A PDF means extra work for your customer',
    desc: 'Their accounting software reads e-invoices automatically. A PDF has to be typed in or scanned on their side.',
  },
  {
    icon: Inbox,
    title: 'Your customers can already receive them',
    desc: 'Every German business has had to accept e-invoices since 2025, so more of your customers will ask for XRechnung or ZUGFeRD instead of a PDF.',
  },
];

const STEPS = [
  { title: 'Choose your LTD plan', desc: 'Pick Start, Business or Scale, and buy with the same email as your Subscription Billing account. You pay once, your allowance renews every month and unused e-invoices carry forward.' },
  { title: 'Connect your MYFUNDBOX account', desc: 'The invoices you already create are picked up for you, so there is nothing to type in again.' },
  { title: 'Send e-invoices instead of PDFs', desc: 'Each invoice becomes XRechnung or ZUGFeRD and is checked against EN 16931 before it goes out.' },
];

export default function LtdPage() {
  const ended = useLtdOfferEnded();
  return (
    <>
      <section className="container-x grid items-center gap-14 pb-16 pt-14 sm:pt-20 lg:grid-cols-[1fr_1.1fr] lg:gap-12 lg:pt-24">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full bg-mint/15 px-3 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-mint">
              New module
            </span>
            <Eyebrow tone="muted">For LTD customers</Eyebrow>
          </div>
          <h1 className="font-display mt-5 text-[2.5rem] leading-[1.06] sm:text-[3.25rem] lg:text-[3.5rem]">
            Still sending PDF invoices?
          </h1>
          <p className="mt-6 max-w-[34rem] text-lg leading-relaxed sm:text-[1.1875rem]">
            Your MYFUNDBOX account already creates your invoices. E-Invoicing turns them into XRechnung and ZUGFeRD
            e-invoices that meet German rules, so you are ready before PDFs stop being enough for business customers.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <ButtonLink to={MODULES}>Explore the Module</ButtonLink>
            <ButtonLink to={LTD_PRICING_PATH} variant="ghost">
              See LTD Pricing
            </ButtonLink>
          </div>
          <p className="mt-4 text-sm text-muted">{ended ? LTD_ENDED_NOTE : LTD_PRICE_NOTE}</p>
        </div>
        <BrowserFrame
          src={SCREENS.eInvoicingDashboard}
          alt="E-Invoicing overview: automation on, invoice counts by status, items needing attention, expected collections, connected systems and pending invoices with XRechnung/ZUGFeRD status"
          eager
        />
      </section>

      <section className="container-x py-20 sm:py-24" aria-labelledby="ltd-pains">
        <SectionHeader eyebrow="Why switch" title={<span id="ltd-pains">Why a PDF is no longer enough</span>} />
        <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-3">
          {PAINS.map(({ icon: Icon, title, desc }) => (
            <article key={title} className="bg-surface p-7">
              <span className="icon-tile">
                <Icon size={20} aria-hidden="true" />
              </span>
              <h3 className="mt-6 text-lg font-semibold">{title}</h3>
              <p className="mt-2.5 leading-relaxed">{desc}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="border-t border-line" aria-labelledby="ltd-compliance">
        <div className="container-x py-20 sm:py-24">
          <SectionHeader
            eyebrow="Compliance context"
            title={<span id="ltd-compliance">What the German e-invoicing mandate means for you</span>}
            lead="The rules apply to invoices between businesses in Germany. Here is when each step takes effect."
          />
          <ol className="mt-14 grid gap-6 md:grid-cols-3">
            {KEY_DATES.map((s) => (
              <li key={s.year} className="card flex flex-col p-7">
                <span className="font-display text-3xl text-mint">{s.year}</span>
                <h3 className="mt-3 text-lg font-semibold">{s.title}</h3>
                <p className="mt-2.5 flex-1 leading-relaxed">{s.body}</p>
                <p className="mt-5 font-mono text-xs uppercase tracking-wider text-muted">{s.appliesTo}</p>
              </li>
            ))}
          </ol>
          <div className="mt-6">
            <DeadlineStrip withLink={false} />
          </div>
        </div>
      </section>

      <section className="border-t border-line" aria-labelledby="ltd-modules">
        <div className="container-x py-20 sm:py-24">
          <SectionHeader eyebrow="What you get" title={<span id="ltd-modules">Two modules, one invoicing workflow</span>} />
          <div className="mt-14 grid gap-6 md:grid-cols-2">
            <article className="card flex flex-col p-8">
              <span className="icon-tile">
                <FileCheck2 size={20} aria-hidden="true" />
              </span>
              <p className="eyebrow mt-6">E-Invoicing</p>
              <h3 className="font-display mt-3 text-2xl">From invoice to compliant e-invoice</h3>
              <CheckList
                className="mt-6 flex-1"
                items={[
                  'XRechnung and ZUGFeRD from the same invoice data',
                  'Checked against EN 16931 and German rules before it goes out',
                  'Errors explained in plain language',
                  'Handover to Lexware Office, DATEV and sevdesk',
                  '150 to 2,500 e-invoices a month on LTD plans',
                ]}
              />
            </article>
            <article className="card flex flex-col p-8">
              <span className="icon-tile">
                <Repeat size={20} aria-hidden="true" />
              </span>
              <p className="eyebrow mt-6">Subscription Billing</p>
              <h3 className="font-display mt-3 text-2xl">Recurring invoices on autopilot</h3>
              <CheckList
                className="mt-6 flex-1"
                items={[
                  'Plans and renewals invoiced automatically',
                  'Dunning that retries failed payments for you',
                  'Stripe, PayPal, GoCardless and Mollie in one place',
                  'EU VAT IDs checked at checkout',
                ]}
              />
            </article>
          </div>
          <div className="mt-6 flex flex-col gap-4 rounded-2xl border border-mint/40 bg-highlight/30 p-7 sm:flex-row sm:items-center sm:justify-between">
            <p className="leading-relaxed text-fg/90">
              <span className="mr-2 align-middle">
                <StatusPill status="Coming soon" />
              </span>
              Subscription Billing will hand every renewal straight to E-Invoicing, so recurring invoices to German
              businesses are compliant automatically.
            </p>
          </div>
        </div>
      </section>

      <section className="border-t border-line" aria-labelledby="ltd-steps">
        <div className="container-x py-20 sm:py-24">
          <SectionHeader eyebrow="Get started" title={<span id="ltd-steps">Up and running in three steps</span>} />
          <ol className="mt-14 grid gap-6 md:grid-cols-3">
            {STEPS.map((s, i) => (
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
        eyebrow="For LTD customers"
        title="Keep your invoices. Send them as e-invoices."
        subtitle={
          ended
            ? `${LTD_ENDED_NOTE} Your account and your lifetime deal stay exactly as they are.`
            : `LTD plans start at €149, paid once (excl. VAT). Your e-invoice allowance renews every month and unused e-invoices carry forward. Offer ends ${LTD_OFFER_ENDS_TEXT}.`
        }
        primary={{ label: 'See LTD Pricing', to: LTD_PRICING_PATH }}
        secondary={{ label: 'See the Benefits', to: '/ltd/benefits/' }}
      />
    </>
  );
}
