import { useLanguage } from "@/components/site/LanguageProvider";
import { MessagesSquare, MonitorSmartphone, Rocket, Search } from "lucide-react";
import { MotionConfig, motion } from "motion/react";

import { cardHover, revealGroup, revealPop, revealViewport } from "./reveal";
import { SectionLine } from "./SectionLine";
import { SectionHeading } from "./SectionHeading";

const bonuses = [
  {
    icon: MessagesSquare,
    title: "Free Initial Consultation",
    description: "Discuss your business needs and website direction before starting.",
  },
  {
    icon: Search,
    title: "Basic SEO Setup",
    description:
      "Essential on-page SEO foundations to help search engines understand your website.",
  },
  {
    icon: MonitorSmartphone,
    title: "Responsive Optimization",
    description: "A consistent browsing experience across mobile, tablet, and desktop.",
  },
  {
    icon: Rocket,
    title: "Website Launch Assistance",
    description: "Support during the process of getting your website ready to go live.",
  },
];

const card = {
  ...revealPop,
  hover: { ...cardHover, y: -4 },
};

export function Bonus() {
  const { t } = useLanguage();
  return (
    <MotionConfig reducedMotion="user">
      <section id="bonus" className="relative isolate overflow-x-clip">
        <SectionLine />
        <div
          aria-hidden
          className="pointer-events-none absolute -left-20 top-24 -z-10 size-96 rounded-full bg-primary/10 blur-3xl md:orb-drift"
        />
        <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8 lg:py-32">
          <SectionHeading
            label={t("Extra Value")}
            text={t("Every project comes with thoughtful extras to help your business start its digital journey with confidence.")}
          >{t("A Little More to Make")}{" "}<span className="text-gradient-brand">{t("Your Launch Easier.")}</span>
          </SectionHeading>

          <motion.ul
            variants={revealGroup}
            initial="hidden"
            whileInView="show"
            viewport={revealViewport}
            className="mt-14 grid gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4 lg:gap-6"
          >
            {bonuses.map(({ icon: Icon, title, description }) => (
              <motion.li
                key={title}
                variants={card}
                whileHover="hover"
                className="group rounded-3xl border border-border bg-card/40 p-6 backdrop-blur-xl transition-[border-color,box-shadow] duration-500 hover:border-primary/50 hover:shadow-depth"
              >
                <span className="flex size-11 items-center justify-center rounded-2xl border border-border bg-linear-to-br from-primary/20 to-brand-blue/20 text-primary transition-[scale,rotate,border-color,box-shadow] duration-500 ease-out group-hover:border-primary/50 group-hover:shadow-glow motion-safe:group-hover:-rotate-6 motion-safe:group-hover:scale-110">
                  <Icon aria-hidden className="size-5" strokeWidth={1.5} />
                </span>
                <h3 className="mt-5 text-lg font-bold">{t(title)}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{t(description)}</p>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </section>
    </MotionConfig>
  );
}
