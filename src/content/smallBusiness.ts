/**
 * Small Business Edition copy in English and German, shared by the page
 * (src/pages/SmallBusinessPage.tsx, served at /small-business/ and /de/small-business/), the callout
 * on the pricing page and the FAQPage structured data (src/seo/routes.ts), so they never drift apart.
 *
 * A separate edition of Subscription Billing for smaller businesses, with its own limits (revenue
 * processed, not active subscriptions): year 1 free up to $100,000, year 2 at 50% off up to $250,000,
 * then a standard plan. Businesses apply first. Change the limits in SMB_TERMS only.
 * Formerly the "Startup Program" (/startup-program/ now redirects here).
 *
 * Named "Small Business Edition", not "Starter": E-Invoicing already has a Starter plan.
 */
import type { Faq } from './pricingFaq';
import type { Lang } from '../i18n';

export const SMB_TERMS = {
  en: { year1Cap: '$100,000', year2Cap: '$250,000', discount: '50%' },
  de: { year1Cap: '100.000 $', year2Cap: '250.000 $', discount: '50 %' },
} as const;

const EN = SMB_TERMS.en;
const DE = SMB_TERMS.de;

/** The Microsoft Form businesses apply with. Each response triggers an email notification. */
export const SMB_FORM_URL =
  'https://forms.cloud.microsoft/pages/responsepage.aspx?id=Xw0A-1KD_UCFf4AwrjnyZWftqAfjOX5Bmb_B0pSc9UVURDJZMzVDSUtLVVhSQjVLUjBUV1BFQTZFSy4u';

export const SMB_PATH: Record<Lang, string> = { en: '/small-business/', de: '/de/small-business/' };

export type SmbCopy = {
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
  /** The application form is a Microsoft Form (SMB_FORM_URL), loaded when the visitor clicks. */
  form: { title: string; text: string; load: string; newTab: string; note: string; frameTitle: string };
  faq: { eyebrow: string; title: string; items: Faq[] };
  cta: { eyebrow: string; title: string; subtitle: string; demo: string };
  /** The short callout on the pricing page. */
  pricingCallout: { eyebrow: string; title: string; text: string; cta: string };
};

export const SMB: Record<Lang, SmbCopy> = {
  en: {
    pill: 'Small Business Edition',
    eyebrow: 'For smaller subscription businesses',
    h1: 'Subscription Billing for small businesses, free for your first year.',
    lead: 'The Small Business Edition is a separate edition of Subscription Billing with its own limits, sized for smaller companies. Bill recurring customers automatically, get paid through the providers they prefer, and see your revenue in one place, free in year one and at half price in year two.',
    apply: 'Apply Now',
    seeIncluded: 'See the Edition Limits',
    heroNote: 'No credit card needed · Reviewed by a person',
    tiers: [
      { year: 'Year 1', price: 'Free', note: `For up to ${EN.year1Cap} in revenue processed`, highlight: true },
      { year: 'Year 2', price: `${EN.discount} off`, note: `For up to ${EN.year2Cap} in revenue processed` },
    ],
    afterNote: 'From year three, you move to the standard plan that fits your business.',
    included: {
      eyebrow: 'Edition limits',
      title: 'The full product, with limits sized for a small business',
      lead: 'Both years include every Subscription Billing feature. What changes is the price and how much revenue the edition covers.',
      items: [
        'Every Subscription Billing feature',
        'One-time and recurring payments',
        'Stripe, PayPal, GoCardless and Mollie',
        'Personal onboarding',
      ],
    },
    features: {
      eyebrow: 'Built for small teams',
      title: 'Billing that runs itself, so you can run your business',
      items: [
        { title: 'Recurring billing on autopilot', desc: 'Plans, renewals, upgrades, downgrades and cancellations are invoiced automatically.' },
        { title: 'Payments your customers prefer', desc: 'Stripe, PayPal, GoCardless and Mollie in one place, for one-time and recurring payments.' },
        { title: 'Dunning that recovers revenue', desc: 'Failed payments are retried on a schedule, so you are not chasing card declines by hand.' },
        { title: 'Revenue you can see', desc: 'Forecast and collected revenue, subscription health and next billing dates in one view.' },
        { title: 'EU-ready from day one', desc: 'EU VAT IDs checked at checkout and GDPR-compliant handling of your customers’ data.' },
        { title: 'Onboarding with a person', desc: 'We help you set up your first plans and payment methods, so you can start billing quickly.' },
      ],
    },
    who: {
      eyebrow: 'Who it’s for',
      title: 'Is the Small Business Edition right for you?',
      items: [
        'You run a small business that bills customers on a recurring basis: software, memberships, courses, coaching, agency retainers or other services',
        `You process less than ${EN.year1Cap} in revenue a year today`,
        'You are just starting out, or already have paying customers',
        'New and existing MYFUNDBOX customers are both welcome',
      ],
    },
    how: {
      eyebrow: 'How it works',
      title: 'From application to first invoice',
      steps: [
        { title: 'Apply', desc: 'Tell us about your business and how you bill. It takes about three minutes.' },
        { title: 'Get approved', desc: 'A person from our team reviews your application and replies by email.' },
        { title: 'Onboard', desc: 'We help you set up your plans, payment methods and first customers.' },
        { title: 'Start billing', desc: 'Start with your first year free, and move into the edition’s second year as you grow.' },
      ],
    },
    applySection: {
      eyebrow: 'Apply',
      title: 'Apply for the Small Business Edition',
      lead: 'Tell us about your business and how you bill your customers. A person from our team reviews every application and replies by email.',
      points: ['Takes about three minutes', 'No credit card needed', 'Open to new and existing customers'],
    },
    form: {
      title: 'Ready to apply?',
      text: 'The application takes about three minutes. Your answers go straight to our team.',
      load: 'Start Application',
      newTab: 'Open the form in a new tab',
      note: 'The application form is provided by Microsoft Forms. It loads only when you click, and Microsoft processes your answers on our behalf, as described in our Privacy Policy.',
      frameTitle: 'Small Business Edition application form',
    },
    faq: {
      eyebrow: 'FAQ',
      title: 'Small Business Edition questions',
      items: [
        {
          q: 'What is the Small Business Edition?',
          a: `A separate edition of Subscription Billing for smaller businesses, with its own limits. It includes the full product, free for the first year for up to ${EN.year1Cap} in revenue processed, and ${EN.discount} off in the second year for up to ${EN.year2Cap}. After that, you move to a standard plan.`,
        },
        {
          q: 'How is it different from the Free plan?',
          a: 'The Free plan is open to everyone, with no application, and covers up to 25 active subscriptions. The Small Business Edition is for small businesses that need more: its limits are based on the revenue you process, and you apply for it first.',
        },
        {
          q: 'Who can apply?',
          a: `Small businesses that bill customers on a recurring basis and process less than ${EN.year1Cap} in revenue a year, whether you are just starting out or already have paying customers.`,
        },
        {
          q: 'Can existing MYFUNDBOX customers apply?',
          a: 'Yes. Tell us in the application that you already use MYFUNDBOX, with the email of your account, and we will check whether the edition can be applied to it.',
        },
        {
          q: 'Do I need to enter credit card details?',
          a: 'No. You do not need to enter payment details to apply or to use the free first year.',
        },
        {
          q: 'What happens if I grow past the limit?',
          a: `The free first year covers up to ${EN.year1Cap} in revenue processed, and the discounted second year up to ${EN.year2Cap}. If you grow past the limit, we will talk to you about the right plan before anything changes.`,
        },
        {
          q: 'What happens after the second year?',
          a: 'Your account, customers, plans and invoices stay exactly as they are, and you move to the standard plan that fits your business.',
        },
        {
          q: 'How long does the review take?',
          a: 'A person from our team reviews every application and replies by email, usually within a few business days.',
        },
      ],
    },
    cta: {
      eyebrow: 'Small Business Edition',
      title: 'Start billing with your first year free.',
      subtitle: 'Apply in about three minutes. Prefer to talk first? Book 20 minutes with our team.',
      demo: 'Book a Demo',
    },
    pricingCallout: {
      eyebrow: 'Small Business Edition',
      title: 'A smaller business? Your first year is free.',
      text: `A separate edition with its own limits: Subscription Billing free for the first year for up to ${EN.year1Cap} in revenue processed, then ${EN.discount} off in year two for up to ${EN.year2Cap}. Apply in about three minutes.`,
      cta: 'See the Small Business Edition',
    },
  },

  de: {
    pill: 'Small Business Edition',
    eyebrow: 'Für kleinere Abo-Unternehmen',
    h1: 'Subscription Billing für kleine Unternehmen, im ersten Jahr kostenlos.',
    lead: 'Die Small Business Edition ist eine eigene Edition von Subscription Billing mit eigenen Limits, zugeschnitten auf kleinere Unternehmen. Rechnen Sie wiederkehrende Kunden automatisch ab, nehmen Sie Zahlungen über die Anbieter an, die Ihre Kunden bevorzugen, und sehen Sie Ihren Umsatz an einem Ort: im ersten Jahr kostenlos, im zweiten zum halben Preis.',
    apply: 'Jetzt bewerben',
    seeIncluded: 'Limits der Edition ansehen',
    heroNote: 'Keine Kreditkarte nötig · Persönlich geprüft',
    tiers: [
      { year: '1. Jahr', price: 'Kostenlos', note: `Für bis zu ${DE.year1Cap} abgewickelten Umsatz`, highlight: true },
      { year: '2. Jahr', price: `${DE.discount} Rabatt`, note: `Für bis zu ${DE.year2Cap} abgewickelten Umsatz` },
    ],
    afterNote: 'Ab dem dritten Jahr wechseln Sie in den regulären Tarif, der zu Ihrem Unternehmen passt.',
    included: {
      eyebrow: 'Limits der Edition',
      title: 'Das komplette Produkt, mit Limits für kleine Unternehmen',
      lead: 'Beide Jahre enthalten alle Funktionen von Subscription Billing. Es ändern sich nur der Preis und der abgedeckte Umsatz.',
      items: [
        'Alle Funktionen von Subscription Billing',
        'Einmalige und wiederkehrende Zahlungen',
        'Stripe, PayPal, GoCardless und Mollie',
        'Persönliches Onboarding',
      ],
    },
    features: {
      eyebrow: 'Gebaut für kleine Teams',
      title: 'Abrechnung, die von selbst läuft, damit Sie Ihr Geschäft führen können',
      items: [
        { title: 'Wiederkehrende Abrechnung automatisch', desc: 'Tarife, Verlängerungen, Up- und Downgrades sowie Kündigungen werden automatisch abgerechnet.' },
        { title: 'Zahlungsarten, die Ihre Kunden bevorzugen', desc: 'Stripe, PayPal, GoCardless und Mollie an einem Ort, für einmalige und wiederkehrende Zahlungen.' },
        { title: 'Mahnwesen, das Umsatz rettet', desc: 'Fehlgeschlagene Zahlungen werden nach Zeitplan erneut versucht, ohne dass Sie hinterhertelefonieren.' },
        { title: 'Umsatz auf einen Blick', desc: 'Prognose und eingegangener Umsatz, Abo-Status und nächste Abrechnungstermine in einer Ansicht.' },
        { title: 'Vom ersten Tag an EU-tauglich', desc: 'USt-IdNr. werden beim Checkout geprüft, und die Daten Ihrer Kunden werden DSGVO-konform verarbeitet.' },
        { title: 'Onboarding mit einem Menschen', desc: 'Wir helfen Ihnen, Ihre ersten Tarife und Zahlungsarten einzurichten, damit Sie schnell abrechnen können.' },
      ],
    },
    who: {
      eyebrow: 'Für wen',
      title: 'Passt die Small Business Edition zu Ihnen?',
      items: [
        'Sie führen ein kleines Unternehmen und rechnen wiederkehrend mit Ihren Kunden ab: Software, Mitgliedschaften, Kurse, Coaching, Agentur-Retainer oder andere Leistungen',
        `Sie wickeln heute weniger als ${DE.year1Cap} Umsatz im Jahr ab`,
        'Sie fangen gerade an oder haben schon zahlende Kunden',
        'Neue und bestehende MYFUNDBOX-Kunden sind willkommen',
      ],
    },
    how: {
      eyebrow: 'So funktioniert es',
      title: 'Von der Bewerbung zur ersten Rechnung',
      steps: [
        { title: 'Bewerben', desc: 'Erzählen Sie uns von Ihrem Unternehmen und davon, wie Sie abrechnen. Das dauert etwa drei Minuten.' },
        { title: 'Zusage erhalten', desc: 'Ein Mensch aus unserem Team prüft Ihre Bewerbung und antwortet per E-Mail.' },
        { title: 'Onboarding', desc: 'Wir helfen Ihnen, Tarife, Zahlungsarten und erste Kunden einzurichten.' },
        { title: 'Abrechnen', desc: 'Starten Sie mit einem kostenlosen ersten Jahr und wachsen Sie ins zweite Jahr der Edition.' },
      ],
    },
    applySection: {
      eyebrow: 'Bewerbung',
      title: 'Für die Small Business Edition bewerben',
      lead: 'Erzählen Sie uns von Ihrem Unternehmen und davon, wie Sie Ihre Kunden abrechnen. Ein Mensch aus unserem Team prüft jede Bewerbung und antwortet per E-Mail.',
      points: ['Dauert etwa drei Minuten', 'Keine Kreditkarte nötig', 'Für neue und bestehende Kunden'],
    },
    form: {
      title: 'Bereit für Ihre Bewerbung?',
      text: 'Die Bewerbung dauert etwa drei Minuten. Ihre Antworten gehen direkt an unser Team.',
      load: 'Bewerbung starten',
      newTab: 'Formular in neuem Tab öffnen',
      note: 'Das Bewerbungsformular wird von Microsoft Forms bereitgestellt. Es lädt erst nach Ihrem Klick, und Microsoft verarbeitet Ihre Antworten in unserem Auftrag, wie in unserer Datenschutzerklärung beschrieben.',
      frameTitle: 'Bewerbungsformular für die Small Business Edition',
    },
    faq: {
      eyebrow: 'FAQ',
      title: 'Fragen zur Small Business Edition',
      items: [
        {
          q: 'Was ist die Small Business Edition?',
          a: `Eine eigene Edition von Subscription Billing für kleinere Unternehmen, mit eigenen Limits. Sie enthält das komplette Produkt, im ersten Jahr kostenlos für bis zu ${DE.year1Cap} abgewickelten Umsatz und im zweiten Jahr mit ${DE.discount} Rabatt für bis zu ${DE.year2Cap}. Danach wechseln Sie in einen regulären Tarif.`,
        },
        {
          q: 'Was ist der Unterschied zum Free-Tarif?',
          a: 'Der Free-Tarif steht allen ohne Bewerbung offen und deckt bis zu 25 aktive Abonnements ab. Die Small Business Edition ist für kleine Unternehmen, die mehr brauchen: Ihre Limits richten sich nach dem abgewickelten Umsatz, und Sie bewerben sich vorher.',
        },
        {
          q: 'Wer kann sich bewerben?',
          a: `Kleine Unternehmen, die wiederkehrend mit ihren Kunden abrechnen und weniger als ${DE.year1Cap} Umsatz im Jahr abwickeln, ob sie gerade anfangen oder schon zahlende Kunden haben.`,
        },
        {
          q: 'Können sich bestehende MYFUNDBOX-Kunden bewerben?',
          a: 'Ja. Geben Sie in der Bewerbung an, dass Sie MYFUNDBOX bereits nutzen, mit der E-Mail-Adresse Ihres Kontos, und wir prüfen, ob die Edition darauf angewendet werden kann.',
        },
        {
          q: 'Muss ich Kreditkartendaten angeben?',
          a: 'Nein. Für die Bewerbung und das kostenlose erste Jahr brauchen Sie keine Zahlungsdaten.',
        },
        {
          q: 'Was passiert, wenn ich über das Limit wachse?',
          a: `Das kostenlose erste Jahr deckt bis zu ${DE.year1Cap} abgewickelten Umsatz ab, das rabattierte zweite Jahr bis zu ${DE.year2Cap}. Wenn Sie über das Limit wachsen, sprechen wir mit Ihnen über den passenden Tarif, bevor sich etwas ändert.`,
        },
        {
          q: 'Was passiert nach dem zweiten Jahr?',
          a: 'Ihr Konto, Ihre Kunden, Tarife und Rechnungen bleiben genau so, wie sie sind, und Sie wechseln in den regulären Tarif, der zu Ihrem Unternehmen passt.',
        },
        {
          q: 'Wie lange dauert die Prüfung?',
          a: 'Ein Mensch aus unserem Team prüft jede Bewerbung und antwortet per E-Mail, in der Regel innerhalb weniger Werktage.',
        },
      ],
    },
    cta: {
      eyebrow: 'Small Business Edition',
      title: 'Starten Sie mit einem kostenlosen ersten Jahr.',
      subtitle: 'Bewerben Sie sich in etwa drei Minuten. Lieber erst sprechen? Buchen Sie 20 Minuten mit unserem Team.',
      demo: 'Demo buchen',
    },
    pricingCallout: {
      eyebrow: 'Small Business Edition',
      title: 'Ein kleineres Unternehmen? Ihr erstes Jahr ist kostenlos.',
      text: `Eine eigene Edition mit eigenen Limits: Subscription Billing im ersten Jahr kostenlos für bis zu ${DE.year1Cap} abgewickelten Umsatz, im zweiten Jahr ${DE.discount} Rabatt für bis zu ${DE.year2Cap}. Bewerbung in etwa drei Minuten.`,
      cta: 'Zur Small Business Edition',
    },
  },
};

/** FAQ per language, for the FAQPage structured data. */
export const SMB_FAQ: Record<Lang, Faq[]> = { en: SMB.en.faq.items, de: SMB.de.faq.items };
