import { createFileRoute, Link } from "@tanstack/react-router";

import { Fill, LegalLayout, LegalSection } from "@/components/LegalLayout";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms of Service | Brnd Guru" },
      {
        name: "description",
        content:
          "Terms for using the Brnd Guru website and for Consulting Rev Engine™, Cold Email GTM and Paid Ads Retargeting services.",
      },
      { name: "robots", content: "noindex" },
      { property: "og:title", content: "Terms of Service | Brnd Guru" },
      {
        property: "og:description",
        content: "Fees, the appointment commitment, what clients keep and how services end.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: TermsPage,
});

function TermsPage() {
  return (
    <LegalLayout
      title="Terms of Service"
      intro={
        <>
          These terms cover your use of this website and summarise the terms on which Brnd Guru
          provides its services. Last updated: <Fill>date these terms take effect</Fill>.
        </>
      }
    >
      <LegalSection title="1. Who we are">
        <p>
          This website is operated by <Fill>registered company name</Fill>, trading as Brnd Guru,
          registered in <Fill>country of registration</Fill> under company number{" "}
          <Fill>company registration number</Fill>, with its registered office at{" "}
          <Fill>registered office address</Fill>. Contact:{" "}
          <a href="mailto:admin@brndguru.com">admin@brndguru.com</a>.
        </p>
      </LegalSection>

      <LegalSection title="2. This website">
        <p>
          The information on this website describes our services for US B2B consulting firms. It
          is not an offer that can be accepted by itself. Services begin only once both sides have
          agreed a written proposal or service agreement, which takes priority over this page if
          the two differ.
        </p>
      </LegalSection>

      <LegalSection title="3. Services and fees">
        <ul>
          <li>
            <strong>Consulting Rev Engine™</strong>: $1,199 one-time setup, $319 per month ops
            fee, plus one account option: $390 per month with client accounts or $999 per month
            with managed accounts. Deployment takes 7–14 days.
          </li>
          <li>
            <strong>Cold Email GTM (optional)</strong>: $650 one-time activation, $347 per month
            service retainer and $750 per month for infrastructure, senders and lead scraping.
            Infrastructure scope is confirmed before launch. 14-day launch and a 90-day minimum
            commitment.
          </li>
          <li>
            <strong>Paid Ads Retargeting (optional)</strong>: $159 per month management. Ad spend
            is paid by you directly to the ad platforms.
          </li>
        </ul>
        <p>All prices are in US dollars. <Fill>whether prices include or exclude taxes</Fill></p>
      </LegalSection>

      <LegalSection title="4. Payment">
        <p>
          Setup and activation fees are due <Fill>when one-time fees are due, e.g. before work
          starts</Fill>. Monthly fees are billed <Fill>billing day and whether in advance</Fill>{" "}
          by <Fill>payment method, e.g. card or bank transfer</Fill>. Late payments:{" "}
          <Fill>what happens if a payment is late</Fill>.
        </p>
      </LegalSection>

      <LegalSection title="5. Appointment commitment">
        <p>
          Consulting Rev Engine™ carries a commitment of 10 qualified appointments per quarter. If
          the commitment is not met, the $319 per month ops fee is paused until it is hit. The
          monthly tool and account fees ($390 with client accounts or $999 with managed accounts)
          continue during that time.
        </p>
        <p>
          A qualified appointment means: <Fill>your definition of a qualified appointment</Fill>.
          The commitment depends on you: <Fill>client responsibilities, e.g. attending booked
          calls, approving messaging on time</Fill>.
        </p>
      </LegalSection>

      <LegalSection title="6. Pausing, cancelling and refunds">
        <p>
          If you pause or stop, you keep the GHL CRM pipeline, your lead data and the LinkedIn
          accounts.
        </p>
        <p>
          Notice to cancel: <Fill>notice period, e.g. 30 days in writing</Fill>. Minimum term for
          Consulting Rev Engine™: <Fill>minimum term, or “none”</Fill>. Refunds:{" "}
          <Fill>refund policy for setup, activation and monthly fees</Fill>.
        </p>
      </LegalSection>

      <LegalSection title="7. Results">
        <p>
          Outreach results depend on your offer, market and how quickly you respond to prospects.
          Apart from the appointment commitment in section 5, figures on this website such as
          deliverability targets and example sending volumes are targets and illustrations, not
          guarantees.
        </p>
      </LegalSection>

      <LegalSection title="8. Third-party platforms">
        <p>
          Our services run on platforms owned by others, including LinkedIn, GoHighLevel, email
          sending providers, Google and Meta. Their own terms apply to your accounts, and they can
          change or restrict their services at any time.{" "}
          <Fill>who is responsible if a platform restricts an account</Fill>
        </p>
      </LegalSection>

      <LegalSection title="9. Confidentiality and ownership">
        <p>
          Each side keeps the other&apos;s business information confidential. You own your lead
          data and the content created for your firm.{" "}
          <Fill>anything Brnd Guru keeps ownership of, e.g. templates and methods</Fill>
        </p>
        <p>
          Consulting Rev Engine™ and the Brnd Guru name and logo belong to Brnd Guru. Other
          product names and logos belong to their owners.
        </p>
      </LegalSection>

      <LegalSection title="10. Liability">
        <p>
          <Fill>liability limit, as advised by your lawyer</Fill>
        </p>
      </LegalSection>

      <LegalSection title="11. Governing law">
        <p>
          These terms are governed by the laws of <Fill>governing law, e.g. England and
          Wales</Fill>, and disputes are handled by the courts of{" "}
          <Fill>courts with jurisdiction</Fill>.
        </p>
      </LegalSection>

      <LegalSection title="12. Privacy">
        <p>
          Our <Link to="/privacy">Privacy Policy</Link> explains how we handle personal
          information.
        </p>
      </LegalSection>
    </LegalLayout>
  );
}
