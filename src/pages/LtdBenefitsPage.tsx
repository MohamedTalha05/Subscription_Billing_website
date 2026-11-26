/**
 * LTD funnel, step 2 of 3: Benefits (features + product demonstration + advantages).
 * After /ltd/ (problem, solution, compliance context); before /ltd/pricing/ (offer, terms, upgrade).
 *
 * LTD customers already get their invoices as PDFs from their MYFUNDBOX account, so the argument
 * here is PDF vs e-invoice, not manual vs automated.
 *
 * Deliberately hidden, like /ltd/: it is marked noindex in src/seo/routes.ts (so it is left out of
 * sitemap.xml, llms.txt and llms-full.txt) and nothing on the website links to it.
 * Keep it that way: don't add it to NAV or FOOTER_COLUMNS in src/config.ts.
 */
import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Check, FileCheck2, FileText, LayoutList, Link2, Play, RefreshCw, Repeat, X } from 'lucide-react';
import { ButtonLink, CtaPanel, Eyebrow, SCREENS, SectionHeader } from '../components/ui';
import {
  LTD_ENDED_NOTE,
  LTD_OFFER_ENDS_TEXT,
  LTD_PRICE_NOTE,
  LTD_PRICING_PATH,
  useLtdOfferEnded,
} from '../components/LtdPlans';

/**
 * The modules section of the LTD landing page. LTD pages never link to the public product or pricing
 * pages: those show the subscription plans and free trial, which don't apply to LTD customers.
 */
const MODULES = '/ltd/#ltd-modules';

/** What the dashboard in the screenshot shows, in the order an invoice moves through it. */
const DEMO_STEPS = [
  { title: 'Picked up', desc: 'New invoices from your MYFUNDBOX account arrive automatically, or with “Fetch New Invoices”.' },
  { title: 'Validated', desc: 'Each one is checked against EN 16931 and German rules. Anything missing is flagged with a fix.' },
  { title: 'Generated', desc: 'The invoice becomes XRechnung or ZUGFeRD, from the same data you already entered.' },
  { title: 'Sent', desc: 'Ready invoices go to your customer with one click, and the status shows when they are delivered.' },
];

/** Product demo video on YouTube (https://www.youtube.com/watch?v=6Rzr7LUQvzU). */
const DEMO_VIDEO_ID = '6Rzr7LUQvzU';

/**
 * The demo video, loaded only when the visitor asks for it. Until then it shows our own dashboard
 * screenshot with a play button, so nothing is requested from YouTube (no cookies, no IP sent to Google)
 * before a click. The site sets no non-essential cookies without consent; keep it that way.
 * Playback uses youtube-nocookie.com. "See It in Action" in the hero (#ltd-demo) also starts it.
 */
function DemoVideo() {
  const { hash } = useLocation();
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    if (hash === '#ltd-demo') setPlaying(true);
  }, [hash]);

  return (
    <figure className="mx-auto mt-14 max-w-[1180px] overflow-hidden rounded-2xl border border-line bg-[#13302a] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.6)]">
      <div className="relative aspect-video w-full">
        {playing ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${DEMO_VIDEO_ID}?autoplay=1&rel=0&modestbranding=1`}
            title="E-Invoicing product demo"
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
            className="absolute inset-0 h-full w-full"
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            className="group absolute inset-0 h-full w-full"
            aria-label="Play the E-Invoicing product demo video (loads from YouTube)"
          >
            <img
              src={SCREENS.eInvoicingDashboard}
              alt=""
              loading="lazy"
              decoding="async"
              className="h-full w-full bg-white object-cover object-top"
            />
            <span className="absolute inset-0 bg-black/35 transition group-hover:bg-black/25" aria-hidden="true" />
            <span className="absolute inset-0 flex flex-col items-center justify-center gap-4" aria-hidden="true">
              <span className="flex h-20 w-20 items-center justify-center rounded-full bg-mint text-[#0b1f1b] shadow-lg transition group-hover:scale-105">
                <Play size={34} fill="currentColor" className="ml-1" />
              </span>
              <span className="rounded-full bg-black/60 px-4 py-1.5 text-sm font-medium text-white">
                Watch the demo · plays from YouTube
              </span>
            </span>
          </button>
        )}
      </div>
    </figure>
  );
}

const FEATURES = [
  {
    icon: RefreshCw,
    title: 'Created automatically',
    desc: 'With automation on, new invoices are validated and turned into e-invoices as they arrive. Nothing to retype.',
  },
  {
    icon: FileCheck2,
    title: 'Errors caught before sending',
    desc: 'Every e-invoice is checked against EN 16931 and German rules, and problems are explained in plain language.',
  },
  {
    icon: FileText,
    title: 'XRechnung or ZUGFeRD',
    desc: 'Send the format your customer asks for. ZUGFeRD is a PDF with the e-invoice data inside, so it still opens like the PDFs you send today.',
  },
  {
    icon: LayoutList,
    title: 'Every invoice’s status at a glance',
    desc: 'See what needs validation, what has errors, what is ready to send and what has been delivered, on one screen.',
  },
  {
    icon: Link2,
    title: 'Your accounting stays as it is',
    desc: 'E-invoices are handed to Lexware Office, DATEV or sevdesk. Bookkeeping and tax work carry on the way they do today.',
  },
  {
    icon: Repeat,
    title: 'Recurring billing included',
    desc: 'Subscription Billing invoices plans on every renewal and retries failed payments, so regular customers are covered too.',
  },
];

const COMPARISON = [
  { task: 'What your customer receives', pdf: 'A picture of an invoice', einv: 'Structured invoice data (XRechnung or ZUGFeRD)' },
  { task: 'Valid for German B2B invoices', pdf: 'Only during the transition period', einv: 'Yes, as required from 2027–2028' },
  { task: 'Checked before it goes out', pdf: 'Read through by eye', einv: 'Validated against EN 16931 and German rules' },
  { task: 'On your customer’s side', pdf: 'Typed in or scanned', einv: 'Read directly by their software' },
  { task: 'Mistakes', pdf: 'Found by your customer', einv: 'Flagged and explained before sending' },
  { task: 'Getting it into your accounting', pdf: 'Uploaded by hand', einv: 'Handed to Lexware Office, DATEV or sevdesk' },
];

const QUESTIONS = [
  {
    q: 'Will the way I create invoices change?',
    a: 'No. You keep creating invoices in your MYFUNDBOX account as you do today. E-Invoicing picks them up, checks them and produces the e-invoice.',
  },
  {
    q: 'Can my customers still open the invoice?',
    a: 'Yes. ZUGFeRD is a PDF with the e-invoice data embedded, so it opens like any PDF. XRechnung is pure data, for customers whose software or authority requires it.',
  },
  {
    q: 'Do I have to replace my accounting software?',
    a: 'No. E-Invoicing hands invoices to Lexware Office, DATEV or sevdesk. Your bookkeeping, VAT returns and year-end work stay where they are.',
  },
  {
    q: 'Which email should I use to buy E-Invoicing?',
    a: 'The same email address as your existing Subscription Billing account. That way the LTD plan is added to your lifetime deal. A different email would create a separate account without your LTD offer.',
  },
  {
    q: 'What does it cost?',
    a: `LTD plans are paid once: Start €149, Business €349 and Scale €899, plus VAT. Each comes with an e-invoice allowance that renews every month, from 150 to 2,500 e-invoices, and unused e-invoices carry forward. The offer ends ${LTD_OFFER_ENDS_TEXT}.`,
  },
];

export default function LtdBenefitsPage() {
  const ended = useLtdOfferEnded();
  // Once the offer has ended, the cost answer says so instead of quoting LTD prices.
  const questions = QUESTIONS.map((item) =>
    ended && item.q === 'What does it cost?' ? { ...item, a: `${LTD_ENDED_NOTE} Your account stays as it is.` } : item,
  );
  return (
    <>
      <section className="container-x pb-16 pt-14 text-center sm:pt-20 lg:pt-24">
        <div className="flex flex-wrap items-center justify-center gap-3">
          <span className="rounded-full bg-mint/15 px-3 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-mint">
            The benefits
          </span>
          <Eyebrow tone="muted">For LTD customers</Eyebrow>
        </div>
        <h1 className="font-display mx-auto mt-5 max-w-3xl text-[2.5rem] leading-[1.06] sm:text-[3.25rem] lg:text-[3.5rem]">
          Why send PDFs when you can send e-invoices?
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed sm:text-[1.1875rem]">
          Your invoices stay the same. What changes is what your customer receives: a validated XRechnung or ZUGFeRD
          e-invoice instead of a PDF, created automatically from your MYFUNDBOX account.
        </p>
        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          <ButtonLink to={LTD_PRICING_PATH}>See LTD Pricing</ButtonLink>
          <ButtonLink to="#ltd-demo" variant="ghost">
            See It in Action
          </ButtonLink>
        </div>
        <p className="mt-4 text-sm text-muted">{ended ? LTD_ENDED_NOTE : LTD_PRICE_NOTE}</p>
      </section>

      <section className="border-t border-line" aria-labelledby="ltd-demo">
        <div className="container-x py-20 sm:py-24">
          <SectionHeader
            eyebrow="Product demonstration"
            title={<span id="ltd-demo">From invoice to e-invoice, on one screen</span>}
            lead="Watch E-Invoicing at work. Every invoice moves through the same four steps."
          />
          <DemoVideo />
          <ol className="mx-auto mt-10 grid max-w-[1180px] gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {DEMO_STEPS.map((s, i) => (
              <li key={s.title} className="card p-6">
                <span className="font-mono text-sm text-mint">0{i + 1}</span>
                <h3 className="mt-3 text-lg font-semibold">{s.title}</h3>
                <p className="mt-2 leading-relaxed">{s.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-t border-line" aria-labelledby="ltd-features">
        <div className="container-x py-20 sm:py-24">
          <SectionHeader eyebrow="Features" title={<span id="ltd-features">What you get with E-Invoicing</span>} />
          <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map(({ icon: Icon, title, desc }) => (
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

      <section className="border-t border-line" aria-labelledby="compare">
        <div className="container-x py-20 sm:py-24">
          <SectionHeader eyebrow="Advantages" title={<span id="compare">PDF invoice vs e-invoice</span>} />
          <div className="mt-14 overflow-x-auto rounded-2xl border border-line">
            <table className="w-full min-w-[40rem] border-collapse text-left">
              <thead className="bg-surface-2 text-sm text-fg">
                <tr>
                  <th scope="col" className="px-6 py-4 font-semibold"><span className="sr-only">Compared on</span></th>
                  <th scope="col" className="px-6 py-4 font-semibold">PDF invoice</th>
                  <th scope="col" className="px-6 py-4 font-semibold text-mint">E-invoice</th>
                </tr>
              </thead>
              <tbody className="bg-surface">
                {COMPARISON.map((r) => (
                  <tr key={r.task} className="border-t border-line align-top">
                    <th scope="row" className="px-6 py-4 font-semibold text-fg">{r.task}</th>
                    <td className="px-6 py-4">
                      <span className="flex gap-2.5">
                        <X size={18} className="mt-1 shrink-0 text-muted" aria-hidden="true" />
                        {r.pdf}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-fg">
                      <span className="flex gap-2.5">
                        <Check size={18} className="mt-1 shrink-0 text-mint" aria-hidden="true" />
                        {r.einv}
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
          <SectionHeader eyebrow="Before you upgrade" title={<span id="ltd-questions">Questions LTD customers ask</span>} />
          <dl className="mx-auto mt-14 grid max-w-5xl gap-x-12 gap-y-10 md:grid-cols-2">
            {questions.map(({ q, a }) => (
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
        title="Send your next invoice as an e-invoice."
        subtitle={
          ended
            ? `${LTD_ENDED_NOTE} Your account and your lifetime deal stay exactly as they are.`
            : `LTD plans start at €149, paid once (excl. VAT). Your e-invoice allowance renews every month and unused e-invoices carry forward. Offer ends ${LTD_OFFER_ENDS_TEXT}.`
        }
        primary={{ label: 'See LTD Pricing', to: LTD_PRICING_PATH }}
        secondary={{ label: 'Explore the Modules', to: MODULES }}
      />
    </>
  );
}
