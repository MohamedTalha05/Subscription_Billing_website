/**
 * German LTD landing page (/de/ltd/): E-Rechnung LTD for existing MYFUNDBOX customers in Germany.
 * One page, from problem to checkout. The English funnel is /ltd/ → /ltd/benefits/ → /ltd/pricing/.
 *
 * Deliberately hidden like the English LTD pages: noindex in src/seo/routes.ts (left out of
 * sitemap.xml, llms.txt and llms-full.txt) and only the LTD pages and emails link here.
 *
 * Tone: precise, no fear claims. PDFs are still allowed during the transition; say so.
 * Prices, allowances and checkout links come from LTD_PLANS (src/components/LtdPlans.tsx), the
 * mandate timeline from the German content bundle (src/content/eInvoicing.de.ts).
 *
 * Still to confirm with the product team (worded cautiously below, see the FAQ):
 *  - what happens once the monthly allowance and carried-forward e-invoices are used up;
 *  - which LTD plans include the accounting handover (shown here from Business up, like the public plans).
 */
import type { ReactNode } from 'react';
import {
  ArrowDown,
  ArrowRight,
  BadgeCheck,
  BookOpenCheck,
  CalendarClock,
  Check,
  CircleAlert,
  CircleCheck,
  Clock,
  FileCode2,
  FileText,
  Minus,
  Paperclip,
  ShieldCheck,
} from 'lucide-react';
import { BrowserFrame, ButtonLink, Eyebrow, SCREENS, SectionHeader } from '../components/ui';
import { FaqList, formatDate } from '../components/einvoicing';
import { LtdDemoVideo } from '../components/LtdDemoVideo';
import { LTD_OFFER_ENDS, LTD_PLANS, useLtdOfferEnded, type LtdPlan } from '../components/LtdPlans';
import { DE_CONTENT } from '../content/eInvoicing.de';
import { LINKS } from '../config';

const ENDS = formatDate(LTD_OFFER_ENDS, 'de');
const ENDED_NOTE = `Das LTD-Angebot ist am ${ENDS} ausgelaufen.`;

/** German number and price formatting: 2.500, 1.299 €. */
const num = (n: number) => n.toLocaleString('de-DE');
const eur = (s: string) => `${s.replace(/[^\d,]/g, '').replace(',', '.')} €`;

const PLAN_LABEL: Record<string, string> = { 'LTD Start': 'Start', 'LTD Business': 'Business', 'LTD Scale': 'Scale' };
const START = LTD_PLANS[0];

/** In-page anchors used by the header (LtdChrome) and the calls to action. */
export const DE_LTD_ANCHORS = { how: '#so-funktionierts', video: '#demo-video', features: '#leistungen', pricing: '#preise', faq: '#faq' };

/* ---------- Content ---------- */

const HERO_FLOW = [
  { icon: FileText, title: 'MYFUNDBOX-Rechnung', desc: 'Die Rechnung, die Sie schon heute erstellen' },
  { icon: ShieldCheck, title: 'Prüfung', desc: 'EN 16931 und deutsche Regeln' },
  { icon: FileCode2, title: 'XRechnung / ZUGFeRD', desc: 'Strukturierte E-Rechnung' },
  { icon: BookOpenCheck, title: 'Kunde / Buchhaltung', desc: 'Versand und Weitergabe' },
];

/** 2025 to 2028 from the site-wide German timeline (the "after 2028" ViDA entry is left out). */
const TIMELINE = DE_CONTENT.MANDATE_TIMELINE.filter((s) => ['2025', '2026', '2027', '2028'].includes(s.year));

const ADVANTAGES = [
  'Weniger doppelte Dateneingabe',
  'Nutzt Ihre vorhandenen Rechnungsdaten',
  'Strukturierte E-Rechnungen',
  'Prüfung vor dem Versand',
  'Bereit für Ihre Buchhaltungsabläufe',
];

const FEATURES = [
  { icon: FileCode2, title: 'XRechnung', desc: 'Erstellen Sie strukturierte XRechnungen für unterstützte deutsche B2B-Abläufe.' },
  { icon: Paperclip, title: 'ZUGFeRD', desc: 'Erstellen Sie hybride Rechnungen: ein lesbares PDF mit eingebetteten, strukturierten Rechnungsdaten.' },
  { icon: ShieldCheck, title: 'Prüfung nach EN 16931', desc: 'Ihre Rechnungsdaten werden gegen die europäische Norm für E-Rechnungen geprüft.' },
  { icon: CircleAlert, title: 'Fehlerprüfung', desc: 'Probleme werden vor dem Versand erkannt und verständlich erklärt, nicht erst beim Kunden.' },
  { icon: BookOpenCheck, title: 'Buchhaltungsablauf', desc: 'Bereiten Sie Rechnungen für unterstützte Buchhaltungsabläufe und Anbindungen vor.' },
];

/** Comparison rows. A cell is true (included), false (not included) or text. */
const PLAN_ROWS: { label: string; cells: (p: LtdPlan) => boolean | string }[] = [
  { label: 'E-Rechnungen pro Monat', cells: (p) => num(p.perMonth) },
  { label: 'Kontingent', cells: (p) => `${num(p.perMonth * 12)} pro Jahr, monatlich erneuert, Rest wird übertragen` },
  { label: 'Nutzer', cells: (p) => ({ 'LTD Start': '1', 'LTD Business': '3', 'LTD Scale': 'Unbegrenzt' })[p.name] ?? '' },
  { label: 'XRechnung', cells: () => true },
  { label: 'ZUGFeRD', cells: () => true },
  { label: 'Prüfung nach EN 16931', cells: () => true },
  { label: 'Fehlerprüfung vor dem Versand', cells: () => true },
  { label: 'MYFUNDBOX-Anbindung', cells: () => true },
  { label: 'Buchhaltung: Lexware Office, DATEV, sevdesk', cells: (p) => (p.name === 'LTD Start' ? false : 'Ja (in der Vorschau)') },
  { label: 'Automatische Versandregeln, CRM- und API-Anbindungen', cells: (p) => p.name !== 'LTD Start' },
  { label: 'Mehrere Unternehmen', cells: (p) => p.name === 'LTD Scale' },
  { label: 'Peppol-Versand', cells: (p) => (p.name === 'LTD Scale' ? 'Sobald verfügbar' : false) },
  { label: 'Künftige Updates', cells: () => true },
];

const WHY = [
  'Ein System für Rechnung und E-Rechnung',
  'Ihre vorhandenen Rechnungsdaten',
  'Weniger manuelle Arbeit',
  'Strukturierte Rechnungsformate',
  'Prüfung vor dem Versand',
  'Für die Umstellung in Deutschland entwickelt',
  'LTD-Preis: einmal zahlen',
];

const AVAILABLE_NOW = [
  'XRechnung und ZUGFeRD aus Ihren MYFUNDBOX-Rechnungen erzeugen',
  'Übernahme neuer Rechnungen aus MYFUNDBOX, automatisch oder per Klick',
  'Prüfung nach EN 16931 und deutschen Regeln',
  'Fehler verständlich erklärt, mit Hinweis zur Korrektur',
  'Versand an Ihre Kunden mit einem Klick',
  'Statusübersicht für jede Rechnung',
];

const COMING_SOON: { title: string; desc: string; tag: string }[] = [
  { title: 'Lexware Office, DATEV, sevdesk', desc: 'Übergabe an Ihre Buchhaltung, derzeit im Pilotbetrieb.', tag: 'Vorschau' },
  { title: 'Abo-Rechnungen automatisch als E-Rechnung', desc: 'Jede Verlängerung in Subscription Billing wird direkt zur E-Rechnung.', tag: 'Demnächst' },
  { title: 'Peppol-Versand', desc: 'Zustellung über das Peppol-Netzwerk, im Plan Scale.', tag: 'Demnächst' },
  { title: 'Xero, QuickBooks, Zoho Books', desc: 'Weitere Buchhaltungssysteme.', tag: 'Demnächst' },
];

const FAQ = [
  {
    q: 'Brauche ich die E-Rechnung schon heute?',
    a: 'Empfangen können müssen Sie E-Rechnungen bereits seit dem 1. Januar 2025. Ausstellen müssen Sie sie im inländischen B2B-Geschäft ab 2027, wenn Ihr Vorjahresumsatz über 800.000 € liegt, sonst ab 2028. Wer seinen Ablauf jetzt umstellt, hat Zeit zum Testen, bevor die Pflicht für ihn gilt.',
  },
  {
    q: 'Darf ich während der Übergangszeit weiter PDF-Rechnungen verschicken?',
    a: 'Ja. Bis zum Ende der jeweiligen Übergangsfrist dürfen Sie weiterhin PDF- oder Papierrechnungen ausstellen. Mit E-Rechnung LTD können Sie schon vorher E-Rechnungen senden, zum Beispiel an Kunden, die sie bereits verlangen.',
  },
  {
    q: 'Was ist eine XRechnung?',
    a: 'XRechnung ist der deutsche Standard für E-Rechnungen auf Basis der europäischen Norm EN 16931. Die Rechnung besteht aus strukturierten Daten (XML), die Software direkt lesen kann. Öffentliche Auftraggeber verlangen sie in der Regel.',
  },
  {
    q: 'Was ist ZUGFeRD?',
    a: 'ZUGFeRD ist ein hybrides Format: ein normales PDF, in das die strukturierten Rechnungsdaten eingebettet sind. Menschen lesen das PDF, Software liest die Daten. Ab dem Profil EN 16931 gilt ZUGFeRD als E-Rechnung.',
  },
  {
    q: 'Prüft MYFUNDBOX meine Rechnung?',
    a: 'Ja. Jede Rechnung wird vor dem Versand gegen EN 16931 und die deutschen Regeln geprüft. Fehlt etwas, etwa eine Käuferreferenz, sehen Sie, was fehlt und wie Sie es ergänzen.',
  },
  {
    q: 'Muss ich meine Rechnungen neu anlegen?',
    a: 'Nein. E-Rechnung übernimmt die Rechnungen, die Sie bereits in MYFUNDBOX erstellen. Sie erfassen nichts doppelt.',
  },
  {
    q: 'Ist das ein eigenes LTD, getrennt von meinem bestehenden MYFUNDBOX-LTD?',
    a: 'E-Rechnung LTD ist ein eigener Kauf, der Ihrem bestehenden Konto hinzugefügt wird. Verwenden Sie beim Bezahlen dieselbe E-Mail-Adresse wie für Ihr Subscription-Billing-Konto. Mit einer anderen Adresse entsteht ein separates Konto ohne Ihr LTD.',
  },
  {
    q: 'Wie viele E-Rechnungen sind enthalten?',
    a: `Je nach Plan ${num(LTD_PLANS[0].perMonth)}, ${num(LTD_PLANS[1].perMonth)} oder ${num(LTD_PLANS[2].perMonth)} E-Rechnungen pro Monat. Das Kontingent erneuert sich jeden Monat, und nicht genutzte E-Rechnungen werden übertragen.`,
  },
  {
    q: 'Gibt es ein monatliches Abo?',
    a: 'Nein. Sie zahlen einmal (zzgl. MwSt.) und behalten Ihr LTD. Für E-Rechnung LTD fällt kein monatliches Abo an.',
  },
  {
    q: 'Was passiert, wenn ich mein monatliches Kontingent überschreite?',
    a: 'Nicht genutzte E-Rechnungen aus den Vormonaten werden übertragen und stehen Ihnen zusätzlich zur Verfügung. Wenn Sie regelmäßig mehr E-Rechnungen brauchen, wählen Sie am besten gleich einen größeren Plan.',
  },
  {
    q: 'Welche Buchhaltungssysteme werden unterstützt?',
    a: 'Die Übergabe an Lexware Office, DATEV und sevdesk läuft derzeit im Pilotbetrieb. Xero, QuickBooks und Zoho Books folgen. Ihre Buchhaltung und Ihr Steuerberater arbeiten weiter wie bisher.',
  },
];

/* ---------- Building blocks ---------- */

function Section({ id, label, children, border = true }: { id?: string; label?: string; children: ReactNode; border?: boolean }) {
  return (
    <section id={id} aria-labelledby={label} className={`scroll-mt-28 ${border ? 'border-t border-line' : ''}`}>
      <div className="container-x py-20 sm:py-24">{children}</div>
    </section>
  );
}

function Cell({ value }: { value: boolean | string }) {
  if (value === true) return <Check size={18} className="mx-auto text-mint" aria-label="Enthalten" />;
  if (value === false) return <Minus size={18} className="mx-auto text-muted" aria-label="Nicht enthalten" />;
  return <span className="text-sm">{value}</span>;
}

function OfferLine({ ended, className = '' }: { ended: boolean; className?: string }) {
  return (
    <p className={`text-sm text-muted ${className}`}>
      {ended ? ENDED_NOTE : `LTD ab ${eur(START.price)} • Einmalzahlung, zzgl. MwSt. • Kein monatliches E-Rechnungs-Abo • Angebot bis ${ENDS}`}
    </p>
  );
}

/** Small frame around the product illustrations in "Das passiert mit Ihrer Rechnung". */
function ProofCard({ step, title, desc, children }: { step: number; title: string; desc: string; children: ReactNode }) {
  return (
    <article className="card flex flex-col p-6">
      <div className="flex-1 overflow-hidden rounded-xl border border-line bg-canvas p-4 text-sm" aria-hidden="true">
        {children}
      </div>
      <p className="mt-5 font-mono text-sm text-mint">0{step}</p>
      <h3 className="mt-2 text-lg font-semibold">{title}</h3>
      <p className="mt-2 leading-relaxed">{desc}</p>
    </article>
  );
}

const SAMPLE = { no: 'RE0622', customer: 'Nordlicht Studio GmbH', net: '1.000,00 €', vat: '190,00 €', total: '1.190,00 €' };

function InvoiceIllustration() {
  return (
    <div className="space-y-2 text-body">
      <div className="flex justify-between font-mono text-xs text-muted">
        <span>Rechnung {SAMPLE.no}</span>
        <span>02.11.2026</span>
      </div>
      <p className="font-semibold text-fg">{SAMPLE.customer}</p>
      <div className="flex justify-between border-t border-line pt-2">
        <span>Jahresabo Business</span>
        <span>{SAMPLE.net}</span>
      </div>
      <div className="flex justify-between">
        <span>USt. 19 %</span>
        <span>{SAMPLE.vat}</span>
      </div>
      <div className="flex justify-between border-t border-line pt-2 font-semibold text-fg">
        <span>Gesamt</span>
        <span>{SAMPLE.total}</span>
      </div>
    </div>
  );
}

function ValidationIllustration() {
  const ok = ['Pflichtangaben nach § 14 UStG', 'USt-IdNr. des Verkäufers', 'Summen und Steuerbeträge', 'Rechenregeln EN 16931'];
  return (
    <ul className="space-y-2">
      {ok.map((x) => (
        <li key={x} className="flex items-center gap-2 text-fg/90">
          <CircleCheck size={15} className="shrink-0 text-mint" />
          {x}
        </li>
      ))}
      <li className="flex items-start gap-2 rounded-lg bg-amber/10 p-2 text-amber">
        <CircleAlert size={15} className="mt-0.5 shrink-0" />
        Käuferreferenz (BT-10) fehlt: bitte ergänzen
      </li>
    </ul>
  );
}

function XRechnungIllustration() {
  return (
    <pre className="overflow-hidden whitespace-pre font-mono text-[0.68rem] leading-relaxed text-body">
      {`<ubl:Invoice>
  <cbc:CustomizationID>
    urn:cen.eu:en16931:2017#compliant
    #urn:xeinkauf.de:kosit:xrechnung_3.0
  </cbc:CustomizationID>
  <cbc:ID>${SAMPLE.no}</cbc:ID>
  <cbc:IssueDate>2026-11-02</cbc:IssueDate>
  <cbc:InvoiceTypeCode>380</cbc:InvoiceTypeCode>
  <cbc:BuyerReference>NS-2026-17</cbc:BuyerReference>
  …
  <cbc:PayableAmount currencyID="EUR">
    1190.00
  </cbc:PayableAmount>
</ubl:Invoice>`}
    </pre>
  );
}

function ZugferdIllustration() {
  return (
    <div className="flex h-full gap-3">
      <div className="flex-1 rounded-md bg-white p-3 text-[0.68rem] leading-relaxed text-[#334155]">
        <p className="font-semibold text-[#0f172a]">Rechnung {SAMPLE.no}</p>
        <p>{SAMPLE.customer}</p>
        <div className="mt-2 space-y-1">
          <div className="h-1.5 w-full rounded bg-[#e2e8f0]" />
          <div className="h-1.5 w-4/5 rounded bg-[#e2e8f0]" />
          <div className="h-1.5 w-3/5 rounded bg-[#e2e8f0]" />
        </div>
        <p className="mt-2 text-right font-semibold text-[#0f172a]">{SAMPLE.total}</p>
      </div>
      <div className="flex w-[42%] flex-col justify-center gap-2 text-xs">
        <span className="flex items-center gap-1.5 rounded-md border border-line px-2 py-1.5 text-fg/90">
          <Paperclip size={13} className="text-mint" />
          factur-x.xml
        </span>
        <span className="rounded-md border border-line px-2 py-1.5 text-muted">Profil EN 16931</span>
        <span className="rounded-md border border-line px-2 py-1.5 text-muted">PDF/A-3</span>
      </div>
    </div>
  );
}

/* ---------- Page ---------- */

export default function LtdDePage() {
  const ended = useLtdOfferEnded();
  const primaryTo = ended ? LINKS.signIn : DE_LTD_ANCHORS.pricing;

  return (
    <>
      {/* 1 · Hero */}
      <section className="container-x grid items-center gap-14 pb-16 pt-14 sm:pt-20 lg:grid-cols-[1.05fr_1fr] lg:gap-12 lg:pt-24">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full bg-mint/15 px-3 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-mint">
              E-Rechnung LTD
            </span>
            <Eyebrow tone="muted">Für MYFUNDBOX-Kunden entwickelt</Eyebrow>
          </div>
          <h1 className="font-display mt-5 text-[2.375rem] leading-[1.08] sm:text-[3rem] lg:text-[3.25rem]">
            Die Umstellung auf die E-Rechnung in Deutschland läuft bereits
          </h1>
          <p className="mt-6 max-w-[36rem] text-lg leading-relaxed sm:text-[1.1875rem]">
            Bereiten Sie Ihren Rechnungsablauf in MYFUNDBOX auf strukturierte E-Rechnungen vor: mit XRechnung, ZUGFeRD
            und Prüfung nach EN 16931.
          </p>
          {!ended && (
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <span className="rounded-xl border border-mint/50 bg-highlight/40 px-4 py-2.5 font-semibold text-fg">
                LTD ab {eur(START.price)} – Einmalzahlung
              </span>
              <span className="flex items-center gap-1.5 text-sm text-fg/90">
                <Check size={16} className="text-mint" aria-hidden="true" />
                Kein monatliches E-Rechnungs-Abo
              </span>
            </div>
          )}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink to={primaryTo}>{ended ? 'Zu Ihrem Konto' : 'E-Rechnung LTD sichern'}</ButtonLink>
            <ButtonLink to={DE_LTD_ANCHORS.video} variant="ghost">
              So funktioniert’s
            </ButtonLink>
          </div>
          <OfferLine ended={ended} className="mt-4" />
        </div>

        <figure className="card p-6 sm:p-8" aria-label="Ablauf: von der MYFUNDBOX-Rechnung zur E-Rechnung">
          <ol className="space-y-2">
            {HERO_FLOW.map(({ icon: Icon, title, desc }, i) => (
              <li key={title}>
                <div
                  className={`flex items-center gap-4 rounded-xl border p-4 ${
                    i === 2 ? 'border-mint/50 bg-highlight/40' : 'border-line bg-canvas'
                  }`}
                >
                  <span className="icon-tile shrink-0">
                    <Icon size={20} aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block font-semibold text-fg">{title}</span>
                    <span className="block text-sm text-muted">{desc}</span>
                  </span>
                </div>
                {i < HERO_FLOW.length - 1 && (
                  <ArrowDown size={18} className="mx-auto my-1 text-mint" aria-hidden="true" />
                )}
              </li>
            ))}
          </ol>
        </figure>
      </section>

      {/* 2 · Why now */}
      <Section id="warum-jetzt" label="de-ltd-why">
        <SectionHeader
          eyebrow="Warum jetzt"
          title={<span id="de-ltd-why">Warten Sie nicht, bis die Umstellung zum Problem wird</span>}
          lead="Seit dem 1. Januar 2025 müssen Unternehmen in Deutschland E-Rechnungen empfangen können. Die Pflicht zum Ausstellen wird schrittweise eingeführt. PDF-Rechnungen bleiben in der Übergangszeit erlaubt, doch es lohnt sich, den Ablauf umzustellen, bevor die Pflicht für Sie gilt."
        />
        <ol className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {TIMELINE.map((s) => (
            <li key={s.year} className="card flex flex-col p-7">
              <span className="font-display text-3xl text-mint">{s.year}</span>
              <h3 className="mt-3 text-lg font-semibold">{s.title}</h3>
              <p className="mt-2.5 flex-1 leading-relaxed">{s.body}</p>
              <p className="mt-5 font-mono text-xs uppercase tracking-wider text-muted">{s.appliesTo}</p>
            </li>
          ))}
        </ol>
        <p className="mx-auto mt-8 max-w-3xl text-center text-sm leading-relaxed text-muted">
          Die Pflichten können je nach Art des Umsatzes und geltenden Ausnahmen abweichen, etwa bei Kleinbetragsrechnungen
          bis 250 € oder für Kleinunternehmer. {DE_CONTENT.COMPLIANCE_DISCLAIMER}
        </p>
        <div className="mt-10 flex justify-center">
          <ButtonLink to={primaryTo}>{ended ? 'Zu Ihrem Konto' : 'Mein Unternehmen vorbereiten'}</ButtonLink>
        </div>
      </Section>

      {/* 3 · The MYFUNDBOX advantage */}
      <Section label="de-ltd-advantage">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <Eyebrow>Ihr Vorteil</Eyebrow>
            <h2 id="de-ltd-advantage" className="font-display mt-4 text-[2rem] leading-[1.12] sm:text-[2.5rem]">
              Ihre Rechnungen sind schon in MYFUNDBOX
            </h2>
            <p className="mt-6 text-lg leading-relaxed">
              Sie müssen Ihren Rechnungsablauf nicht neu aufbauen. MYFUNDBOX hat Ihre Rechnungsdaten bereits. E-Rechnung
              übernimmt diese Daten und bereitet sie für die strukturierte E-Rechnung vor, ohne dass Sie etwas neu
              erfassen.
            </p>
          </div>
          <ul className="card space-y-4 p-8">
            {ADVANTAGES.map((a) => (
              <li key={a} className="flex items-center gap-3 text-lg text-fg">
                <CircleCheck size={22} className="shrink-0 text-mint" aria-hidden="true" />
                {a}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* 4 · What you get */}
      <Section id="leistungen" label="de-ltd-features">
        <SectionHeader eyebrow="Leistungen" title={<span id="de-ltd-features">Das bekommen Sie</span>} />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {FEATURES.map(({ icon: Icon, title, desc }) => (
            <article key={title} className="card p-6">
              <span className="icon-tile">
                <Icon size={20} aria-hidden="true" />
              </span>
              <h3 className="mt-5 text-lg font-semibold">{title}</h3>
              <p className="mt-2.5 leading-relaxed">{desc}</p>
            </article>
          ))}
        </div>
      </Section>

      {/* 5 · Pricing */}
      <Section id="preise" label="de-ltd-pricing">
        {ended ? (
          <div className="mx-auto max-w-2xl text-center">
            <SectionHeader eyebrow="Preise" title={<span id="de-ltd-pricing">Das LTD-Angebot ist beendet</span>} />
            <p className="mt-6 text-lg leading-relaxed">
              {ENDED_NOTE} Vielen Dank für Ihr Interesse. Ihr Konto und Ihr bestehendes LTD bleiben unverändert.
            </p>
            <div className="mt-8 flex justify-center">
              <ButtonLink to={LINKS.signIn}>Zu Ihrem Konto</ButtonLink>
            </div>
          </div>
        ) : (
          <>
            <SectionHeader
              eyebrow="Preise"
              title={<span id="de-ltd-pricing">Wählen Sie Ihr E-Rechnung LTD</span>}
              lead="Eine Zahlung. Kein monatliches E-Rechnungs-Abo."
            />
            <p className="mx-auto mt-6 flex w-fit items-center gap-2 rounded-full border border-amber/60 bg-amber-bg px-4 py-1.5 text-sm text-amber">
              <CalendarClock size={16} aria-hidden="true" />
              Angebot bis <time dateTime={LTD_OFFER_ENDS}>{ENDS}</time> · Preise zzgl. MwSt.
            </p>
            <div className="mt-12 overflow-x-auto rounded-2xl border border-line">
              <table className="w-full min-w-[46rem] border-collapse text-center">
                <caption className="sr-only">E-Rechnung LTD: Pläne und Leistungen im Vergleich</caption>
                <thead>
                  <tr className="align-top">
                    <th scope="col" className="w-[28%] bg-surface-2 px-5 py-6 text-left text-sm font-semibold text-fg">
                      Einmaliger LTD-Preis
                    </th>
                    {LTD_PLANS.map((p, i) => (
                      <th
                        key={p.name}
                        scope="col"
                        className={`px-5 py-6 font-normal ${i === 0 ? 'bg-highlight/40' : 'bg-surface-2'}`}
                      >
                        {i === 0 && (
                          <span className="mb-3 inline-block rounded-full bg-mint/15 px-3 py-1 font-mono text-[0.68rem] font-semibold uppercase tracking-wider text-mint">
                            Ideal für kleine Unternehmen
                          </span>
                        )}
                        <span className="block text-lg font-semibold text-fg">{PLAN_LABEL[p.name] ?? p.name}</span>
                        {i === 0 && <span className="mt-2 block text-sm text-muted">Ab</span>}
                        <span className="font-display mt-1 block text-4xl text-fg">{eur(p.price)}</span>
                        <span className="mt-1 block text-sm text-muted">einmalig, zzgl. MwSt.</span>
                        <span className="mt-1 block text-xs text-muted">später {eur(p.laterPrice)}</span>
                        {i === 0 && (
                          <span className="mt-2 block text-sm font-medium text-fg/90">Einmal zahlen. LTD-Zugang behalten.</span>
                        )}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="bg-surface">
                  {PLAN_ROWS.map((r) => (
                    <tr key={r.label} className="border-t border-line">
                      <th scope="row" className="px-5 py-3.5 text-left text-sm font-medium text-fg">
                        {r.label}
                      </th>
                      {LTD_PLANS.map((p, i) => (
                        <td key={p.name} className={`px-5 py-3.5 ${i === 0 ? 'bg-highlight/20' : ''}`}>
                          <Cell value={r.cells(p)} />
                        </td>
                      ))}
                    </tr>
                  ))}
                  <tr className="border-t border-line">
                    <td className="px-5 py-6" />
                    {LTD_PLANS.map((p, i) => (
                      <td key={p.name} className={`px-5 py-6 ${i === 0 ? 'bg-highlight/20' : ''}`}>
                        <ButtonLink to={p.checkoutUrl} size="md" variant={i === 0 ? 'primary' : 'ghost'} className="w-full">
                          {PLAN_LABEL[p.name]} wählen
                        </ButtonLink>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="mx-auto mt-8 flex max-w-3xl gap-4 rounded-2xl border border-mint/40 bg-highlight/30 p-6">
              <BadgeCheck size={22} className="mt-0.5 shrink-0 text-mint" aria-hidden="true" />
              <p className="leading-relaxed">
                <span className="font-semibold text-fg">Wichtig: dieselbe E-Mail-Adresse verwenden. </span>
                Geben Sie beim Bezahlen die E-Mail-Adresse Ihres Subscription-Billing-Kontos an. So wird E-Rechnung LTD
                Ihrem bestehenden Konto hinzugefügt.
              </p>
            </div>
          </>
        )}
      </Section>

      {/* 6 · Why MYFUNDBOX */}
      <Section label="de-ltd-why-mfb">
        <SectionHeader title={<span id="de-ltd-why-mfb">Warum E-Rechnung in Ihrem MYFUNDBOX-Konto?</span>} />
        <ul className="mx-auto mt-12 flex max-w-4xl flex-wrap justify-center gap-3">
          {WHY.map((w) => (
            <li key={w} className="flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-2.5 text-fg">
              <Check size={16} className="text-mint" aria-hidden="true" />
              {w}
            </li>
          ))}
        </ul>
      </Section>

      {/* 7 · Available now vs coming soon */}
      <Section label="de-ltd-status">
        <SectionHeader eyebrow="Funktionsumfang" title={<span id="de-ltd-status">Was heute schon geht und was als Nächstes kommt</span>} />
        <div className="mt-14 grid gap-6 lg:grid-cols-[1.25fr_1fr]">
          <article className="rounded-2xl border border-mint/50 bg-highlight/30 p-8">
            <p className="eyebrow">Jetzt verfügbar</p>
            <h3 className="font-display mt-3 text-2xl">Sofort nutzbar mit Ihrem LTD</h3>
            <ul className="mt-6 space-y-3.5">
              {AVAILABLE_NOW.map((x) => (
                <li key={x} className="flex items-start gap-3 text-fg">
                  <CircleCheck size={20} className="mt-0.5 shrink-0 text-mint" aria-hidden="true" />
                  {x}
                </li>
              ))}
            </ul>
          </article>
          <article className="card p-8">
            <p className="eyebrow !text-body">Demnächst</p>
            <h3 className="font-display mt-3 text-2xl">In Vorbereitung</h3>
            <ul className="mt-6 space-y-5">
              {COMING_SOON.map((c) => (
                <li key={c.title} className="flex items-start gap-3">
                  <Clock size={18} className="mt-1 shrink-0 text-muted" aria-hidden="true" />
                  <span>
                    <span className="flex flex-wrap items-center gap-2 font-semibold text-fg">
                      {c.title}
                      <span className="rounded-full bg-white/10 px-2 py-0.5 font-mono text-[0.65rem] font-medium uppercase tracking-wider text-body">
                        {c.tag}
                      </span>
                    </span>
                    <span className="mt-1 block text-sm leading-relaxed">{c.desc}</span>
                  </span>
                </li>
              ))}
            </ul>
          </article>
        </div>
      </Section>

      {/* 8 · Product proof */}
      <Section id="so-funktionierts" label="de-ltd-proof">
        <SectionHeader
          eyebrow="So funktioniert’s"
          title={<span id="de-ltd-proof">Das passiert mit Ihrer Rechnung</span>}
          lead="Von der Rechnung in MYFUNDBOX bis zur geprüften E-Rechnung, Schritt für Schritt."
        />
        <LtdDemoVideo id="demo-video" playOnHash={DE_LTD_ANCHORS.video} className="mx-auto mt-14 max-w-[1100px]" />
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <ProofCard step={1} title="Ihre MYFUNDBOX-Rechnung" desc="Die Rechnung, die Sie heute schon erstellen. Sie wird automatisch übernommen.">
            <InvoiceIllustration />
          </ProofCard>
          <ProofCard step={2} title="Prüfung der E-Rechnung" desc="Prüfung nach EN 16931 und deutschen Regeln. Fehlendes wird klar benannt.">
            <ValidationIllustration />
          </ProofCard>
          <ProofCard step={3} title="XRechnung" desc="Strukturierte Daten (XML), die die Software Ihres Kunden direkt liest.">
            <XRechnungIllustration />
          </ProofCard>
          <ProofCard step={4} title="ZUGFeRD" desc="Ein lesbares PDF mit eingebetteten Rechnungsdaten.">
            <ZugferdIllustration />
          </ProofCard>
        </div>
        <p className="mt-4 text-center text-xs text-muted">Schritte 1 bis 4: vereinfachte Darstellung mit Beispieldaten.</p>
        <div className="mt-14">
          <p className="text-center font-mono text-sm text-mint">05</p>
          <h3 className="mt-2 text-center text-xl font-semibold">Status jeder Rechnung im Blick</h3>
          <p className="mx-auto mt-2 max-w-2xl text-center leading-relaxed">
            Die E-Rechnungs-Übersicht zeigt, was geprüft werden muss, was fehlerhaft ist, was versandbereit ist und was
            zugestellt wurde.
          </p>
          <BrowserFrame
            src={SCREENS.eInvoicingDashboard}
            alt="E-Rechnungs-Übersicht mit Automatisierung, Rechnungen nach Status, offenen Punkten und ausstehenden Rechnungen im Format XRechnung oder ZUGFeRD (Beispieldaten)"
            className="mx-auto mt-8 max-w-[1100px]"
          />
        </div>
      </Section>

      {/* 9 · FAQ */}
      <Section id="faq" label="de-ltd-faq">
        <SectionHeader eyebrow="FAQ" title={<span id="de-ltd-faq">Häufige Fragen</span>} />
        <div className="mx-auto mt-12 max-w-3xl">
          <FaqList
            items={
              ended
                ? FAQ.map((f) => (f.q === 'Gibt es ein monatliches Abo?' ? { ...f, a: `${ENDED_NOTE} Ihr Konto bleibt unverändert.` } : f))
                : FAQ
            }
          />
        </div>
      </Section>

      {/* 10 · Final CTA */}
      <section className="container-x py-16 sm:py-24">
        <div className="cta-glow rounded-3xl border border-line px-6 py-16 text-center sm:px-12 sm:py-24">
          <SectionHeader
            eyebrow="E-Rechnung LTD"
            title="Seien Sie bereit, bevor Sie es sein müssen"
            lead="Ihre Rechnungen sind schon in MYFUNDBOX. Machen Sie heute den nächsten Schritt zur strukturierten E-Rechnung."
          />
          <div className="mt-10 flex justify-center">
            <ButtonLink to={primaryTo}>
              {ended ? 'Zu Ihrem Konto' : 'Mein E-Rechnung LTD sichern'}
              {!ended && <ArrowRight size={18} className="ml-2" aria-hidden="true" />}
            </ButtonLink>
          </div>
          <OfferLine ended={ended} className="mt-5" />
        </div>
      </section>
    </>
  );
}
