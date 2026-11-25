/**
 * Landing page for LTD (lifetime deal) customers, sent through the email campaign.
 *
 * Deliberately hidden: it is marked noindex in src/seo/routes.ts (so it is left out of
 * sitemap.xml, llms.txt and llms-full.txt) and nothing on the website links to it.
 * Keep it that way: don't add it to NAV or FOOTER_COLUMNS in src/config.ts.
 */
import { Link } from 'react-router-dom';
import { ArrowRight, Clock, FileCheck2, Repeat, ShieldCheck } from 'lucide-react';
import { BrowserFrame, ButtonLink, CheckList, CtaPanel, Eyebrow, SCREENS, SectionHeader } from '../components/ui';
import { StatusPill } from '../components/einvoicing';
import { LTD_PRICING_PATH } from '../components/LtdPlans';
import { LINKS } from '../config';

/** Where "Explore the Module" leads: the feature list on the E-Invoicing page. */
const E_INVOICING_FEATURES = '/e-invoicing/#features';

const PAINS = [
  {
    icon: Clock,
    title: 'Hours lost every month',
    desc: 'Copying customer details, line items and VAT into an invoice template, one invoice at a time.',
  },
  {
    icon: Repeat,
    title: 'Recurring work done by hand',
    desc: 'The same customers, the same amounts, every month. Easy to forget one, easy to send one twice.',
  },
  {
    icon: ShieldCheck,
    title: 'PDFs won’t be enough for German B2B',
    desc: 'German businesses must be able to receive e-invoices since 2025, and issuing them becomes mandatory from 2027–2028.',
  },
];

const STEPS = [
  { title: 'Choose your LTD plan', desc: 'Pick Start, Business or Scale. You pay once, and your e-invoice allowance renews every month.' },
  { title: 'Add your customers and plans', desc: 'Enter customer details once, or set up the plans you bill every month.' },
  { title: 'Let invoices go out on their own', desc: 'Renewals are invoiced automatically, and e-invoices are checked before they are generated.' },
];

export default function LtdPage() {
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
            Still generating invoices manually?
          </h1>
          <p className="mt-6 max-w-[34rem] text-lg leading-relaxed sm:text-[1.1875rem]">
            Meet E-Invoicing and Subscription Billing. Automate your invoice generation, bill recurring customers on
            schedule, and send e-invoices that meet German rules, without changing your accounting software.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <ButtonLink to={E_INVOICING_FEATURES}>Explore the Module</ButtonLink>
            <ButtonLink to={LINKS.demo} variant="ghost">
              Book a Demo
            </ButtonLink>
          </div>
          <p className="mt-4 text-sm text-muted">
            LTD plans from €149, paid once ·{' '}
            <Link to={LTD_PRICING_PATH} className="link-mint">
              See the plans
            </Link>
          </p>
        </div>
        <BrowserFrame
          src={SCREENS.eInvoicingDashboard}
          alt="E-Invoicing overview: automation on, invoice counts by status, items needing attention, expected collections, connected systems and pending invoices with XRechnung/ZUGFeRD status"
          eager
        />
      </section>

      <section className="container-x py-20 sm:py-24" aria-labelledby="ltd-pains">
        <SectionHeader eyebrow="Why switch" title={<span id="ltd-pains">Manual invoicing doesn’t scale</span>} />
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
              <Link to="/e-invoicing/" className="link-mint mt-7 inline-flex items-center gap-1">
                See how E-Invoicing works <ArrowRight size={16} aria-hidden="true" />
              </Link>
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
              <Link to="/subscription-billing/" className="link-mint mt-7 inline-flex items-center gap-1">
                See how Subscription Billing works <ArrowRight size={16} aria-hidden="true" />
              </Link>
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
        title="Stop typing invoices. Start sending them automatically."
        subtitle="LTD plans start at €149, paid once. Prefer a walkthrough? Book 20 minutes with our team."
        primary={{ label: 'Explore the Module', to: E_INVOICING_FEATURES }}
        secondary={{ label: 'See LTD Pricing', to: LTD_PRICING_PATH }}
      />
    </>
  );
}
