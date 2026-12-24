// Shared scroll-reveal settings for home page sections.
export const ease = [0.22, 1, 0.36, 1] as const;

export const revealGroup = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
};

export const revealItem = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
};

export const revealViewport = { once: true, margin: "0px 0px -80px 0px" } as const;

// Directional variants for two-column layouts.
export const revealLeft = {
  hidden: { opacity: 0, x: -32 },
  show: { opacity: 1, x: 0, transition: { duration: 0.8, ease } },
};

export const revealRight = {
  hidden: { opacity: 0, x: 32 },
  show: { opacity: 1, x: 0, transition: { duration: 0.8, ease } },
};

export const revealScale = {
  hidden: { opacity: 0, y: 20, scale: 0.96 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.9, ease } },
};

// Section headings: the label settles in, the headline sharpens into focus.
export const revealLabel = {
  hidden: { opacity: 0, scale: 0.9 },
  show: { opacity: 1, scale: 1, transition: { duration: 0.6, ease } },
};

export const revealHeading = {
  hidden: { opacity: 0, y: 18, filter: "blur(10px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.9, ease } },
};

// Larger showcase cards rise into place.
export const revealRise = {
  hidden: { opacity: 0, y: 44, scale: 0.96 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.9, ease } },
};

// Small cards pop in with a soft spring.
export const revealPop = {
  hidden: { opacity: 0, scale: 0.88 },
  show: {
    opacity: 1,
    scale: 1,
    transition: { type: "spring" as const, stiffness: 240, damping: 24 },
  },
};

// Quiet focus-in for text-heavy cards.
export const revealSoft = {
  hidden: { opacity: 0, y: 12, filter: "blur(8px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.8, ease } },
};

// Short sideways slide for stacked rows.
export const revealSlide = {
  hidden: { opacity: 0, x: -20 },
  show: { opacity: 1, x: 0, transition: { duration: 0.6, ease } },
};

// Light line that draws itself across the top of a section.
export const revealLine = {
  hidden: { opacity: 0, scaleX: 0 },
  show: { opacity: 1, scaleX: 1, transition: { duration: 1.2, ease } },
};

// Shared card lift on hover.
export const cardHover = {
  y: -6,
  transition: { type: "spring" as const, stiffness: 300, damping: 24 },
};
