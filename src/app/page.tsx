"use client";

import { FinalCta } from "@/components/final-cta/final-cta";
import { FAQs } from "@/components/faqs/faqs";
import { Features } from "@/components/features/features";
import { Footer } from "@/components/footer/footer";
import { Hero } from "@/components/hero/hero";
import { HowItWorks } from "@/components/how-it-works/how-it-works";
import { Practices } from "@/components/practices/practices";
import { Problem } from "@/components/problem/problem";
import { Quote } from "@/components/quote/quote";
import { Showcase } from "@/components/showcase/showcase";
import { Testimonials } from "@/components/testimonials/testimonials";
import { useRedirectWarning } from "@/lib/redirect";

export default function Home() {
  useRedirectWarning();

  return (
    <>
      <Hero />
      <Problem />
      <Showcase />
      <HowItWorks />
      <Quote />
      <Features />
      <Practices />
      <Testimonials />
      <FAQs />
      <FinalCta />
      <Footer />
    </>
  );
}
