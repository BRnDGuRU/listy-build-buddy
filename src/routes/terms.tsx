import { createFileRoute, Link } from "@tanstack/react-router";

import { LegalLayout, LegalSection } from "@/components/LegalLayout";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms of Service | Brnd Guru" },
      {
        name: "description",
        content:
          "Terms for using the Brnd Guru website for US B2B consulting firms.",
      },
      { property: "og:title", content: "Terms of Service | Brnd Guru" },
      {
        property: "og:description",
        content: "The terms that apply when you use the Brnd Guru website.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: TermsPage,
});

function TermsPage() {
  return (
    <LegalLayout title="Terms of Service" intro={<>Last updated December 29, 2026</>}>
      <LegalSection title="1. Acceptance of Terms">
        <p>
          By accessing or using this website (the &quot;Site&quot;), operated by Brnd Guru
          (&quot;we&quot;, &quot;us&quot;, &quot;our&quot;), you agree to these Terms of Service.
          If you do not agree, please do not use the Site.
        </p>
      </LegalSection>

      <LegalSection title="2. Use of the Site">
        <p>
          You agree to use the Site only for lawful purposes and in a way that does not infringe
          the rights of, or restrict or inhibit the use and enjoyment of, the Site by any third
          party.
        </p>
      </LegalSection>

      <LegalSection title="3. No Guarantees">
        <p>
          Content on the Site, including service descriptions, pricing, targets and results
          referenced, is provided for informational purposes. Past results do not guarantee
          future outcomes, and nothing on the Site constitutes a binding offer or guarantee of
          specific results for any prospective client.
        </p>
        <p>
          Services begin only once both sides have agreed a written proposal or service
          agreement. That agreement sets the fees, commitments and terms of the engagement and
          takes priority over the Site if the two differ.
        </p>
      </LegalSection>

      <LegalSection title="4. Intellectual Property">
        <p>
          All content on the Site, including text, graphics, logos and design, is the property of
          Brnd Guru or its licensors and is protected by applicable intellectual property laws.
          You may not reproduce, distribute or create derivative works from this content without
          our prior written consent.
        </p>
      </LegalSection>

      <LegalSection title="5. Third-Party Links">
        <p>
          The Site contains links to third-party websites, including our booking page and
          LinkedIn. We are not responsible for the content or practices of any third-party
          sites.
        </p>
      </LegalSection>

      <LegalSection title="6. Limitation of Liability">
        <p>
          To the fullest extent permitted by law, Brnd Guru shall not be liable for any indirect,
          incidental or consequential damages arising from your use of, or inability to use, the
          Site.
        </p>
      </LegalSection>

      <LegalSection title="7. Changes to These Terms">
        <p>
          We may revise these Terms from time to time. The &quot;last updated&quot; date at the
          top of this page reflects the most recent version. Continued use of the Site after
          changes constitutes acceptance of the revised Terms.
        </p>
      </LegalSection>

      <LegalSection title="8. Governing Law">
        <p>
          These Terms are governed by applicable law in the jurisdiction in which Brnd Guru
          operates, without regard to conflict-of-law principles.
        </p>
      </LegalSection>

      <LegalSection title="9. Privacy">
        <p>
          Our <Link to="/privacy">Privacy Policy</Link> explains how we handle personal
          information.
        </p>
      </LegalSection>

      <LegalSection title="10. Contact Us">
        <p>
          Questions about these Terms can be sent to{" "}
          <a href="mailto:admin@brndguru.com">admin@brndguru.com</a>.
        </p>
      </LegalSection>
    </LegalLayout>
  );
}
