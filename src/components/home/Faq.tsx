import { useLanguage } from "@/components/site/LanguageProvider";
import { MotionConfig, motion } from "motion/react";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

import { revealGroup, revealSlide, revealViewport } from "./reveal";
import { SectionLine } from "./SectionLine";
import { SectionHeading } from "./SectionHeading";

const faqs = [
  {
    question: "What types of websites does EasyCraft create?",
    answer:
      "We create business websites, e-commerce websites, and landing pages tailored to different business needs.",
  },
  {
    question: "Is the website mobile-friendly?",
    answer:
      "Yes. We prioritize responsive design so your website works smoothly across mobile phones, tablets, and desktop devices.",
  },
  {
    question: "Can I request a custom website design?",
    answer:
      "Absolutely. Each project can be designed around your brand identity, goals, and preferred visual direction.",
  },
  {
    question: "How long does it take to build a website?",
    answer:
      "The timeline depends on the project's scope, features, and content requirements. We will discuss the estimated timeline during the initial consultation.",
  },
  {
    question: "Can I update my website after it is launched?",
    answer:
      "Yes. The available update process depends on the website's technology and the features included in your project.",
  },
  {
    question: "How do I get started with EasyCraft?",
    answer:
      "Simply contact us through the available contact channel. We can discuss your business, requirements, and website goals.",
  },
];

export function Faq() {
  const { t } = useLanguage();
  return (
    <MotionConfig reducedMotion="user">
      <section id="faq" className="relative isolate overflow-x-clip">
        <SectionLine />
        <div className="mx-auto max-w-3xl px-5 py-24 sm:px-8 lg:py-32">
          <SectionHeading label={t("Need to Know More?")} dot="blue">{t("Frequently Asked")}{" "}<span className="text-gradient-brand">{t("Questions.")}</span>
          </SectionHeading>

          <motion.div
            variants={revealGroup}
            initial="hidden"
            whileInView="show"
            viewport={revealViewport}
            className="mt-12 lg:mt-14"
          >
            <Accordion type="single" collapsible className="space-y-3">
              {faqs.map(({ question, answer }, index) => (
                <motion.div key={question} variants={revealSlide}>
                  <AccordionItem
                    value={question}
                    className="rounded-2xl border border-border bg-card/40 px-5 backdrop-blur-xl transition-[border-color,box-shadow] duration-300 hover:border-primary/40 data-[state=open]:border-primary/50 data-[state=open]:shadow-glow sm:px-6"
                  >
                    <AccordionTrigger className="gap-4 py-5 font-display text-base font-semibold hover:no-underline sm:text-lg [&>svg]:size-5 [&[data-state=open]>svg]:text-primary">
                      <span className="flex items-baseline gap-4">
                        <span className="text-sm font-bold tracking-widest text-primary">
                          0{index + 1}
                        </span>
                        {t(question)}
                      </span>
                    </AccordionTrigger>
                    <AccordionContent className="pb-5 pl-10 text-base text-muted-foreground">
                      {t(answer)}
                    </AccordionContent>
                  </AccordionItem>
                </motion.div>
              ))}
            </Accordion>
          </motion.div>
        </div>
      </section>
    </MotionConfig>
  );
}
