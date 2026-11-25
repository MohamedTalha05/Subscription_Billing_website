/**
 * LTD pricing: the third page of the LTD email campaign (after /ltd/ and /ltd/benefits/).
 *
 * Deliberately hidden, like the other LTD pages: it is marked noindex in src/seo/routes.ts (so it is
 * left out of sitemap.xml, llms.txt and llms-full.txt) and only the LTD pages and emails link to it.
 * Keep it that way: don't add it to NAV or FOOTER_COLUMNS in src/config.ts or link it from /pricing/.
 */
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { CtaPanel, Eyebrow } from '../components/ui';
import { LtdPlanCards } from '../components/LtdPlans';
import { LINKS } from '../config';

export default function LtdPricingPage() {
  return (
    <>
      <section className="container-x pb-14 pt-14 text-center sm:pt-20 lg:pt-24">
        <div className="flex flex-wrap items-center justify-center gap-3">
          <span className="rounded-full bg-mint/15 px-3 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-mint">
            LTD pricing
          </span>
          <Eyebrow tone="muted">For LTD customers only</Eyebrow>
        </div>
        <h1 className="font-display mx-auto mt-5 max-w-3xl text-[2.5rem] leading-[1.06] sm:text-[3.25rem] lg:text-[3.5rem]">
          Extend your lifetime deal.
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed sm:text-[1.1875rem]">
          Pick a plan to unlock more e-invoices, users and features. You pay once, and your monthly e-invoice allowance
          renews every month.
        </p>
      </section>

      <section className="container-x pb-20 sm:pb-24" aria-label="LTD plans">
        <LtdPlanCards />
        <p className="mx-auto mt-8 max-w-2xl text-center text-sm text-muted">
          Select a plan to sign in to your account and upgrade.
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-x-8 gap-y-3 sm:flex-row">
          <Link to="/ltd/" className="link-mint inline-flex items-center gap-1">
            What’s in E-Invoicing and Subscription Billing <ArrowRight size={16} aria-hidden="true" />
          </Link>
          <Link to="/ltd/benefits/" className="link-mint inline-flex items-center gap-1">
            Why automate your invoicing <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </section>

      <CtaPanel
        eyebrow="Not sure which plan fits?"
        title="Talk it through with our team."
        subtitle="Tell us how many invoices you send and who needs access, and we’ll point you to the right plan in a 20-minute call."
        primary={{ label: 'Book a Demo', to: LINKS.demo }}
        secondary={{ label: 'See E-Invoicing Features', to: '/e-invoicing/#features' }}
      />
    </>
  );
}
