import type { Metadata } from "next";
import { siteConfig } from "@/data/site";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/shared/page-header";
import { Prose, ReviewNotice } from "@/components/shared/prose";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${siteConfig.legalName} collects, uses and protects the information you share through this website.`,
  alternates: { canonical: "/privacy" },
  robots: { index: true, follow: true },
};

const lastUpdated = "14 September 2026";

export default function PrivacyPage() {
  return (
    <>
      <PageHeader
        eyebrow="Legal"
        title="Privacy Policy"
        description={`How we handle the information you share with us. Last updated ${lastUpdated}.`}
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Privacy Policy", path: "/privacy" },
        ]}
      />

      <section className="py-14 lg:py-20">
        <Container>
          <Prose>
            <ReviewNotice>
              This policy is a working draft written to cover how the site
              actually behaves. Have it reviewed against your jurisdiction —
              India&rsquo;s DPDP Act, and the GDPR if you take enquiries from the
              EU/UK — and fill in your registered entity name and address before
              publishing.
            </ReviewNotice>

            <h2>Who we are</h2>
            <p>
              {siteConfig.legalName} (&ldquo;we&rdquo;, &ldquo;us&rdquo;) operates{" "}
              <a href={siteConfig.url}>{siteConfig.url}</a>. We are based in{" "}
              {siteConfig.address.locality}, {siteConfig.address.region},{" "}
              {siteConfig.address.countryName}. For anything in this policy, or
              to exercise any of the rights below, contact{" "}
              <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>.
            </p>

            <h2>Information we collect</h2>
            <h3>Information you give us</h3>
            <p>
              When you submit the contact form we collect your name, email
              address and message, plus your phone number, company, project type
              and budget range where you choose to provide them. We collect this
              only because you sent it to us deliberately.
            </p>
            <h3>Information collected automatically</h3>
            <p>
              We use privacy-focused analytics to understand which pages are
              useful. This records page views, referrers, approximate location
              derived from IP address, and device and browser type. We do not
              use it to build an advertising profile of you.
            </p>
            <p>
              We also record your IP address briefly when you submit the contact
              form, solely to rate-limit the endpoint against automated abuse.
            </p>

            <h2>How we use it</h2>
            <ul>
              <li>To reply to your enquiry and discuss your project</li>
              <li>
                To prepare proposals, estimates and, if we work together,
                contracts
              </li>
              <li>To protect the contact form from spam and abuse</li>
              <li>To understand how the site is used and improve it</li>
            </ul>
            <p>
              We do not sell your information, and we do not add you to a
              marketing list without you asking us to.
            </p>

            <h2>Legal basis</h2>
            <p>
              Where the GDPR applies, we rely on your consent when you submit
              the contact form, and on legitimate interests for security,
              abuse prevention and basic analytics.
            </p>

            <h2>Who we share it with</h2>
            <p>
              We share information only with the service providers that make the
              site work, and only to the extent they need it:
            </p>
            <ul>
              <li>
                <strong>Our hosting provider</strong> — serves the site and
                processes requests
              </li>
              <li>
                <strong>Our email provider</strong> — delivers your enquiry to
                our inbox
              </li>
              <li>
                <strong>Our analytics provider</strong> — aggregated usage
                statistics
              </li>
            </ul>
            <p>
              We may also disclose information where we are legally required to.
            </p>

            <h2>How long we keep it</h2>
            <p>
              Enquiry emails are kept for as long as the conversation is
              commercially relevant, and are deleted on request. Rate-limiting
              records expire within an hour. Analytics data is retained in
              aggregate.
            </p>

            <h2>Cookies</h2>
            <p>
              This site does not set advertising or tracking cookies. Analytics
              is configured to work without identifying you across sites. Any
              cookie that is set is strictly necessary for the site to function.
            </p>

            <h2>Your rights</h2>
            <p>
              Depending on where you live, you may have the right to access,
              correct, delete or export the information we hold about you, to
              withdraw consent, and to object to certain processing. Email{" "}
              <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a> and
              we will respond within 30 days.
            </p>

            <h2>Security</h2>
            <p>
              The site is served over HTTPS. Form submissions are validated on
              the server, API credentials are held in server-side environment
              variables and are never exposed to the browser. No system is
              perfectly secure, but we do not collect more than we need, which
              is the most effective protection available.
            </p>

            <h2>Children</h2>
            <p>
              This site is aimed at businesses and is not directed at children.
              We do not knowingly collect information from anyone under 18.
            </p>

            <h2>Changes</h2>
            <p>
              If this policy changes materially we will update the date at the
              top of this page. Continuing to use the site after a change means
              you accept the revised policy.
            </p>
          </Prose>
        </Container>
      </section>
    </>
  );
}
