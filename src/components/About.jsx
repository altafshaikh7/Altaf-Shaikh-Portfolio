import {
  ArrowUpRight,
  GraduationCap,
  MapPin,
  UsersRound,
} from "lucide-react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import aboutImage from "../assets/about.png";

const EASE = [0.22, 1, 0.36, 1];

const headerVariants = {
  hidden: {},
  visible: {
    transition: {
      delayChildren: 0.04,
      staggerChildren: 0.1,
    },
  },
};

const eyebrowVariants = {
  hidden: { opacity: 0, y: 8 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: EASE },
  },
};

const headingLineVariants = {
  hidden: { y: "110%" },
  visible: {
    y: "0%",
    transition: { duration: 0.72, ease: EASE },
  },
};

const gridVariants = {
  hidden: {},
  visible: {
    transition: {
      delayChildren: 0.08,
      staggerChildren: 0.09,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.62, ease: EASE },
  },
};

const portraitImageVariants = {
  hidden: { opacity: 0, clipPath: "inset(0 0 100% 0)" },
  visible: {
    opacity: 1,
    clipPath: "inset(0 0 0% 0)",
    transition: { duration: 0.78, ease: EASE, delay: 0.08 },
  },
};

const codeLinesVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.075 },
  },
};

const codeLineVariants = {
  hidden: { opacity: 0, y: 5 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.28, ease: EASE },
  },
};

function About() {
  const reduceMotion = useReducedMotion();
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const imageX = useSpring(pointerX, { stiffness: 110, damping: 22 });
  const imageY = useSpring(pointerY, { stiffness: 110, damping: 22 });

  const handlePortraitPointerMove = (event) => {
    if (
      reduceMotion ||
      event.pointerType !== "mouse" ||
      window.innerWidth < 1024
    ) {
      return;
    }

    const bounds = event.currentTarget.getBoundingClientRect();
    pointerX.set(((event.clientX - bounds.left) / bounds.width - 0.5) * 6);
    pointerY.set(((event.clientY - bounds.top) / bounds.height - 0.5) * 6);
  };

  const resetPortraitPointer = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  const revealProps = reduceMotion
    ? { initial: false }
    : {
        initial: "hidden",
        whileInView: "visible",
        viewport: { once: true, amount: 0.16 },
      };

  return (
    <>
      <style>{`
        section#about {
          background-color: var(--portfolio-background) !important;
        }
      `}</style>
      <section
        id="about"
        aria-labelledby="about-title"
        className="w-full bg-[var(--portfolio-background)] px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-28"
      >
        <div className="mx-auto max-w-7xl">
          <motion.header
            variants={headerVariants}
            {...revealProps}
            className="mb-9 sm:mb-11 lg:mb-12"
          >
            <motion.div
              variants={eyebrowVariants}
              className="mb-4 flex items-center gap-3"
            >
              <span className="h-px w-8 bg-[var(--portfolio-accent)]" />
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-[var(--portfolio-text-secondary)] sm:text-sm">
                About Me
              </p>
            </motion.div>

            <h2
              id="about-title"
              className="text-[clamp(2rem,4.2vw,4rem)] font-bold leading-[1.05] tracking-[-0.045em]"
            >
              <span className="block overflow-hidden pb-1">
                <motion.span
                  variants={headingLineVariants}
                  className="block text-[var(--portfolio-text-primary)]"
                >
                  Curious mind.
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-1">
                <motion.span
                  variants={headingLineVariants}
                  className="motion-illuminate block text-[var(--portfolio-accent)]"
                >
                  Engineering mindset.
                </motion.span>
              </span>
            </h2>
          </motion.header>

          <motion.div
            variants={gridVariants}
            {...revealProps}
            className="grid gap-4 md:grid-cols-2 md:gap-5 lg:grid-cols-12"
          >
            <motion.article
              variants={cardVariants}
              whileHover={reduceMotion ? undefined : { y: -3 }}
              transition={{ duration: 0.25, ease: EASE }}
              onPointerMove={handlePortraitPointerMove}
              onPointerLeave={resetPortraitPointer}
              aria-labelledby="about-portrait-title"
              className="relative hidden min-h-[430px] min-w-0 flex-col overflow-hidden rounded-[20px] border border-[var(--portfolio-border)] bg-[var(--portfolio-background-secondary)] p-4 shadow-[0_12px_34px_-28px_rgba(23,60,55,0.35)] transition-shadow duration-300 hover:border-[var(--portfolio-text-secondary)]/35 hover:shadow-[0_18px_38px_-28px_rgba(23,60,55,0.42)] sm:min-h-[490px] sm:p-6 md:col-span-2 lg:col-span-5 lg:row-span-2 lg:min-h-[540px] lg:flex"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-80"
                style={{
                  backgroundImage:
                    "linear-gradient(rgba(83,98,92,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(83,98,92,0.07) 1px, transparent 1px)",
                  backgroundSize: "30px 30px",
                }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-[7%] aspect-square w-[68%] -translate-x-1/2 rounded-full border border-[var(--portfolio-text-secondary)]/15"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-[13%] aspect-square w-[55%] -translate-x-1/2 rounded-full border border-[var(--portfolio-text-secondary)]/10"
              />

              <div className="relative z-10 flex min-h-0 flex-1 items-end justify-center">
                <motion.div
                  variants={portraitImageVariants}
                  style={{ x: imageX, y: imageY }}
                  className="flex h-full w-full items-end justify-center"
                >
                  <img
                    src={aboutImage}
                    alt="Altaf Shaikh sitting in a relaxed pose"
                    className="block max-h-[350px] w-full max-w-[410px] object-contain object-bottom sm:max-h-[415px] lg:max-h-[480px]"
                  />
                </motion.div>
              </div>

              <div className="relative z-10 mt-3 flex items-end justify-between gap-3 border-t border-[var(--portfolio-text-secondary)]/20 pt-4">
                <div>
                  <h3
                    id="about-portrait-title"
                    className="text-xl font-semibold tracking-[-0.03em] text-[var(--portfolio-text-primary)] sm:text-2xl"
                  >
                    Altaf Shaikh
                  </h3>
                  <p className="mt-1 text-sm text-[var(--portfolio-text-secondary)]">
                    Full Stack Developer
                  </p>
                </div>
                <span className="hidden rounded-full border border-[var(--portfolio-text-secondary)]/20 bg-white/50 px-3 py-1.5 text-[10px] tracking-wide text-[var(--portfolio-text-secondary)] sm:inline-flex">
                  PROFILE / 01
                </span>
              </div>
            </motion.article>

            <motion.article
              variants={cardVariants}
              whileHover={reduceMotion ? undefined : { y: -3 }}
              transition={{ duration: 0.25, ease: EASE }}
              aria-labelledby="about-intro-title"
              className="min-w-0 rounded-[20px] border border-[var(--portfolio-border)] bg-[var(--portfolio-surface)] p-5 shadow-[0_12px_34px_-30px_rgba(23,60,55,0.3)] transition-all duration-300 hover:border-[var(--portfolio-text-secondary)]/35 hover:shadow-[0_18px_38px_-28px_rgba(23,60,55,0.38)] sm:p-7 md:col-span-2 lg:col-span-7"
            >
              <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[var(--portfolio-text-muted)]">
                Who I am
              </p>
              <h3
                id="about-intro-title"
                className="mt-3 text-2xl font-semibold leading-tight tracking-[-0.035em] text-[var(--portfolio-text-primary)] sm:text-[28px]"
              >
                Building software with purpose.
              </h3>
              <div className="mt-4 max-w-3xl space-y-3 text-[15px] leading-[1.7] text-[var(--portfolio-text-secondary)] sm:text-base">
                <p>
                  I&apos;m Altaf Shaikh, a final-year Computer Science and
                  Engineering student focused on full-stack development and
                  artificial intelligence.
                </p>
                <p>
                  I enjoy building responsive web applications, real-time
                  systems, and AI-enabled solutions that address practical
                  challenges. My approach combines thoughtful design, clean code,
                  and continuous learning to create meaningful digital
                  experiences.
                </p>
                <p>
                  Beyond development, I actively participate in hackathons and
                  technology communities to collaborate, explore new ideas, and
                  strengthen my engineering skills.
                </p>
              </div>
            </motion.article>

            <motion.article
              variants={cardVariants}
              whileHover={reduceMotion ? undefined : { y: -3 }}
              transition={{ duration: 0.25, ease: EASE }}
              aria-labelledby="about-education-title"
              className="relative min-w-0 overflow-hidden rounded-[20px] border border-[var(--portfolio-accent)] bg-[var(--portfolio-accent)] p-5 text-white shadow-[0_14px_36px_-28px_rgba(23,60,55,0.48)] transition-shadow duration-300 hover:shadow-[0_20px_40px_-27px_rgba(23,60,55,0.55)] sm:p-7 md:col-span-2 lg:col-span-7"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-10 -top-14 h-44 w-44 rounded-full border border-white/10"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-3 -top-7 h-32 w-32 rounded-full border border-white/10"
              />

              <div className="relative z-10 flex items-start justify-between gap-4">
                <div>
                  <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-white/70">
                    Education
                  </p>
                  <h3
                    id="about-education-title"
                    className="mt-3 max-w-xl text-xl font-semibold leading-snug tracking-[-0.025em] text-white sm:text-2xl"
                  >
                    B.Tech — Computer Science &amp; Engineering
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-white/75 sm:text-[15px]">
                    Sanjeevan Engineering &amp; Technology Institute
                  </p>
                </div>
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/10 text-[var(--portfolio-background)]">
                  <GraduationCap aria-hidden="true" size={19} strokeWidth={1.7} />
                </span>
              </div>

              <div className="relative z-10 mt-5 grid grid-cols-2 gap-x-4 gap-y-4 border-t border-white/15 pt-4 sm:gap-x-8">
                <div>
                  <p className="text-[10px] font-medium uppercase tracking-[0.14em] text-white/60">
                    Duration
                  </p>
                  <p className="mt-1 text-sm font-medium text-white">
                    2023 – 2027 <span className="text-white/65">(Expected)</span>
                  </p>
                </div>
                <div>
                  <p className="text-[10px] font-medium uppercase tracking-[0.14em] text-white/60">
                    CGPA
                  </p>
                  <p className="mt-1 text-sm font-medium text-white">7.3 / 10</p>
                </div>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Sanjeevan+Engineering+and+Technology+Institute+Panhala+Kolhapur+Maharashtra"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="View Sanjeevan Engineering and Technology Institute in Panhala, Kolhapur, Maharashtra on Google Maps"
                  className="group/location col-span-2 inline-flex w-fit max-w-full items-center gap-2 rounded-md text-sm text-white/80 transition-colors duration-200 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:text-[15px]"
                >
                  <MapPin
                    aria-hidden="true"
                    size={16}
                    className="shrink-0 text-[var(--portfolio-background-secondary)]"
                    strokeWidth={1.8}
                  />
                  <span className="truncate underline decoration-white/30 underline-offset-4 group-hover/location:decoration-white/80">
                    Panhala, Kolhapur, Maharashtra
                  </span>
                  <ArrowUpRight
                    aria-hidden="true"
                    size={14}
                    className="shrink-0 opacity-70 transition-transform duration-200 group-hover/location:-translate-y-0.5 group-hover/location:translate-x-0.5"
                  />
                </a>
              </div>
            </motion.article>

            <motion.article
              variants={cardVariants}
              whileHover={reduceMotion ? undefined : { y: -3 }}
              transition={{ duration: 0.25, ease: EASE }}
              aria-labelledby="about-mindset-title"
              className="min-w-0 rounded-[20px] border border-[var(--portfolio-border)] bg-[var(--portfolio-surface)] p-5 shadow-[0_12px_34px_-30px_rgba(23,60,55,0.3)] transition-all duration-300 hover:border-[var(--portfolio-text-secondary)]/35 hover:shadow-[0_18px_38px_-28px_rgba(23,60,55,0.38)] sm:p-6 md:col-span-1 lg:col-span-6"
            >
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[var(--portfolio-text-muted)]">
                    My developer mindset
                  </p>
                  <h3
                    id="about-mindset-title"
                    className="mt-2 text-lg font-semibold tracking-[-0.025em] text-[var(--portfolio-text-primary)]"
                  >
                    Learn by building.
                  </h3>
                </div>
                <span className="rounded-full bg-[var(--portfolio-accent-subtle)] px-2.5 py-1 text-[10px] text-[var(--portfolio-text-secondary)]">
                  JS
                </span>
              </div>

              <div className="mt-4 overflow-hidden rounded-xl border border-[var(--portfolio-border)] bg-[var(--portfolio-accent-subtle)]/60">
                <div className="flex items-center gap-2 border-b border-[var(--portfolio-border)]/80 px-3 py-2.5">
                  <span className="h-2 w-2 rounded-full bg-[var(--portfolio-accent)]" />
                  <span className="h-2 w-2 rounded-full bg-[var(--portfolio-status)]" />
                  <span className="h-2 w-2 rounded-full bg-[var(--portfolio-border)]" />
                  <span className="ml-2 text-[11px] text-[var(--portfolio-text-muted)]">
                    mindset.js
                  </span>
                </div>

                <motion.pre
                  variants={codeLinesVariants}
                  className="overflow-hidden px-3 py-3.5 text-[11px] leading-[1.75] text-[var(--portfolio-text-primary)] sm:px-4 sm:text-[13px]"
                >
                  <code className="block whitespace-pre-wrap break-words">
                    <motion.span variants={codeLineVariants} className="block">
                      <span className="text-[var(--portfolio-accent)]">const</span>{" "}
                      <span className="text-[var(--portfolio-text-primary)]">
                        mindset
                      </span>{" "}
                      = {"{"}
                    </motion.span>
                    <motion.span variants={codeLineVariants} className="block">
                      {"  "}
                      <span className="text-[var(--portfolio-text-secondary)]">
                        curiosity
                      </span>
                      :{" "}
                      <span className="text-[var(--portfolio-status)]">true</span>,
                    </motion.span>
                    <motion.span variants={codeLineVariants} className="block">
                      {"  "}
                      <span className="text-[var(--portfolio-text-secondary)]">
                        focus
                      </span>
                      :{" "}
                      <span className="text-[var(--portfolio-accent)]">
                        &quot;Problem solving&quot;
                      </span>
                      ,
                    </motion.span>
                    <motion.span variants={codeLineVariants} className="block">
                      {"  "}
                      <span className="text-[var(--portfolio-text-secondary)]">
                        approach
                      </span>
                      :{" "}
                      <span className="text-[var(--portfolio-accent)]">
                        &quot;Learn. Build. Improve.&quot;
                      </span>
                    </motion.span>
                    <motion.span variants={codeLineVariants} className="block">
                      {"}"};
                    </motion.span>
                  </code>
                </motion.pre>
              </div>
            </motion.article>

            <motion.article
              variants={cardVariants}
              whileHover={reduceMotion ? undefined : { y: -3 }}
              transition={{ duration: 0.25, ease: EASE }}
              aria-labelledby="about-community-title"
              className="min-w-0 rounded-[20px] border border-[var(--portfolio-border)] bg-[var(--portfolio-accent-subtle)] p-5 shadow-[0_12px_34px_-30px_rgba(23,60,55,0.3)] transition-all duration-300 hover:border-[var(--portfolio-text-secondary)]/35 hover:shadow-[0_18px_38px_-28px_rgba(23,60,55,0.38)] sm:p-6 md:col-span-1 lg:col-span-6"
            >
              <div className="flex h-full flex-col">
                <div className="flex items-start justify-between gap-3">
                  <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[var(--portfolio-text-muted)]">
                    Community &amp; learning
                  </p>
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--portfolio-border)]/80 bg-white/70 text-[var(--portfolio-accent)]">
                    <UsersRound aria-hidden="true" size={17} strokeWidth={1.8} />
                  </span>
                </div>
                <div className="mt-3">
                  <h3
                    id="about-community-title"
                    className="text-lg font-semibold leading-snug tracking-[-0.025em] text-[var(--portfolio-accent)] sm:text-xl"
                  >
                    Google Student Ambassador
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[var(--portfolio-text-secondary)]">
                    Team Gemini
                  </p>
                </div>
                <p className="mt-3 text-sm leading-[1.65] text-[var(--portfolio-text-secondary)]">
                  Exploring emerging technologies, connecting with developer
                  communities, and growing through collaboration and continuous
                  learning.
                </p>
                <p className="mt-auto pt-4 text-xs font-medium text-[var(--portfolio-text-muted)]">
                  May 2026 – Nov 2026
                </p>
              </div>
            </motion.article>
          </motion.div>
        </div>
      </section>
    </>
  );
}

export default About;
