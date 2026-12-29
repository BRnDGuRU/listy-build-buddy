import { createFileRoute } from "@tanstack/react-router";

import { Fill, LegalLayout, LegalSection } from "@/components/LegalLayout";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy | Brnd Guru" },
      {
        name: "description",
        content:
          "How Brnd Guru handles information from visitors to this website and from consulting firms that enquire about Consulting Rev Engine™.",
      },
      { name: "robots", content: "noindex" },
      { property: "og:title", content: "Privacy Policy | Brnd Guru" },
      {
        property: "og:description",
        content: "What this website records, what it does not, and how to contact Brnd Guru.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <LegalLayout
      title="Privacy Policy"
      intro={
        <>
          This policy explains what information this website records and how Brnd Guru uses
          information you share when you enquire about our services. Last updated:{" "}
          <Fill>date this policy takes effect</Fill>.
        </>
      }
    >
      <LegalSection title="1. Who we are">
        <p>
          This website is operated by <Fill>registered company name</Fill>, trading as Brnd Guru,
          registered in <Fill>country of registration</Fill> under company number{" "}
          <Fill>company registration number</Fill>, with its registered office at{" "}
          <Fill>registered office address</Fill>.
        </p>
        <p>
          For any privacy question or request, email{" "}
          <a href="mailto:admin@brndguru.com">admin@brndguru.com</a>.
        </p>
        <p>
          Data protection registration: <Fill>ICO registration number, or “not applicable”</Fill>.
        </p>
      </LegalSection>

      <LegalSection title="2. Information you give us">
        <p>This website has no forms and no accounts. You share information with us only when you:</p>
        <ul>
          <li>
            <strong>Book a strategy call.</strong> The booking buttons open our booking page at
            brndgurumedia.com, a separate site run on our CRM platform (GoHighLevel). The details
            you enter there, such as your name, email, phone number, company and chosen time, are
            stored in that CRM.
          </li>
          <li>
            <strong>Email us</strong> at admin@brndguru.com. We receive your email address and
            whatever you write.
          </li>
          <li>
            <strong>Contact us on LinkedIn.</strong> LinkedIn handles that conversation under its
            own privacy policy.
          </li>
        </ul>
        <p>
          We use this information to reply to you, run the call, prepare a proposal and, if you
          become a client, deliver the service.
        </p>
      </LegalSection>

      <LegalSection title="3. Visitor analytics">
        <p>
          This website uses Lovable&apos;s visitor analytics. It uses no cookies, stores nothing on
          your device, doesn&apos;t keep IP addresses and doesn&apos;t identify visitors. Lovable
          collects this data for us.{" "}
          <a href="https://lovable.dev/privacy" target="_blank" rel="noreferrer">
            Lovable&apos;s privacy policy
          </a>{" "}
          explains how it handles it.
        </p>
        <p>It records:</p>
        <ul>
          <li>the pages visited and where visitors came from;</li>
          <li>country, browser, operating system and device type;</li>
          <li>how long visitors stay and how fast pages load;</li>
          <li>errors on the page;</li>
          <li>which buttons and links are clicked.</li>
        </ul>
        <p>
          We record clicks and other actions for every visitor, unless your browser sends a Global
          Privacy Control signal. We count basic visit statistics for every visitor: pages visited,
          time on page, page speed and errors. This uses no cookies and doesn&apos;t identify you.
        </p>
        <p>Detailed data is kept for 90 days and daily summaries for a year.</p>
      </LegalSection>

      <LegalSection title="4. Cookies">
        <p>
          Our hosting provider sets one strictly necessary cookie. It makes sure every page you
          load comes from the same version of the site. It holds no information about you and
          expires within 7 days.
        </p>
        <p>This website sets no advertising or tracking cookies.</p>
      </LegalSection>

      <LegalSection title="5. Other services this website loads">
        <ul>
          <li>
            <strong>Google Fonts.</strong> The typefaces on this website load from Google&apos;s
            servers, so Google receives your IP address and browser details when a page loads.
          </li>
          <li>
            <strong>Booking page.</strong> When you open the booking page you leave this website;
            that page may set its own cookies.
          </li>
        </ul>
      </LegalSection>

      <LegalSection title="6. Who we share information with">
        <p>
          We do not sell your information. We share it only with the service providers that help
          us run the business: our CRM and booking platform (GoHighLevel), our email provider{" "}
          <Fill>email provider, e.g. Google Workspace</Fill>, and our website host (Lovable).{" "}
          <Fill>any other tools that hold enquiry or client data</Fill>
        </p>
      </LegalSection>

      <LegalSection title="7. How long we keep it">
        <p>
          Enquiry and booking details are kept for{" "}
          <Fill>retention period for enquiries, e.g. 24 months</Fill> after our last contact, and
          client records for <Fill>retention period for client records, e.g. 6 years</Fill>.
        </p>
      </LegalSection>

      <LegalSection title="8. International transfers">
        <p>
          Brnd Guru serves firms in the United States and works with providers that may store data
          outside your country. <Fill>where your data is stored and the safeguards used</Fill>
        </p>
      </LegalSection>

      <LegalSection title="9. Your rights">
        <p>
          Depending on where you live, you may ask us for a copy of the information we hold about
          you, ask us to correct or delete it, or object to how we use it. Email{" "}
          <a href="mailto:admin@brndguru.com">admin@brndguru.com</a> and we will respond within{" "}
          <Fill>response time, e.g. 30 days</Fill>.
        </p>
        <p>
          You may also complain to your data protection authority:{" "}
          <Fill>supervisory authority, e.g. the UK Information Commissioner’s Office</Fill>.
        </p>
      </LegalSection>

      <LegalSection title="10. Changes to this policy">
        <p>
          We will post any update on this page and change the date at the top.
        </p>
      </LegalSection>
    </LegalLayout>
  );
}
