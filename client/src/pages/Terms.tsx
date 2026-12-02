import { getRouteMeta } from "@/content/routes";
import { SITE } from "@/content/site";
import LegalLayout, { type LegalSection } from "@/components/LegalLayout";

const sections: LegalSection[] = [
  {
    id: "about",
    title: "About these terms",
    body: (
      <p>
        These terms apply to your use of this website, operated by {SITE.legalName}, {SITE.location}. By using the website you agree to them. They do not govern client engagements; those are covered by a separate written agreement.
      </p>
    ),
  },
  {
    id: "content",
    title: "Website content",
    body: (
      <p>
        Content on this website is provided for general information. Descriptions of services and products — including LeakGuard and Coreflow, which are in development — describe our current intentions and may change. Nothing on this website is an offer, guarantee or binding commitment.
      </p>
    ),
  },
  {
    id: "ip",
    title: "Intellectual property",
    body: (
      <p>
        The Skavelon name, logo, product names, website design and content belong to {SITE.legalName} unless stated otherwise. You may view and share pages for personal or internal business purposes, but you may not copy or reuse our content or branding commercially without written permission.
      </p>
    ),
  },
  {
    id: "use",
    title: "Acceptable use",
    body: (
      <ul>
        <li>Do not attempt to disrupt, overload or gain unauthorised access to the website or its infrastructure.</li>
        <li>Do not submit spam, malicious code or unlawful content through our forms.</li>
        <li>Do not misrepresent your identity when contacting us.</li>
      </ul>
    ),
  },
  {
    id: "enquiries",
    title: "Enquiries",
    body: (
      <p>
        Sending an enquiry does not create a client relationship or any obligation on either side. Please do not send confidential information until an agreement, such as a non-disclosure agreement, is in place.
      </p>
    ),
  },
  {
    id: "links",
    title: "External links",
    body: <p>We may link to third-party websites. We are not responsible for their content or practices.</p>,
  },
  {
    id: "liability",
    title: "Liability",
    body: (
      <p>
        The website is provided "as is". To the extent permitted by law, we are not liable for any loss arising from your use of, or inability to use, this website or reliance on its content.
      </p>
    ),
  },
  {
    id: "law",
    title: "Governing law",
    body: <p>These terms are governed by the laws of India. Any disputes are subject to the jurisdiction of the competent courts in Puducherry.</p>,
  },
  {
    id: "contact",
    title: "Contact",
    body: (
      <p>
        Questions about these terms: <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.
      </p>
    ),
  },
];

export default function Terms() {
  const meta = getRouteMeta("/terms");
  return (
    <LegalLayout
      crumbs={meta.crumbs}
      title="Terms and Conditions"
      updated="2 December 2026"
      intro={<p>The short version: use this website fairly, and talk to us before relying on anything here for a decision.</p>}
      sections={sections}
    />
  );
}
