import { createFileRoute } from "@tanstack/react-router";

import { About } from "@/components/home/About";
import { Contact } from "@/components/home/Contact";
import { FinalCta } from "@/components/home/FinalCta";
import { Hero } from "@/components/home/Hero";
import { Portfolio } from "@/components/home/Portfolio";
import { Pricing } from "@/components/home/Pricing";
import { Services } from "@/components/home/Services";
import { Testimonials } from "@/components/home/Testimonials";
import { WhyChoose } from "@/components/home/WhyChoose";

const title = "KrafNifo — Jasa Pembuatan Website untuk Bisnis Anda";
const description =
  "KrafNifo membuat landing page, website bisnis, dan toko online yang rapi, nyaman di HP, dan siap dipakai. Konsultasi awal gratis.";
const keywords =
  "Jasa pembuatan website, Jasa website UMKM, Landing page, Website company profile, Website toko online, Pembuatan website Indonesia";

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
      <About />
      <Services />
      <WhyChoose />
      <Pricing />
      <Portfolio />
      <Testimonials />
      <Contact />
      <FinalCta />
    </>
  );
}
