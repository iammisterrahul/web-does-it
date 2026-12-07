import type { Metadata } from "next";
import { siteConfig } from "@/data/site";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/shared/page-header";
import { Prose, ReviewNotice } from "@/components/shared/prose";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `The terms that apply when you use the ${siteConfig.legalName} website and when we work together on a project.`,
  alternates: { canonical: "/terms" },
};

const lastUpdated = "14 September 2026";

export default function TermsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Legal"
        title="Terms of Service"
        description={`The terms that apply to this website and to projects we take on. Last updated ${lastUpdated}.`}
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Terms of Service", path: "/terms" },
        ]}
      />

      <section className="py-14 lg:py-20">
        <Container>
          <Prose>
            <ReviewNotice>
              These terms are a working draft. Have them reviewed by a lawyer in
              your jurisdiction and align the payment, IP and liability clauses
              with the contract you actually sign with clients before
              publishing.
            </ReviewNotice>

            <h2>Agreement</h2>
            <p>
              By using <a href={siteConfig.url}>{siteConfig.url}</a> you agree to
              these terms. If you do not agree with them, please do not use the
              site.
            </p>

            <h2>Using this website</h2>
            <p>
              The content here is provided for general information about our
              services. You may not use the site to attempt unauthorised access,
              to interfere with its operation, to scrape it at a volume that
              degrades service for others, or for any unlawful purpose.
            </p>

            <h2>Enquiries are not a contract</h2>
            <p>
              Submitting the contact form starts a conversation. It does not
              create a binding agreement, reserve capacity, or commit either of
              us to a price. Estimates given before discovery are indicative;
              work begins only under a signed proposal or statement of work.
            </p>

            <h2>Project terms</h2>
            <p>
              Each engagement is governed by its own proposal or statement of
              work, which sets out scope, deliverables, milestones, timeline,
              fees and payment schedule. Where a project agreement conflicts
              with these terms, the project agreement takes precedence.
            </p>

            <h3>Scope and changes</h3>
            <p>
              Work outside the agreed scope is quoted separately before it
              begins. We will not do unscoped work and invoice you for it
              afterwards.
            </p>

            <h3>Your responsibilities</h3>
            <p>
              Projects depend on timely access to content, credentials,
              feedback and approvals. Delays in providing them move the timeline
              accordingly.
            </p>

            <h2>Intellectual property</h2>
            <p>
              On final payment, ownership of the project-specific source code,
              designs and content we produce for you transfers to you. We retain
              ownership of our pre-existing tools, libraries and general
              know-how, and grant you a perpetual licence to use them as part of
              your delivered project. Third-party software remains under its own
              licence.
            </p>
            <p>
              Unless you ask us not to, we may describe the project and show
              screenshots of it in our portfolio.
            </p>

            <h2>Payment</h2>
            <p>
              Fees, milestones and payment terms are set out in the project
              agreement. Work may be paused on overdue invoices after written
              notice.
            </p>

            <h2>Warranty and support</h2>
            <p>
              We warrant that delivered work will materially conform to the
              agreed specification. Defects reported within the warranty period
              stated in your project agreement are fixed at no charge.
              Enhancements, new features and changes to third-party services are
              not defects. Ongoing maintenance is available separately.
            </p>

            <h2>Limitation of liability</h2>
            <p>
              To the maximum extent permitted by law, neither party is liable
              for indirect, incidental or consequential losses, including lost
              profits or lost data. Our total liability arising out of a project
              is limited to the fees you paid us for that project. Nothing here
              limits liability that cannot lawfully be limited.
            </p>

            <h2>Third-party services</h2>
            <p>
              Projects often depend on services we do not control — payment
              gateways, hosting, email providers, APIs. We integrate them
              carefully but are not responsible for their availability, pricing
              changes or breaking changes.
            </p>

            <h2>Termination</h2>
            <p>
              Either party may terminate a project on written notice as set out
              in the project agreement. On termination you pay for work
              completed to that point, and we hand over the work produced.
            </p>

            <h2>Governing law</h2>
            <p>
              These terms are governed by the laws of India, and the courts of{" "}
              {siteConfig.address.countryName} have exclusive jurisdiction, unless
              your project agreement says otherwise.
            </p>

            <h2>Contact</h2>
            <p>
              Questions about these terms:{" "}
              <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>.
            </p>
          </Prose>
        </Container>
      </section>
    </>
  );
}
