import type { Metadata } from "next";
import { faqs } from "@/data/faqs";
import { faqSchema } from "@/lib/structured-data";
import { JsonLd } from "@/components/shared/json-ld";
import { Hero } from "@/components/home/hero";
import { ServiceStrip } from "@/components/home/service-strip";
import { Services } from "@/components/home/services";
import { WhyUs } from "@/components/home/why-us";
import { Portfolio } from "@/components/home/portfolio";
import { Process } from "@/components/home/process";
import { Testimonials } from "@/components/home/testimonials";
import { Faq } from "@/components/home/faq";
import { Cta } from "@/components/home/cta";

const homepageFaqs = faqs.slice(0, 8);

export const metadata: Metadata = {
  title: "Web Does It. | Web Development & Digital Solutions",
  description:
    "We design and develop websites, web applications, SaaS products, CRM systems and custom digital solutions for businesses of all sizes — from startups to enterprises.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={faqSchema(homepageFaqs)} />
      <Hero />
      <ServiceStrip />
      <Services />
      <WhyUs />
      <Portfolio />
      <Process />
      <Testimonials />
      <Faq items={homepageFaqs} />
      <Cta />
    </>
  );
}
