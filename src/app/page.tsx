import type { Metadata } from "next";
import { faqs } from "@/data/faqs";
import { faqSchema } from "@/lib/structured-data";
import { JsonLd } from "@/components/shared/json-ld";
import { Hero } from "@/components/home/hero";
import { ServiceStrip } from "@/components/home/service-strip";
import { Services } from "@/components/home/services";
import { StarterOffer } from "@/components/home/starter-offer";
import { Estimator } from "@/components/home/estimator";
import { WhyUs } from "@/components/home/why-us";
import { Portfolio } from "@/components/home/portfolio";
import { Process } from "@/components/home/process";
import { Testimonials } from "@/components/home/testimonials";
import { Faq } from "@/components/home/faq";
import { Cta } from "@/components/home/cta";

const homepageFaqs = faqs.slice(0, 8);

export const metadata: Metadata = {
  title: "Web Does It. | Business Websites & Web Development, Kerala",
  description:
    "Fast, mobile-ready business websites from ₹24,999, live in 14 days — plus web apps, CRMs and dashboards for growing businesses in Kerala, the Gulf and beyond.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={faqSchema(homepageFaqs)} />
      <Hero />
      <ServiceStrip />
      <StarterOffer />
      <Services />
      <WhyUs />
      <Portfolio />
      <Estimator />
      <Process />
      <Testimonials />
      <Faq items={homepageFaqs} />
      <Cta />
    </>
  );
}
