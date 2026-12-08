/**
 * Pricing questions. Rendered on the pricing page and published as FAQPage
 * structured data, so the visible answer and the machine-readable answer
 * never drift apart. Keep answers self-contained: AI assistants often quote
 * a single answer without the question around it.
 */
import { COMBINED_PRICING } from '../config';
import { SMB_TERMS } from './smallBusiness';

export type Faq = { q: string; a: string };

export const PRICING_FAQ: Faq[] = [
  {
    q: 'How is Subscription Billing priced?',
    a: 'Subscription Billing is priced in flat monthly tiers based on how many active subscriptions you manage: Free covers up to 25, Professional (€9 a month) covers up to 100, and Advanced (€19 a month) covers up to 250. You never pay a percentage of the revenue you process.',
  },
  {
    q: 'Is there a special edition for small businesses?',
    a: `Yes. The Small Business Edition is a separate edition of Subscription Billing with its own limits: free for the first year for up to ${SMB_TERMS.en.year1Cap} in revenue processed, then ${SMB_TERMS.en.discount} off in the second year for up to ${SMB_TERMS.en.year2Cap}. Small businesses apply online at subscriptionbilling.eu/small-business/.`,
  },
  ...(COMBINED_PRICING
    ? [
        {
          q: 'Is e-invoicing priced separately?',
          a: 'No. Creating XRechnung and ZUGFeRD e-invoices is included in every Subscription Billing plan, including Free. There is no separate e-invoicing fee.',
        },
      ]
    : []),
  {
    q: 'Is there a setup fee?',
    a: 'No. There is no setup or onboarding fee on any Subscription Billing tier. You only pay for the plan you choose.',
  },
  {
    q: 'Am I locked into a contract?',
    a: 'No. Every Subscription Billing tier is month-to-month. Annual billing is optional and gives you 2 months free: Professional is €90 a year and Advanced €190 a year.',
  },
  {
    q: 'Can I move over from Stripe Billing or Chargebee?',
    a: 'Yes. Keep your existing gateway and merchant account, import your plans and customers, and we can set up your first plan with you live on a call.',
  },
  {
    q: 'Do you support SEPA as well as cards?',
    a: 'Yes. SEPA direct debit, cards and wallets are supported through the gateways you connect, and dunning rules can be set per payment method.',
  },
  {
    q: 'Can I cancel anytime?',
    a: 'Yes. Cancel from your account settings; your plan stays active until the end of the current billing period.',
  },
  {
    q: "What's your refund policy?",
    a: 'Cancelling stops future charges, and the current billing period remains active until it ends. See Section 18 of our Terms & Conditions for full details, or contact us about a specific case.',
  },
];
