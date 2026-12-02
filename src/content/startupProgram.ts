/**
 * Startup Program copy in English and German, shared by the page (src/pages/StartupProgramPage.tsx,
 * served at /startup-program/ and /de/startup-program/) and its FAQPage structured data
 * (src/seo/routes.ts), so they never drift apart.
 *
 * Program terms follow myfundbox.com/startup-program: year 1 free up to $100,000 revenue processed,
 * year 2 at 50% off up to $250,000, then standard pricing. Change them in STARTUP_TERMS only.
 */
import type { Faq } from './pricingFaq';
import type { Lang } from '../i18n';

export const STARTUP_TERMS = {
  en: { year1Cap: '$100,000', year2Cap: '$250,000', discount: '50%' },
  de: { year1Cap: '100.000 $', year2Cap: '250.000 $', discount: '50 %' },
} as const;

const EN = STARTUP_TERMS.en;
const DE = STARTUP_TERMS.de;

/** The Microsoft Form startups apply with. Responses are emailed to the team by a Power Automate flow. */
export const STARTUP_FORM_URL =
  'https://forms.cloud.microsoft/pages/responsepage.aspx?id=Xw0A-1KD_UCFf4AwrjnyZWftqAfjOX5Bmb_B0pSc9UVURDJZMzVDSUtLVVhSQjVLUjBUV1BFQTZFSy4u';

export const STARTUP_PATH: Record<Lang, string> = { en: '/startup-program/', de: '/de/startup-program/' };

export type StartupCopy = {
  pill: string;
  eyebrow: string;
  h1: string;
  lead: string;
  apply: string;
  seeIncluded: string;
  heroNote: string;
  tiers: { year: string; price: string; note: string; highlight?: boolean }[];
  afterNote: string;
  included: { eyebrow: string; title: string; lead: string; items: string[] };
  features: { eyebrow: string; title: string; items: { title: string; desc: string }[] };
  who: { eyebrow: string; title: string; items: string[] };
  how: { eyebrow: string; title: string; steps: { title: string; desc: string }[] };
  applySection: { eyebrow: string; title: string; lead: string; points: string[] };
  /** The application form is a Microsoft Form (STARTUP_FORM_URL), loaded when the visitor clicks. */
  form: { title: string; text: string; load: string; newTab: string; note: string; frameTitle: string };
  faq: { eyebrow: string; title: string; items: Faq[] };
  cta: { eyebrow: string; title: string; subtitle: string; demo: string };
};

export const STARTUP: Record<Lang, StartupCopy> = {
  en: {
    pill: 'Startup Program',
    eyebrow: 'For SaaS and subscription startups',
    h1: 'Launch your SaaS with one year of free Subscription Billing.',
    lead: 'Automate recurring billing, accept payments through the providers your customers prefer, and see your revenue in one place, with no upfront cost while you find your footing.',
    apply: 'Apply Now',
    seeIncluded: 'See What’s Included',
    heroNote: 'No credit card needed · Reviewed by a person',
    tiers: [
      { year: 'Year 1', price: 'Free', note: `For up to ${EN.year1Cap} in revenue processed`, highlight: true },
      { year: 'Year 2', price: `${EN.discount} off`, note: `For up to ${EN.year2Cap} in revenue processed` },
    ],
    afterNote: 'Standard pricing applies from year three.',
    included: {
      eyebrow: 'What’s included',
      title: 'Everything you need to launch and scale, without the cost',
      lead: 'Both years include the full product. The only difference is the price and how much revenue it covers.',
      items: [
        'Full access to subscription management',
        'One-time and recurring payments',
        'Stripe, PayPal, GoCardless and Mollie',
        'Dedicated startup onboarding',
      ],
    },
    features: {
      eyebrow: 'Built for SaaS growth',
      title: 'Subscription billing that grows with you',
      items: [
        { title: 'Recurring billing on autopilot', desc: 'Plans, renewals, upgrades, downgrades and cancellations are invoiced automatically.' },
        { title: 'Payments your customers prefer', desc: 'Stripe, PayPal, GoCardless and Mollie in one place, for one-time and recurring payments.' },
        { title: 'Dunning that recovers revenue', desc: 'Failed payments are retried on a schedule, so you are not chasing card declines by hand.' },
        { title: 'Revenue you can see', desc: 'ARR, forecast and collected revenue, subscription health and next billing dates in one view.' },
        { title: 'EU-ready from day one', desc: 'EU VAT IDs checked at checkout and GDPR-compliant handling of your customers’ data.' },
        { title: 'Onboarding with a person', desc: 'We help you set up your first plans and payment methods, so you can start billing quickly.' },
      ],
    },
    who: {
      eyebrow: 'Who it’s for',
      title: 'Is the program right for you?',
      items: [
        'You run a SaaS or subscription business that bills customers on a recurring basis',
        'You are early stage: about to launch, or growing your first paying customers',
        `You process less than ${EN.year1Cap} in revenue a year today`,
        'New and existing MYFUNDBOX customers are both welcome',
      ],
    },
    how: {
      eyebrow: 'How it works',
      title: 'From application to first invoice',
      steps: [
        { title: 'Apply', desc: 'Tell us about your company and product. It takes about three minutes.' },
        { title: 'Get approved', desc: 'A person from our team reviews your application and replies by email.' },
        { title: 'Onboard', desc: 'We help you set up your plans, payment methods and first customers.' },
        { title: 'Start billing', desc: 'Launch with your first year free, and grow into the program’s second year.' },
      ],
    },
    applySection: {
      eyebrow: 'Apply',
      title: 'Apply for the Startup Program',
      lead: 'Tell us about your company and how you bill your customers. A person from our team reviews every application and replies by email.',
      points: ['Takes about three minutes', 'No credit card needed', 'Open to new and existing customers'],
    },
    form: {
      title: 'Ready to apply?',
      text: 'The application takes about three minutes. Your answers go straight to our startup team.',
      load: 'Start Application',
      newTab: 'Open the form in a new tab',
      note: 'The application form is provided by Microsoft Forms. It loads only when you click, and Microsoft processes your answers on our behalf, as described in our Privacy Policy.',
      frameTitle: 'Startup Program application form',
    },
    faq: {
      eyebrow: 'FAQ',
      title: 'Startup Program questions',
      items: [
        {
          q: 'What does the Startup Program include?',
          a: `The full Subscription Billing product, free for the first year for up to ${EN.year1Cap} in revenue processed. In the second year you get ${EN.discount} off, for up to ${EN.year2Cap} in revenue processed. After that, standard pricing applies.`,
        },
        {
          q: 'Who can apply?',
          a: 'Early-stage SaaS and subscription businesses that bill customers on a recurring basis, whether you are about to launch or already have paying customers.',
        },
        {
          q: 'Can I apply if I already have customers?',
          a: 'Yes. The program is for startups that are launching and for those already scaling a product with paying customers.',
        },
        {
          q: 'Can existing MYFUNDBOX customers apply?',
          a: 'Yes. Tell us in the application that you already use MYFUNDBOX, with the email of your account, and we will check whether the program can be applied to it.',
        },
        {
          q: 'Do I need to enter credit card details?',
          a: 'No. You do not need to enter payment details to apply or to use the free first year.',
        },
        {
          q: 'Is there a revenue cap?',
          a: `Yes. The free first year covers up to ${EN.year1Cap} in revenue processed, and the discounted second year up to ${EN.year2Cap}. If you grow past the cap, we will talk to you about the right plan before anything changes.`,
        },
        {
          q: 'What happens after the program ends?',
          a: 'Your account, customers, plans and invoices stay exactly as they are, and you move to a standard plan that matches your revenue stage.',
        },
        {
          q: 'How long does the review take?',
          a: 'A person from our team reviews every application and replies by email, usually within a few business days.',
        },
      ],
    },
    cta: {
      eyebrow: 'Startup Program',
      title: 'Start billing with your first year free.',
      subtitle: 'Apply in about three minutes. Prefer to talk first? Book 20 minutes with our team.',
      demo: 'Book a Demo',
    },
  },

  de: {
    pill: 'Startup-Programm',
    eyebrow: 'Für SaaS- und Abo-Startups',
    h1: 'Starten Sie Ihr SaaS mit einem Jahr Subscription Billing kostenlos.',
    lead: 'Automatisieren Sie wiederkehrende Abrechnungen, nehmen Sie Zahlungen über die Anbieter an, die Ihre Kunden bevorzugen, und sehen Sie Ihren Umsatz an einem Ort, ohne Vorabkosten, während Sie Ihr Geschäft aufbauen.',
    apply: 'Jetzt bewerben',
    seeIncluded: 'Leistungen ansehen',
    heroNote: 'Keine Kreditkarte nötig · Persönlich geprüft',
    tiers: [
      { year: '1. Jahr', price: 'Kostenlos', note: `Für bis zu ${DE.year1Cap} abgewickelten Umsatz`, highlight: true },
      { year: '2. Jahr', price: `${DE.discount} Rabatt`, note: `Für bis zu ${DE.year2Cap} abgewickelten Umsatz` },
    ],
    afterNote: 'Ab dem dritten Jahr gelten die regulären Preise.',
    included: {
      eyebrow: 'Leistungen',
      title: 'Alles für Start und Wachstum, ohne die Kosten',
      lead: 'Beide Jahre enthalten das komplette Produkt. Der Unterschied liegt nur im Preis und im abgedeckten Umsatz.',
      items: [
        'Voller Zugriff auf die Abo-Verwaltung',
        'Einmalige und wiederkehrende Zahlungen',
        'Stripe, PayPal, GoCardless und Mollie',
        'Persönliches Startup-Onboarding',
      ],
    },
    features: {
      eyebrow: 'Gebaut für SaaS-Wachstum',
      title: 'Abo-Abrechnung, die mit Ihnen wächst',
      items: [
        { title: 'Wiederkehrende Abrechnung automatisch', desc: 'Tarife, Verlängerungen, Up- und Downgrades sowie Kündigungen werden automatisch abgerechnet.' },
        { title: 'Zahlungsarten, die Ihre Kunden bevorzugen', desc: 'Stripe, PayPal, GoCardless und Mollie an einem Ort, für einmalige und wiederkehrende Zahlungen.' },
        { title: 'Mahnwesen, das Umsatz rettet', desc: 'Fehlgeschlagene Zahlungen werden nach Zeitplan erneut versucht, ohne dass Sie hinterhertelefonieren.' },
        { title: 'Umsatz auf einen Blick', desc: 'ARR, Prognose und eingegangener Umsatz, Abo-Status und nächste Abrechnungstermine in einer Ansicht.' },
        { title: 'Vom ersten Tag an EU-tauglich', desc: 'USt-IdNr. werden beim Checkout geprüft, und die Daten Ihrer Kunden werden DSGVO-konform verarbeitet.' },
        { title: 'Onboarding mit einem Menschen', desc: 'Wir helfen Ihnen, Ihre ersten Tarife und Zahlungsarten einzurichten, damit Sie schnell abrechnen können.' },
      ],
    },
    who: {
      eyebrow: 'Für wen',
      title: 'Passt das Programm zu Ihnen?',
      items: [
        'Sie betreiben ein SaaS- oder Abo-Geschäft und rechnen wiederkehrend mit Ihren Kunden ab',
        'Sie stehen am Anfang: kurz vor dem Start oder mit den ersten zahlenden Kunden',
        `Sie wickeln heute weniger als ${DE.year1Cap} Umsatz im Jahr ab`,
        'Neue und bestehende MYFUNDBOX-Kunden sind willkommen',
      ],
    },
    how: {
      eyebrow: 'So funktioniert es',
      title: 'Von der Bewerbung zur ersten Rechnung',
      steps: [
        { title: 'Bewerben', desc: 'Erzählen Sie uns von Ihrem Unternehmen und Produkt. Das dauert etwa drei Minuten.' },
        { title: 'Zusage erhalten', desc: 'Ein Mensch aus unserem Team prüft Ihre Bewerbung und antwortet per E-Mail.' },
        { title: 'Onboarding', desc: 'Wir helfen Ihnen, Tarife, Zahlungsarten und erste Kunden einzurichten.' },
        { title: 'Abrechnen', desc: 'Starten Sie mit einem kostenlosen ersten Jahr und wachsen Sie ins zweite Programmjahr.' },
      ],
    },
    applySection: {
      eyebrow: 'Bewerbung',
      title: 'Für das Startup-Programm bewerben',
      lead: 'Erzählen Sie uns von Ihrem Unternehmen und davon, wie Sie Ihre Kunden abrechnen. Ein Mensch aus unserem Team prüft jede Bewerbung und antwortet per E-Mail.',
      points: ['Dauert etwa drei Minuten', 'Keine Kreditkarte nötig', 'Für neue und bestehende Kunden'],
    },
    form: {
      title: 'Bereit für Ihre Bewerbung?',
      text: 'Die Bewerbung dauert etwa drei Minuten. Ihre Antworten gehen direkt an unser Startup-Team.',
      load: 'Bewerbung starten',
      newTab: 'Formular in neuem Tab öffnen',
      note: 'Das Bewerbungsformular wird von Microsoft Forms bereitgestellt. Es lädt erst nach Ihrem Klick, und Microsoft verarbeitet Ihre Antworten in unserem Auftrag, wie in unserer Datenschutzerklärung beschrieben.',
      frameTitle: 'Bewerbungsformular für das Startup-Programm',
    },
    faq: {
      eyebrow: 'FAQ',
      title: 'Fragen zum Startup-Programm',
      items: [
        {
          q: 'Was beinhaltet das Startup-Programm?',
          a: `Das komplette Produkt Subscription Billing, im ersten Jahr kostenlos für bis zu ${DE.year1Cap} abgewickelten Umsatz. Im zweiten Jahr erhalten Sie ${DE.discount} Rabatt für bis zu ${DE.year2Cap} abgewickelten Umsatz. Danach gelten die regulären Preise.`,
        },
        {
          q: 'Wer kann sich bewerben?',
          a: 'SaaS- und Abo-Unternehmen in einer frühen Phase, die wiederkehrend mit ihren Kunden abrechnen, ob kurz vor dem Start oder schon mit zahlenden Kunden.',
        },
        {
          q: 'Kann ich mich bewerben, wenn ich schon Kunden habe?',
          a: 'Ja. Das Programm richtet sich an Startups, die gerade starten, und an solche, die ein Produkt mit zahlenden Kunden bereits skalieren.',
        },
        {
          q: 'Können sich bestehende MYFUNDBOX-Kunden bewerben?',
          a: 'Ja. Geben Sie in der Bewerbung an, dass Sie MYFUNDBOX bereits nutzen, mit der E-Mail-Adresse Ihres Kontos, und wir prüfen, ob das Programm darauf angewendet werden kann.',
        },
        {
          q: 'Muss ich Kreditkartendaten angeben?',
          a: 'Nein. Für die Bewerbung und das kostenlose erste Jahr brauchen Sie keine Zahlungsdaten.',
        },
        {
          q: 'Gibt es eine Umsatzgrenze?',
          a: `Ja. Das kostenlose erste Jahr deckt bis zu ${DE.year1Cap} abgewickelten Umsatz ab, das rabattierte zweite Jahr bis zu ${DE.year2Cap}. Wenn Sie über die Grenze wachsen, sprechen wir mit Ihnen über den passenden Tarif, bevor sich etwas ändert.`,
        },
        {
          q: 'Was passiert, wenn das Programm endet?',
          a: 'Ihr Konto, Ihre Kunden, Tarife und Rechnungen bleiben genau so, wie sie sind, und Sie wechseln in einen regulären Tarif, der zu Ihrem Umsatz passt.',
        },
        {
          q: 'Wie lange dauert die Prüfung?',
          a: 'Ein Mensch aus unserem Team prüft jede Bewerbung und antwortet per E-Mail, in der Regel innerhalb weniger Werktage.',
        },
      ],
    },
    cta: {
      eyebrow: 'Startup-Programm',
      title: 'Starten Sie mit einem kostenlosen ersten Jahr.',
      subtitle: 'Bewerben Sie sich in etwa drei Minuten. Lieber erst sprechen? Buchen Sie 20 Minuten mit unserem Team.',
      demo: 'Demo buchen',
    },
  },
};

/** FAQ per language, for the FAQPage structured data. */
export const STARTUP_FAQ: Record<Lang, Faq[]> = { en: STARTUP.en.faq.items, de: STARTUP.de.faq.items };
