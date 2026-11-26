import { Link } from 'react-router-dom';
import { B, LegalPage, P, UL } from '../components/LegalPage';
import { CONTACT } from '../config';

/**
 * Cookie policy for this website. It describes what the site actually does
 * today: no cookies of its own and no third-party requests (fonts are self-hosted
 * in public/fonts), except Microsoft Clarity on the LTD pages after consent
 * (src/components/LtdAnalytics.tsx). Update it
 * whenever analytics, a chat widget or embedded media change that picture.
 */
export default function CookiesPage() {
  return (
    <LegalPage
      title="Cookie Policy"
      subtitle="Cookie-Richtlinie"
      meta="Applies to the website at subscriptionbilling.eu"
      closing="This cookie policy describes the website only. Signing in or starting a trial takes you to the product app at app.subscriptionbilling.eu; how personal data is processed there is described in our Privacy Policy."
      sections={[
        {
          id: 'what',
          title: '1. What cookies are',
          body: (
            <P>
              Cookies are small text files that a website stores in your browser. Similar technologies, such as local
              storage, work in the same way. This policy covers all of them.
            </P>
          ),
        },
        {
          id: 'this-site',
          title: '2. Cookies on this website',
          body: (
            <>
              <P>
                <B>This website does not set any cookies of its own</B>, and it uses no analytics, advertising or
                tracking tools, with one exception: on our offer pages for existing LTD customers (the pages under
                subscriptionbilling.eu/ltd/), we use <B>Microsoft Clarity</B>, but only if you agree to it. Clarity is
                not loaded until you choose “Accept” in the banner on those pages. Everywhere else on the website,
                there is no tracking and no cookie banner.
              </P>
              <UL
                items={[
                  <><B>Provider:</B> Microsoft Ireland Operations Limited, One Microsoft Place, South County Business Park, Leopardstown, Dublin 18, Ireland. Data may also be processed by Microsoft Corporation in the USA, which is certified under the EU-U.S. Data Privacy Framework.</>,
                  <><B>Purpose:</B> to understand how visitors use the LTD pages (clicks, scrolling, mouse movement and session recordings) so we can improve them. Text you type into fields is masked by Clarity.</>,
                  <><B>Cookies:</B> _clck (keeps a Clarity visitor ID, up to 1 year) and _clsk (joins page views into one visit, 1 day). Microsoft may also set its own cookies, such as MUID.</>,
                  <><B>Legal basis:</B> your consent, Art. 6(1)(a) GDPR and § 25(1) TDDDG.</>,
                  <><B>Changing your mind:</B> choose “Cookie settings” at the bottom of any LTD page to withdraw your consent at any time. Recording stops and the Clarity cookies are deleted.</>,
                ]}
              />
              <P>
                We remember your choice in your browser’s local storage (sb-ltd-analytics-consent). This is needed to
                respect your choice and does not track you.
              </P>
              <P>If we add another tool that needs your consent, we will ask for it before it runs and update this page.</P>
            </>
          ),
        },
        {
          id: 'third-party',
          title: '3. Third-party services',
          body: (
            <P>
              This website loads everything it needs, including its fonts, from its own server. Apart from Microsoft
              Clarity on the LTD pages, and only with your consent (see section 2), it does not load scripts, fonts,
              maps or other content from third-party services, so visiting it does not send your data to other
              companies.
            </P>
          ),
        },
        {
          id: 'manage',
          title: '4. Managing cookies in your browser',
          body: (
            <>
              <P>You can view and delete cookies, and block them, in your browser settings:</P>
              <UL
                items={[
                  'Chrome: Settings › Privacy and security › Third-party cookies',
                  'Firefox: Settings › Privacy & Security › Cookies and Site Data',
                  'Safari: Settings › Privacy › Manage Website Data',
                  'Edge: Settings › Cookies and site permissions',
                ]}
              />
            </>
          ),
        },
        {
          id: 'contact',
          title: '5. Questions',
          body: (
            <P>
              For questions about cookies or data protection, see our{' '}
              <Link to="/privacy/" className="link-mint">
                Privacy Policy
              </Link>{' '}
              or contact {CONTACT.company} through the{' '}
              <Link to="/contact/" className="link-mint">
                contact page
              </Link>
              .
            </P>
          ),
        },
      ]}
      showToc={false}
    />
  );
}
