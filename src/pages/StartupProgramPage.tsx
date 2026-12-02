/**
 * Startup Program: one year of Subscription Billing free for early-stage SaaS and subscription
 * businesses, then 50% off in year two. Startups apply with the form on this page (#apply).
 *
 * One page in two languages: /startup-program/ and /de/startup-program/ (the language comes from the
 * address, see src/i18n.ts). All copy, terms and the FAQ live in src/content/startupProgram.ts.
 * Startups apply through the Microsoft Form in STARTUP_FORM_URL (same file).
 */
import { useState } from 'react';
import {
  BarChart3,
  CircleCheck,
  ClipboardList,
  CreditCard,
  Handshake,
  Repeat,
  Rocket,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { ButtonLink, CheckList, CtaPanel, Eyebrow, SectionHeader } from '../components/ui';
import { FaqList } from '../components/einvoicing';
import { STARTUP, STARTUP_FORM_URL, STARTUP_PATH, type StartupCopy } from '../content/startupProgram';
import { useLang } from '../i18n';

const FEATURE_ICONS = [Repeat, CreditCard, Sparkles, BarChart3, ShieldCheck, Handshake];
const STEP_ICONS = [ClipboardList, CircleCheck, Handshake, Rocket];

/**
 * The application form, a Microsoft Form. It is loaded only after the visitor clicks, so nothing is
 * requested from Microsoft (no cookies, no IP address sent) before that, as with the YouTube demo on
 * the LTD pages. Responses are emailed to the team by a Power Automate flow on the Microsoft side.
 */
function ApplicationForm({ f }: { f: StartupCopy['form'] }) {
  const [open, setOpen] = useState(false);

  if (open) {
    return (
      <div className="card overflow-hidden p-0">
        <iframe
          src={`${STARTUP_FORM_URL}&embed=true`}
          title={f.frameTitle}
          className="block h-[1200px] max-h-[85vh] min-h-[640px] w-full border-0 bg-white"
          allowFullScreen
        />
        <p className="border-t border-line px-6 py-4 text-sm">
          <a href={STARTUP_FORM_URL} target="_blank" rel="noopener noreferrer" className="link-mint">
            {f.newTab}
          </a>
        </p>
      </div>
    );
  }

  return (
    <div className="card flex flex-col items-start p-8 sm:p-11">
      <span className="icon-tile">
        <ClipboardList size={20} aria-hidden="true" />
      </span>
      <h3 className="font-display mt-6 text-3xl">{f.title}</h3>
      <p className="mt-3 text-lg leading-relaxed">{f.text}</p>
      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
        <button type="button" onClick={() => setOpen(true)} className="btn btn-primary btn-md">
          {f.load}
        </button>
        <a href={STARTUP_FORM_URL} target="_blank" rel="noopener noreferrer" className="link-mint text-sm">
          {f.newTab}
        </a>
      </div>
      <p className="mt-8 border-t border-line pt-6 text-sm leading-relaxed text-muted">{f.note}</p>
    </div>
  );
}

export default function StartupProgramPage() {
  const lang = useLang();
  const t = STARTUP[lang];
  const base = STARTUP_PATH[lang];
  const apply = `${base}#apply`;

  return (
    <>
      {/* Hero */}
      <section className="container-x grid items-center gap-14 pb-16 pt-14 sm:pt-20 lg:grid-cols-[1.1fr_1fr] lg:gap-16 lg:pt-24">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full bg-mint/15 px-3 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-mint">
              {t.pill}
            </span>
            <Eyebrow tone="muted">{t.eyebrow}</Eyebrow>
          </div>
          <h1 className="font-display mt-5 text-[2.5rem] leading-[1.06] sm:text-[3.25rem] lg:text-[3.5rem]">{t.h1}</h1>
          <p className="mt-6 max-w-[36rem] text-lg leading-relaxed sm:text-[1.1875rem]">{t.lead}</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <ButtonLink to={apply}>{t.apply}</ButtonLink>
            <ButtonLink to={`${base}#included`} variant="ghost">
              {t.seeIncluded}
            </ButtonLink>
          </div>
          <p className="mt-4 text-sm text-muted">{t.heroNote}</p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {t.tiers.map((tier) => (
            <article
              key={tier.year}
              className={`rounded-2xl border p-7 ${tier.highlight ? 'border-mint/60 bg-highlight/30' : 'border-line bg-surface'}`}
            >
              <p className="font-mono text-sm uppercase tracking-wider text-mint">{tier.year}</p>
              <p className="font-display mt-4 text-[2.75rem] leading-none text-fg">{tier.price}</p>
              <p className="mt-3 leading-relaxed">{tier.note}</p>
            </article>
          ))}
          <p className="text-sm text-muted sm:col-span-2">{t.afterNote}</p>
        </div>
      </section>

      {/* What's included */}
      <section id="included" className="border-t border-line" aria-labelledby="sp-included">
        <div className="container-x py-20 sm:py-24">
          <SectionHeader eyebrow={t.included.eyebrow} id="sp-included" title={t.included.title} lead={t.included.lead} />
          <div className="mx-auto mt-14 grid max-w-5xl gap-6 md:grid-cols-2">
            {t.tiers.map((tier) => (
              <article
                key={tier.year}
                className={`flex flex-col rounded-2xl border p-8 ${tier.highlight ? 'border-mint/60 bg-highlight/30' : 'border-line bg-surface'}`}
              >
                <h3 className="text-xl font-semibold text-fg">{tier.year}</h3>
                <p className="font-display mt-4 text-5xl text-fg">{tier.price}</p>
                <p className="mt-2 text-muted">{tier.note}</p>
                <CheckList className="mt-7 flex-1" items={t.included.items} />
                <ButtonLink to={apply} size="md" variant={tier.highlight ? 'primary' : 'ghost'} className="mt-8 w-full">
                  {t.apply}
                </ButtonLink>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="border-t border-line" aria-labelledby="sp-features">
        <div className="container-x py-20 sm:py-24">
          <SectionHeader eyebrow={t.features.eyebrow} id="sp-features" title={t.features.title} />
          <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {t.features.items.map(({ title, desc }, i) => {
              const Icon = FEATURE_ICONS[i];
              return (
                <article key={title} className="bg-surface p-7">
                  <span className="icon-tile">
                    <Icon size={20} aria-hidden="true" />
                  </span>
                  <h3 className="mt-6 text-lg font-semibold">{title}</h3>
                  <p className="mt-2.5 leading-relaxed">{desc}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Eligibility + steps */}
      <section className="border-t border-line" aria-labelledby="sp-who">
        <div className="container-x grid gap-14 py-20 sm:py-24 lg:grid-cols-2">
          <div>
            <SectionHeader align="left" eyebrow={t.who.eyebrow} id="sp-who" title={t.who.title} />
            <CheckList className="mt-8 text-lg" items={t.who.items} />
          </div>
          <div>
            <SectionHeader align="left" eyebrow={t.how.eyebrow} title={t.how.title} />
            <ol className="mt-8 space-y-5">
              {t.how.steps.map(({ title, desc }, i) => {
                const Icon = STEP_ICONS[i];
                return (
                  <li key={title} className="flex gap-5">
                    <span className="icon-tile shrink-0">
                      <Icon size={20} aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="text-lg font-semibold">
                        <span className="mr-2 font-mono text-sm text-mint">0{i + 1}</span>
                        {title}
                      </h3>
                      <p className="mt-1.5 leading-relaxed">{desc}</p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </section>

      {/* Application form */}
      <section id="apply" className="border-t border-line" aria-labelledby="sp-apply">
        <div className="container-x grid items-start gap-12 py-20 sm:py-24 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
          <div className="lg:sticky lg:top-28">
            <SectionHeader
              align="left"
              eyebrow={t.applySection.eyebrow}
              id="sp-apply"
              title={t.applySection.title}
              lead={t.applySection.lead}
            />
            <CheckList className="mt-8" items={t.applySection.points} />
          </div>
          <ApplicationForm key={lang} f={t.form} />
        </div>
      </section>

      {/* FAQ */}
      <section className="border-t border-line" aria-labelledby="sp-faq">
        <div className="container-x py-20 sm:py-24">
          <SectionHeader eyebrow={t.faq.eyebrow} id="sp-faq" title={t.faq.title} />
          <div className="mx-auto mt-14 max-w-3xl">
            <FaqList items={t.faq.items} />
          </div>
        </div>
      </section>

      <CtaPanel
        eyebrow={t.cta.eyebrow}
        title={t.cta.title}
        subtitle={t.cta.subtitle}
        primary={{ label: t.apply, to: apply }}
        secondary={{ label: t.cta.demo, to: '/contact/?intent=demo' }}
      />
    </>
  );
}
