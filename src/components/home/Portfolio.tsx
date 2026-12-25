import { ArrowUpRight, ChevronLeft, ChevronRight, X } from "lucide-react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";

import { SpotlightCard } from "@/components/ui-fx/SpotlightCard";
import { portfolioProjects, type PortfolioProject } from "@/config/portfolio";
import { cn } from "@/lib/utils";

import { ease, revealGroup, revealRise, revealViewport } from "./reveal";
import { SectionHeading } from "./SectionHeading";

// Gambar asli ditemukan saat build. Jika belum ada, tampil kartu netral (bukan gambar lain).
function SlideImage({
  src,
  alt,
  name,
  index,
  className,
}: {
  src: string | null;
  alt: string;
  name: string;
  index: number;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);
  if (src && !failed) {
    return (
      <img
        src={src}
        alt={alt}
        decoding="async"
        draggable={false}
        onError={() => setFailed(true)}
        className={cn("size-full object-cover object-top", className)}
      />
    );
  }
  return (
    <div
      role="img"
      aria-label={`Screenshot ${name} slide ${index + 1} belum tersedia`}
      className={cn(
        "flex size-full flex-col items-center justify-center gap-2 bg-linear-to-br from-white/6 to-white/2 px-4 text-center",
        className,
      )}
    >
      <span className="text-lg font-medium sm:text-2xl">{name}</span>
      <span className="text-xs text-muted-foreground">Slide {index + 1} dari 3</span>
    </div>
  );
}

function ProjectCard({
  project,
  onOpen,
}: {
  project: PortfolioProject;
  onOpen: (el: HTMLButtonElement) => void;
}) {
  return (
    <motion.li
      variants={revealRise}
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 300, damping: 24 }}
    >
      <SpotlightCard className="h-full">
        <button
          type="button"
          onClick={(e) => onOpen(e.currentTarget)}
          aria-haspopup="dialog"
          aria-label={`Buka detail proyek ${project.name}`}
          className="group flex h-full w-full flex-col text-left focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
        >
          <div className="relative aspect-[21/10] overflow-hidden border-b border-white/10 bg-black/40">
            <SlideImage
              src={project.slides[0].src}
              alt={project.slides[0].alt}
              name={project.name}
              index={0}
              className="transition-transform duration-700 group-hover:scale-[1.04]"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent"
            />
          </div>
          <div className="flex flex-1 flex-col p-5 sm:p-6">
            <p className="text-xs font-medium text-brand-orange">{project.category}</p>
            <h3 className="mt-2 text-xl font-medium sm:text-2xl">{project.name}</h3>
            <p className="mt-2 line-clamp-3 text-sm text-muted-foreground">{project.description}</p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-foreground">
              Lihat Proyek
              <ArrowUpRight
                aria-hidden
                className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </span>
          </div>
        </button>
      </SpotlightCard>
    </motion.li>
  );
}

function ProjectDetail({ project, onClose }: { project: PortfolioProject; onClose: () => void }) {
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState(1);
  const closeRef = useRef<HTMLButtonElement>(null);
  const total = project.slides.length;

  const go = useCallback(
    (next: number) => {
      setDir(next > index || (index === total - 1 && next === 0) ? 1 : -1);
      setIndex((next + total) % total);
    },
    [index, total],
  );

  useEffect(() => {
    closeRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") go(index + 1);
      if (e.key === "ArrowLeft") go(index - 1);
      if (e.key === "Tab") {
        const root = document.getElementById("project-dialog");
        const items = root?.querySelectorAll<HTMLElement>("a[href],button:not([disabled])");
        if (!items || !items.length) return;
        const first = items[0]!;
        const last = items[items.length - 1]!;
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, index, onClose]);

  const touchX = useRef<number | null>(null);

  // Muat slide lain lebih awal agar perpindahan terasa mulus.
  useEffect(() => {
    for (const slide of project.slides) {
      if (slide.src) new Image().src = slide.src;
    }
  }, [project]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="fixed inset-0 z-[70] flex items-end justify-center bg-black/85 p-0 backdrop-blur-sm sm:items-center sm:p-6"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <motion.div
        id="project-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-dialog-title"
        initial={{ opacity: 0, y: 40, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 30, scale: 0.97 }}
        transition={{ duration: 0.4, ease }}
        className="glass relative flex max-h-[100dvh] w-full max-w-5xl flex-col overflow-y-auto rounded-t-3xl bg-background/90 sm:max-h-[92dvh] sm:rounded-3xl lg:flex-row lg:overflow-hidden"
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Tutup detail proyek"
          className="absolute right-3 top-3 z-20 inline-flex size-11 items-center justify-center rounded-full border border-white/15 bg-black/60 text-foreground backdrop-blur transition-colors hover:bg-white/15 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
        >
          <X aria-hidden className="size-5" />
        </button>

        <div className="relative shrink-0 lg:w-[62%]">
          <div
            className="relative aspect-[21/10] w-full touch-pan-y overflow-hidden bg-black/50 lg:aspect-auto lg:h-full lg:min-h-[28rem]"
            onTouchStart={(e) => (touchX.current = e.touches[0]?.clientX ?? null)}
            onTouchEnd={(e) => {
              if (touchX.current === null) return;
              const dx = (e.changedTouches[0]?.clientX ?? touchX.current) - touchX.current;
              if (Math.abs(dx) > 50) go(index + (dx < 0 ? 1 : -1));
              touchX.current = null;
            }}
          >
            <AnimatePresence initial={false} custom={dir} mode="popLayout">
              <motion.div
                key={index}
                custom={dir}
                variants={{
                  enter: (d: number) => ({ opacity: 0, x: d * 60, scale: 1.03 }),
                  center: { opacity: 1, x: 0, scale: 1 },
                  exit: (d: number) => ({ opacity: 0, x: d * -60, scale: 0.98 }),
                }}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.45, ease }}
                className="absolute inset-0"
                role="group"
                aria-roledescription="slide"
                aria-label={`Slide ${index + 1} dari ${total}`}
              >
                <SlideImage
                  src={project.slides[index]!.src}
                  alt={project.slides[index]!.alt}
                  name={project.name}
                  index={index}
                  className="object-contain object-center"
                />
              </motion.div>
            </AnimatePresence>

            <button
              type="button"
              onClick={() => go(index - 1)}
              aria-label="Slide sebelumnya"
              className="absolute left-3 top-1/2 z-10 inline-flex size-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-black/60 backdrop-blur transition-colors hover:bg-white/20 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
            >
              <ChevronLeft aria-hidden className="size-5" />
            </button>
            <button
              type="button"
              onClick={() => go(index + 1)}
              aria-label="Slide berikutnya"
              className="absolute right-3 top-1/2 z-10 inline-flex size-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-black/60 backdrop-blur transition-colors hover:bg-white/20 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
            >
              <ChevronRight aria-hidden className="size-5" />
            </button>
          </div>

          <div
            role="tablist"
            aria-label="Pilih slide"
            className="flex items-center justify-center gap-1 bg-black/40 py-2"
          >
            {project.slides.map((_, i) => (
              <button
                key={i}
                type="button"
                role="tab"
                aria-selected={i === index}
                aria-label={`Ke slide ${i + 1}`}
                onClick={() => go(i)}
                className="group/dot inline-flex size-9 items-center justify-center focus-visible:outline-hidden"
              >
                <span
                  className={cn(
                    "block h-2 rounded-full transition-all duration-300 group-focus-visible/dot:ring-2 group-focus-visible/dot:ring-ring",
                    i === index
                      ? "w-7 bg-linear-to-r from-brand-orange to-brand-pink"
                      : "w-2 bg-white/30 group-hover/dot:bg-white/60",
                  )}
                />
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-1 flex-col justify-center p-6 sm:p-8 lg:overflow-y-auto">
          <p className="text-xs font-medium text-brand-orange">{project.category}</p>
          <h3 id="project-dialog-title" className="mt-2 text-3xl font-medium">
            {project.name}
          </h3>
          <p className="mt-4 text-sm text-muted-foreground sm:text-base">{project.description}</p>
          <p className="mt-4 text-xs text-subtle-foreground" aria-live="polite">
            Slide {index + 1} dari {total}
          </p>
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-sheen group relative mt-7 inline-flex min-h-12 items-center justify-center gap-2 overflow-hidden rounded-full bg-white px-7 text-sm font-semibold text-black ring-4 ring-white/15 transition-transform duration-300 hover:-translate-y-0.5 focus-visible:outline-hidden focus-visible:ring-ring"
          >
            Preview Website
            <ArrowUpRight
              aria-hidden
              className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function Portfolio() {
  const [active, setActive] = useState<PortfolioProject | null>(null);
  const opener = useRef<HTMLElement | null>(null);

  const close = useCallback(() => {
    setActive(null);
    opener.current?.focus();
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <section id="portfolio" className="relative isolate">
        <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
          <SectionHeading
            label="Portofolio"
            title="Empat proyek yang sudah kami kerjakan"
            gradientFrom={2}
            text="Klik kartu untuk melihat detail, lalu buka websitenya langsung."
          />
          <motion.ul
            variants={revealGroup}
            initial="hidden"
            whileInView="show"
            viewport={revealViewport}
            className="mt-14 grid gap-5 sm:grid-cols-2 lg:gap-6"
          >
            {portfolioProjects.map((p) => (
              <ProjectCard
                key={p.id}
                project={p}
                onOpen={(el) => {
                  opener.current = el;
                  setActive(p);
                }}
              />
            ))}
          </motion.ul>
        </div>
      </section>
      <AnimatePresence>
        {active ? <ProjectDetail key={active.id} project={active} onClose={close} /> : null}
      </AnimatePresence>
    </MotionConfig>
  );
}
