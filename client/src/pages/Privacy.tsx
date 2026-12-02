import { getRouteMeta } from "@/content/routes";
import { SITE } from "@/content/site";
import LegalLayout, { type LegalSection } from "@/components/LegalLayout";

const sections: LegalSection[] = [
  {
    id: "who",
    title: "Who we are",
    body: (
      <p>
        This website is operated by {SITE.legalName} ("Skavelon", "we", "us"), based in {SITE.location}. For any privacy question, contact us at{" "}
        <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.
      </p>
    ),
  },
  {
    id: "collect",
    title: "Information we collect",
    body: (
      <>
        <p>We collect only what we need to run this website and respond to you:</p>
        <ul>
          <li><strong>Enquiry details you send us</strong> — your name, email address, optional company name, the area you are interested in and your message, when you use the contact form or email us.</li>
          <li><strong>Aggregated usage and performance data</strong> — page views, referrers, device and browser type, and page-speed measurements collected through Vercel Web Analytics and Speed Insights. This is used in aggregate to understand and improve the site.</li>
          <li><strong>Technical logs</strong> — our hosting provider may process standard request data such as IP address and user agent to deliver and secure the website.</li>
        </ul>
        <p>Please do not send sensitive personal data (for example financial or government identification details) through the contact form.</p>
      </>
    ),
  },
  {
    id: "use",
    title: "How we use it",
    body: (
      <ul>
        <li>To reply to your enquiry and discuss a potential project, product interest or role.</li>
        <li>To operate, secure and improve this website.</li>
        <li>To meet legal obligations where they apply.</li>
      </ul>
    ),
  },
  {
    id: "processors",
    title: "Services we rely on",
    body: (
      <>
        <p>We do not sell or rent personal data. We share it only with service providers that help us operate this website:</p>
        <ul>
          <li><strong>EmailJS</strong> — delivers contact-form messages to our inbox and may send you an automatic confirmation.</li>
          <li><strong>Vercel</strong> — hosts this website and provides the analytics and performance measurement described above.</li>
        </ul>
        <p>These providers may process data outside India. We may also disclose information where required by law.</p>
      </>
    ),
  },
  {
    id: "cookies",
    title: "Cookies and local storage",
    body: (
      <p>
        We do not use advertising or tracking cookies. Your browser may store copies of this website's files (for example through a service worker) so that pages load faster on repeat visits. You can clear this at any time through your browser settings.
      </p>
    ),
  },
  {
    id: "retention",
    title: "How long we keep it",
    body: (
      <p>
        We keep enquiry correspondence for as long as needed to respond and to maintain a record of our business conversations, and then delete it. You can ask us to delete your enquiry at any time.
      </p>
    ),
  },
  {
    id: "rights",
    title: "Your rights",
    body: (
      <p>
        Depending on the law that applies to you — including India's Digital Personal Data Protection Act, 2023 where relevant — you may have the right to access, correct or delete your personal data, or to withdraw consent. Email{" "}
        <a href={`mailto:${SITE.email}`}>{SITE.email}</a> and we will respond within a reasonable time.
      </p>
    ),
  },
  {
    id: "security",
    title: "Security",
    body: (
      <p>
        This website is served over HTTPS, and access to enquiries is limited to people who need it to respond. No method of transmission or storage is completely secure, but we take reasonable measures to protect your information.
      </p>
    ),
  },
  {
    id: "children",
    title: "Children",
    body: <p>This website is intended for businesses and professionals. We do not knowingly collect personal data from children.</p>,
  },
  {
    id: "changes",
    title: "Changes to this policy",
    body: <p>We may update this policy as the website or the law changes. The date at the top of this page shows when it was last revised.</p>,
  },
];

export default function Privacy() {
  const meta = getRouteMeta("/privacy");
  return (
    <LegalLayout
      crumbs={meta.crumbs}
      title="Privacy Policy"
      updated="2 December 2026"
      intro={<p>We collect very little, and we use it only to run this website and reply to you. Here are the details.</p>}
      sections={sections}
    />
  );
}
