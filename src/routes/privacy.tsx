import { createFileRoute } from "@tanstack/react-router";

import { LegalLayout, LegalSection } from "@/components/LegalLayout";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy | Brnd Guru" },
      {
        name: "description",
        content:
          "How Brnd Guru handles information from visitors to this website and from consulting firms that enquire about Consulting Rev Engine™.",
      },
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
    <LegalLayout title="Privacy Policy" intro={<>Last updated December 29, 2026</>}>
      <LegalSection title="1. Introduction">
        <p>
          Brnd Guru (&quot;we&quot;, &quot;us&quot;, &quot;our&quot;) operates this website (the
          &quot;Site&quot;). This Privacy Policy explains what information we collect when you
          use the Site, why we collect it, and how it is used.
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

      <LegalSection title="6. Data sharing">
        <p>
          We do not sell your personal information. We may share information with service
          providers who help us operate the Site and respond to you, such as our CRM and booking
          platform (GoHighLevel), our email provider and our website host (Lovable), solely for
          the purpose of providing those services to us. We do not share your information with
          third parties for their own marketing purposes.
        </p>
      </LegalSection>

      <LegalSection title="7. Your rights">
        <p>
          You may request access to, correction of, or deletion of the personal information
          you&apos;ve shared with us by emailing{" "}
          <a href="mailto:admin@brndguru.com">admin@brndguru.com</a>.
        </p>
      </LegalSection>

      <LegalSection title="8. Changes to this policy">
        <p>
          We may update this Privacy Policy from time to time. The &quot;last updated&quot; date
          at the top of this page reflects the most recent version.
        </p>
      </LegalSection>

      <LegalSection title="9. Contact us">
        <p>
          Questions about this policy or your information can be sent to{" "}
          <a href="mailto:admin@brndguru.com">admin@brndguru.com</a>.
        </p>
      </LegalSection>
    </LegalLayout>
  );
}
