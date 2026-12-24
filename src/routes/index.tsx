import { createFileRoute } from "@tanstack/react-router";

import { Benefits } from "@/components/home/Benefits";
import { Bonus } from "@/components/home/Bonus";
import { Faq } from "@/components/home/Faq";
import { Features } from "@/components/home/Features";
import { FinalCta } from "@/components/home/FinalCta";
import { FounderNote } from "@/components/home/FounderNote";
import { Hero } from "@/components/home/Hero";
import { Portfolio } from "@/components/home/Portfolio";
import { Pricing } from "@/components/home/Pricing";
import { Services } from "@/components/home/Services";
import { Testimonials } from "@/components/home/Testimonials";
import { WhyWebsite } from "@/components/home/WhyWebsite";

const title = "EasyCraft — Professional Website Development for Your Business";
const description =
  "EasyCraft helps businesses build a professional digital presence through modern landing pages, company profile websites, and e-commerce solutions.";
const keywords =
  "Jasa pembuatan website, Jasa website UMKM, Landing page, Website company profile, Website e-commerce, Website development Indonesia";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { name: "keywords", content: keywords },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <Hero />
      <WhyWebsite />
      <Services />
      <Pricing />
      <Features />
      <Benefits />
      <Portfolio />
      <Testimonials />
      <Bonus />
      <FounderNote />
      <FinalCta />
      <Faq />
    </>
  );
}
