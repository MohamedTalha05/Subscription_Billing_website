/**
 * Landing page for the second LTD email ("Why create invoices manually?" → Discover the Benefits).
 * The first email links to /ltd/ (LtdPage), which introduces the two modules; this one makes the
 * case for automating, benefit by benefit.
 *
 * Deliberately hidden, like /ltd/: it is marked noindex in src/seo/routes.ts (so it is left out of
 * sitemap.xml, llms.txt and llms-full.txt) and nothing on the website links to it.
 * Keep it that way: don't add it to NAV or FOOTER_COLUMNS in src/config.ts.
 */
import { CalendarCheck, Check, Clock, FileCheck2, Link2, RefreshCw, ShieldCheck, X } from 'lucide-react';
import { BrowserFrame, ButtonLink, CtaPanel, Eyebrow, SCREENS, SectionHeader } from '../components/ui';
import { LTD_PRICING_PATH } from '../components/LtdPlans';

/**
 * The modules section of the LTD landing page. LTD pages never link to the public product or pricing
 * pages: those show the subscription plans and free trial, which don't apply to LTD customers.
 */
const MODULES = '/ltd/#ltd-modules';

const BENEFITS = [
  {
    icon: Clock,
    title: 'Your time back',
    desc: 'Customer details, line items and VAT are entered once. After that, invoices are generated for you instead of typed into a template one by one.',
  },
  {
    icon: CalendarCheck,
    title: 'No missed or doubled invoices',
    desc: 'Plans renew on schedule and each renewal is invoiced automatically, so nobody has to remember who to bill this month.',
  },
  {
    icon: FileCheck2,
    title: 'Errors caught before sending',
    desc: 'Every e-invoice is checked against EN 16931 and German rules before it is generated, and problems are explained in plain language.',
  },
  {
    icon: ShieldCheck,
    title: 'Ready for German e-invoicing',
    desc: 'XRechnung and ZUGFeRD come from the same invoice data, so you can send whichever format your customer asks for.',
  },
  {
    icon: RefreshCw,
    title: 'Failed payments followed up',
    desc: 'Dunning retries failed payments on a schedule, so you are not chasing card declines and bounced debits by hand.',
  },
  {
    icon: Link2,
    title: 'Your accounting stays as it is',
    desc: 'Invoices are handed to Lexware Office, DATEV or sevdesk. Bookkeeping and tax work carry on the way they do today.',
  },
];

const COMPARISON = [
  { task: 'Monthly invoices for regular customers', manual: 'Copied from last month’s template', auto: 'Generated on every renewal' },
  { task: 'Remembering who to bill', manual: 'A list, a calendar or memory', auto: 'Handled by the billing schedule' },
  { task: 'Checking an invoice before it goes out', manual: 'Read through by eye', auto: 'Validated against EN 16931 and German rules' },
  { task: 'German B2B e-invoices', manual: 'A PDF, which won’t be enough', auto: 'XRechnung or ZUGFeRD from the same data' },
  { task: 'Failed payments', manual: 'Noticed late, chased by email', auto: 'Retried automatically by dunning' },
  { task: 'Getting invoices into your accounting', manual: 'Uploaded or retyped', auto: 'Handed over to your accounting software' },
];

const QUESTIONS = [
  {
    q: 'Do I have to replace my accounting software?',
    a: 'No. E-Invoicing creates and checks the invoices, then hands them to Lexware Office, DATEV or sevdesk. Your bookkeeping, VAT returns and year-end work stay where they are.',
  },
  {
    q: 'What does it cost?',
    a: 'LTD plans are paid once: Start €149, Business €349 and Scale €899. Each comes with an e-invoice allowance that renews every month, from 150 to 2,500 e-invoices.',
  },
  {
    q: 'Do I need e-invoicing yet?',
    a: 'German businesses must already be able to receive e-invoices, since 2025. Issuing them becomes mandatory for B2B invoices from 2027–2028, depending on your turnover. Starting now gives you time to get it right.',
  },
  {
    q: 'Can I try it on my real invoices?',
    a: 'Yes. Add a customer and create an invoice the way you normally would, and see the e-invoice and its validation result before anything is sent.',
  },
];

export default function LtdBenefitsPage() {
  return (
    <>
      <section className="container-x grid items-center gap-14 pb-16 pt-14 sm:pt-20 lg:grid-cols-[1fr_1.1fr] lg:gap-12 lg:pt-24">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full bg-mint/15 px-3 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-mint">
              Work smarter
            </span>
            <Eyebrow tone="muted">For LTD customers</Eyebrow>
          </div>
          <h1 className="font-display mt-5 text-[2.5rem] leading-[1.06] sm:text-[3.25rem] lg:text-[3.5rem]">
            Why create invoices manually?
          </h1>
          <p className="mt-6 max-w-[34rem] text-lg leading-relaxed sm:text-[1.1875rem]">
            Automate invoice generation with E-Invoicing and Subscription Billing, and spend less time on repetitive
            billing tasks. Here is what changes when your invoices run themselves.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <ButtonLink to={LTD_PRICING_PATH}>See LTD Pricing</ButtonLink>
            <ButtonLink to={MODULES} variant="ghost">
              Explore the Modules
            </ButtonLink>
          </div>
          <p className="mt-4 text-sm text-muted">LTD plans from €149, paid once</p>
        </div>
        <BrowserFrame
          src={SCREENS.billing}
          alt="Subscription Billing: plans and recurring invoices generated automatically on each renewal"
          eager
        />
      </section>

      <section className="container-x py-20 sm:py-24" aria-labelledby="benefits">
        <SectionHeader
          eyebrow="The benefits"
          title={<span id="benefits">What you stop doing by hand</span>}
          lead="Six jobs that take time every month when invoicing is manual, and what happens to each once it is automated."
        />
        <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {BENEFITS.map(({ icon: Icon, title, desc }) => (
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

      <section className="border-t border-line" aria-labelledby="compare">
        <div className="container-x py-20 sm:py-24">
          <SectionHeader eyebrow="Side by side" title={<span id="compare">Manual invoicing vs automated</span>} />
          <div className="mt-14 overflow-x-auto rounded-2xl border border-line">
            <table className="w-full min-w-[40rem] border-collapse text-left">
              <thead className="bg-surface-2 text-sm text-fg">
                <tr>
                  <th scope="col" className="px-6 py-4 font-semibold">Task</th>
                  <th scope="col" className="px-6 py-4 font-semibold">Done manually</th>
                  <th scope="col" className="px-6 py-4 font-semibold text-mint">Automated</th>
                </tr>
              </thead>
              <tbody className="bg-surface">
                {COMPARISON.map((r) => (
                  <tr key={r.task} className="border-t border-line align-top">
                    <th scope="row" className="px-6 py-4 font-semibold text-fg">{r.task}</th>
                    <td className="px-6 py-4">
                      <span className="flex gap-2.5">
                        <X size={18} className="mt-1 shrink-0 text-muted" aria-hidden="true" />
                        {r.manual}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-fg">
                      <span className="flex gap-2.5">
                        <Check size={18} className="mt-1 shrink-0 text-mint" aria-hidden="true" />
                        {r.auto}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="border-t border-line" aria-labelledby="ltd-questions">
        <div className="container-x py-20 sm:py-24">
          <SectionHeader eyebrow="Before you start" title={<span id="ltd-questions">Questions LTD customers ask</span>} />
          <dl className="mx-auto mt-14 grid max-w-5xl gap-x-12 gap-y-10 md:grid-cols-2">
            {QUESTIONS.map(({ q, a }) => (
              <div key={q}>
                <dt className="font-display text-xl text-fg">{q}</dt>
                <dd className="mt-3 text-lg leading-relaxed">{a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <CtaPanel
        eyebrow="For LTD customers"
        title="Let your next invoice create itself."
        subtitle="LTD plans start at €149, paid once, and your monthly e-invoice allowance renews every month."
        primary={{ label: 'See LTD Pricing', to: LTD_PRICING_PATH }}
        secondary={{ label: 'Explore the Modules', to: MODULES }}
      />
    </>
  );
}
