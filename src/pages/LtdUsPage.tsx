/**
 * LTD landing page for US customers (/ltd/us/). The German-market LTD funnel is /ltd/ →
 * /ltd/benefits/ → /ltd/pricing/; this is a single, self-contained page with its own pricing section.
 *
 * Positioning: automation, efficiency and structured invoice data. Do NOT lead with German deadlines,
 * XRechnung/ZUGFeRD or EU regulation, and never imply US businesses face a German-style mandate.
 * Formats and accounting connections are stated plainly (they are European) in the FAQ.
 *
 * Hidden like the other LTD pages: noindex in src/seo/routes.ts and not linked from the site.
 * Prices, limits and checkout links come from LTD_PLANS in src/components/LtdPlans.tsx.
 */
import {
  ArrowDown,
  ArrowLeftRight,
  BookOpen,
  Braces,
  Check,
  Globe,
  Keyboard,
  Layers,
  Mail,
  SearchCheck,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import { BrowserFrame, ButtonLink, CheckList, Eyebrow, SCREENS, SectionHeader } from '../components/ui';
import { FaqList } from '../components/einvoicing';
import { LTD_ENDED_NOTE, LTD_OFFER_ENDS_TEXT, LtdPlanCards, useLtdOfferEnded } from '../components/LtdPlans';
import { LINKS } from '../config';

const PRICING = '/ltd/us/#pricing';
const HOW_IT_WORKS = '/ltd/us/#how-it-works';
const PRICE_LINE = 'LTD from €149 · One-time payment';

const PROBLEMS = [
  { icon: Keyboard, title: 'Re-entering invoice information', desc: 'Typing the same customer details, line items and totals into one more system.' },
  { icon: SearchCheck, title: 'Manually checking invoice details', desc: 'Reading every invoice by eye to catch a wrong total, tax rate or missing field.' },
  { icon: Layers, title: 'Managing multiple invoice formats', desc: 'A PDF for one customer, structured data for another, and a different template each time.' },
  { icon: ArrowLeftRight, title: 'Moving invoice information between systems', desc: 'Downloading, uploading and retyping invoices to get them into your accounting.' },
];

const FLOW = ['MYFUNDBOX', 'Invoice data', 'Validation', 'Electronic invoice', 'QuickBooks, Xero / your customer'];

const BENEFITS = [
  { icon: Keyboard, title: 'Less Manual Data Entry', desc: 'Reduce repetitive invoice creation work. Invoice data you already have is reused, not retyped.' },
  { icon: ShieldCheck, title: 'Fewer Invoice Errors', desc: 'Validate invoice information before sending, with problems explained in plain language.' },
  { icon: Braces, title: 'Structured Invoice Data', desc: 'Move beyond simple PDF-only invoicing to invoices software can read without retyping.' },
  { icon: Zap, title: 'Faster Workflow', desc: 'Create and process invoices more efficiently, from one place.' },
  { icon: BookOpen, title: 'Accounting Workflow', desc: 'Send invoice data to QuickBooks or Xero instead of uploading or retyping it by hand.' },
  { icon: Globe, title: 'Future-Ready', desc: 'Build a more modern invoicing workflow as electronic invoicing continues to expand globally.' },
];

const FEATURES = [
  'Structured electronic invoices',
  'Invoice validation before sending',
  'Error detection, explained in plain language',
  'Uses your existing MYFUNDBOX invoice data',
  'QuickBooks and Xero integration',
  'Invoice status and tracking',
  'Supported formats: ZUGFeRD (PDF + data) and XRechnung (XML)',
  'Built into your MYFUNDBOX account',
];

const WHY_NOW = [
  'Stop relying only on PDFs',
  'Reduce repetitive work',
  'Reduce manual errors',
  'Prepare for the continued growth of electronic invoicing',
  'Lock in LTD access with a one-time payment',
];

const PROOF_STEPS = [
  { title: 'Invoice creation', desc: 'You create invoices in MYFUNDBOX as you do today.' },
  { title: 'Validation', desc: 'Each invoice is checked before an electronic invoice is generated.' },
  { title: 'Electronic invoice', desc: 'A structured invoice is generated from the same data.' },
  { title: 'Accounting workflow', desc: 'The invoice data goes to QuickBooks or Xero, and each invoice is tracked by status.' },
];

const FAQ = [
  {
    q: 'What is an electronic invoice?',
    a: 'An electronic invoice carries its details as structured data that software can read, not only as a picture of an invoice in a PDF. The receiving system can pick up the customer, line items, tax and totals without anyone retyping them.',
  },
  {
    q: 'Is this only for German businesses?',
    a: 'No. MYFUNDBOX E-Invoicing was built to European e-invoicing standards first, which is why the formats it generates are European ones. Any MYFUNDBOX customer can use it to automate invoice creation, validation and handover.',
  },
  {
    q: 'Can US businesses use it?',
    a: 'Yes. This offer is not about a US legal requirement. It is about less manual work and cleaner invoice data, connected to QuickBooks or Xero. It is also useful if you invoice customers in Europe, who increasingly expect electronic invoices.',
  },
  {
    q: 'Can I use my existing MYFUNDBOX invoices?',
    a: 'Yes. E-Invoicing works with the invoice and customer data already in your MYFUNDBOX account.',
  },
  {
    q: 'Do I have to recreate my invoices?',
    a: 'No. You keep creating invoices in MYFUNDBOX the way you do today. E-Invoicing picks them up, validates them and generates the electronic invoice.',
  },
  {
    q: 'What formats are supported?',
    a: 'ZUGFeRD, a PDF with the invoice data embedded, which opens like any PDF, and XRechnung, a pure XML invoice. Both follow the European standard EN 16931. Peppol delivery is added to LTD Scale when it goes live.',
  },
  {
    q: 'How does validation work?',
    a: 'Before an electronic invoice is generated, it is checked for required fields, structured data, tax categories and rates, and correct totals. If something is wrong, you see what and where, in plain language, and fix it before anything is sent.',
  },
  {
    q: 'Is there a monthly subscription?',
    a: 'No. Each LTD plan is a one-time payment. Your e-invoice allowance renews every month, and unused e-invoices carry forward.',
  },
  {
    q: 'Is this separate from my existing MYFUNDBOX LTD?',
    a: 'It is a separate one-time purchase that is added to your existing MYFUNDBOX account. Your current lifetime deal stays exactly as it is. Buy with the same email address as your existing account so the plan is added to it.',
  },
  {
    q: 'What accounting systems are supported?',
    a: 'QuickBooks and Xero, so invoice data reaches your books without uploading or retyping. Lexware Office, DATEV and sevdesk are supported too. The Business and Scale plans also include CRM and API connections.',
  },
];

function PriceBadge() {
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
      <span className="rounded-full border border-mint/50 bg-mint/10 px-4 py-1.5 font-semibold text-fg">
        LTD from €149 — One-Time Payment
      </span>
      <span className="text-sm text-muted">No monthly E-Invoicing subscription</span>
    </div>
  );
}

export default function LtdUsPage() {
  const ended = useLtdOfferEnded();
  return (
    <>
      {/* 1. Hero */}
      <section className="container-x grid items-center gap-14 pb-16 pt-14 sm:pt-20 lg:grid-cols-[1fr_1.1fr] lg:gap-12 lg:pt-24">
        <div>
          <Eyebrow tone="muted">MYFUNDBOX E-Invoicing · LTD offer</Eyebrow>
          <h1 className="font-display mt-5 text-[2.5rem] leading-[1.06] sm:text-[3.25rem] lg:text-[3.5rem]">
            Stop Creating Invoices the Hard Way
          </h1>
          <p className="mt-6 max-w-[34rem] text-lg leading-relaxed sm:text-[1.1875rem]">
            Use the invoice data you already have in MYFUNDBOX to simplify invoice creation, validation and delivery.
          </p>
          <div className="mt-7">{ended ? <p className="text-muted">{LTD_ENDED_NOTE}</p> : <PriceBadge />}</div>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink to={ended ? LINKS.signIn : PRICING}>{ended ? 'Sign In' : 'Get E-Invoicing LTD'}</ButtonLink>
            <ButtonLink to={HOW_IT_WORKS} variant="ghost">
              See How It Works
            </ButtonLink>
          </div>
        </div>
        <BrowserFrame
          src={SCREENS.eInvoicingDashboard}
          alt="MYFUNDBOX E-Invoicing overview: invoice counts by status, items needing attention, connected systems and pending invoices"
          eager
        />
      </section>

      {/* 2. The problem */}
      <section className="border-t border-line" aria-labelledby="us-problem">
        <div className="container-x py-20 sm:py-24">
          <SectionHeader eyebrow="The problem" id="us-problem" title="How Much Time Are You Losing to Invoice Administration?" />
          <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {PROBLEMS.map(({ icon: Icon, title, desc }) => (
              <article key={title} className="bg-surface p-7">
                <span className="icon-tile">
                  <Icon size={20} aria-hidden="true" />
                </span>
                <h3 className="mt-6 text-lg font-semibold">{title}</h3>
                <p className="mt-2.5 leading-relaxed">{desc}</p>
              </article>
            ))}
          </div>
          <p className="mx-auto mt-10 max-w-2xl text-center text-lg text-fg">
            MYFUNDBOX E-Invoicing helps turn this into a more structured workflow.
          </p>
        </div>
      </section>

      {/* 3. The MYFUNDBOX advantage */}
      <section id="how-it-works" className="border-t border-line" aria-labelledby="us-advantage">
        <div className="container-x grid items-center gap-14 py-20 sm:py-24 lg:grid-cols-2">
          <SectionHeader
            align="left"
            eyebrow="The MYFUNDBOX advantage"
            id="us-advantage"
            title="Your Invoice Data Is Already in MYFUNDBOX"
            lead="Don’t recreate invoices in another system. Use the information you already have and move toward a more automated electronic invoicing workflow."
          />
          <ol className="mx-auto flex w-full max-w-sm flex-col items-stretch" aria-label="How invoice data flows">
            {FLOW.map((step, i) => (
              <li key={step} className="flex flex-col items-center">
                <span
                  className={`w-full rounded-xl border px-5 py-4 text-center font-semibold ${
                    i === 0 ? 'border-mint/60 bg-highlight/40 text-fg' : 'border-line bg-surface text-fg'
                  }`}
                >
                  {step}
                </span>
                {i < FLOW.length - 1 && <ArrowDown size={20} className="my-2 text-mint" aria-hidden="true" />}
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 4. Benefits */}
      <section className="border-t border-line" aria-labelledby="us-benefits">
        <div className="container-x py-20 sm:py-24">
          <SectionHeader eyebrow="Benefits" id="us-benefits" title="Less Admin. More Time for Your Business." />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {BENEFITS.map(({ icon: Icon, title, desc }) => (
              <article key={title} className="card p-7">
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

      {/* 5. Product features */}
      <section className="border-t border-line" aria-labelledby="us-features">
        <div className="container-x py-20 sm:py-24">
          <SectionHeader eyebrow="Product features" id="us-features" title="Everything You Need to Automate Invoicing" />
          <ul className="mx-auto mt-14 grid max-w-4xl gap-x-10 gap-y-4 sm:grid-cols-2">
            {FEATURES.map((f) => (
              <li key={f} className="flex items-start gap-3 text-lg text-fg/90">
                <Check size={20} className="mt-1 shrink-0 text-mint" aria-hidden="true" />
                {f}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 6. Pricing */}
      <section id="pricing" className="border-t border-line" aria-labelledby="us-pricing">
        <div className="container-x py-20 sm:py-24">
          <SectionHeader
            eyebrow="LTD pricing"
            id="us-pricing"
            title="One-Time LTD. No Monthly E-Invoicing Subscription."
            lead={ended ? LTD_ENDED_NOTE : 'Pay once. Keep your LTD access.'}
          />
          {!ended && (
            <>
              <div className="mt-14">
                <LtdPlanCards tags={{ 'LTD Start': 'Best for small businesses' }} />
              </div>
              <div className="mx-auto mt-10 grid max-w-4xl gap-6 md:grid-cols-2">
                <div className="card p-7">
                  <p className="font-semibold text-fg">Included in every LTD plan</p>
                  <CheckList
                    className="mt-4"
                    items={[
                      'Invoice validation before sending',
                      'Monthly e-invoice allowance; unused e-invoices carry forward',
                      'Future updates to your plan’s features',
                      'One-time payment, no subscription',
                    ]}
                  />
                </div>
                <div className="flex gap-4 rounded-2xl border border-mint/40 bg-highlight/30 p-7">
                  <span className="icon-tile shrink-0">
                    <Mail size={20} aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-semibold text-fg">Use the email of your MYFUNDBOX account</p>
                    <p className="mt-1.5 leading-relaxed">
                      Buy with the same email address as your existing MYFUNDBOX account, so the plan is added to it.
                    </p>
                  </div>
                </div>
              </div>
              <p className="mx-auto mt-8 max-w-2xl text-center text-sm text-muted">
                Prices in euros. VAT is added at checkout where it applies. Offer ends {LTD_OFFER_ENDS_TEXT}.
              </p>
            </>
          )}
        </div>
      </section>

      {/* 7. Why buy now */}
      <section className="border-t border-line" aria-labelledby="us-why-now">
        <div className="container-x grid items-center gap-12 py-20 sm:py-24 lg:grid-cols-2">
          <SectionHeader align="left" eyebrow="Why now" id="us-why-now" title="Start Improving Your Invoicing Workflow Now" />
          <CheckList className="text-lg" items={WHY_NOW} />
        </div>
      </section>

      {/* 8. Proof */}
      <section className="border-t border-line" aria-labelledby="us-proof">
        <div className="container-x py-20 sm:py-24">
          <SectionHeader eyebrow="See it in the product" id="us-proof" title="From Invoice to Electronic Invoice, in One Place" />
          <ol className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {PROOF_STEPS.map((s, i) => (
              <li key={s.title} className="bg-surface p-7">
                <span className="font-mono text-sm text-mint">0{i + 1}</span>
                <h3 className="mt-4 text-lg font-semibold">{s.title}</h3>
                <p className="mt-2.5 leading-relaxed">{s.desc}</p>
              </li>
            ))}
          </ol>
          <div className="mx-auto mt-12 max-w-5xl">
            <BrowserFrame
              src={SCREENS.eInvoicingDashboard}
              alt="E-Invoicing dashboard in MYFUNDBOX: invoices by status, validation issues to fix and invoices handed over to accounting"
            />
          </div>
        </div>
      </section>

      {/* 9. FAQ */}
      <section className="border-t border-line" aria-labelledby="us-faq">
        <div className="container-x py-20 sm:py-24">
          <SectionHeader eyebrow="FAQ" id="us-faq" title="Questions About E-Invoicing LTD" />
          <div className="mx-auto mt-14 max-w-3xl">
            <FaqList items={FAQ} />
          </div>
        </div>
      </section>

      {/* 10. Final CTA */}
      <section className="container-x py-16 sm:py-24">
        <div className="cta-glow rounded-3xl border border-line px-6 py-16 text-center sm:px-12 sm:py-24">
          <SectionHeader
            title="Make Your Invoicing Workflow Smarter"
            lead="Use the invoice information you already have in MYFUNDBOX and move toward a faster, more structured invoicing process."
          />
          <div className="mt-10 flex justify-center">
            <ButtonLink to={ended ? LINKS.signIn : PRICING}>{ended ? 'Sign In' : 'Get My E-Invoicing LTD'}</ButtonLink>
          </div>
          <p className="mt-4 text-sm text-muted">{ended ? LTD_ENDED_NOTE : PRICE_LINE}</p>
        </div>
      </section>
    </>
  );
}
