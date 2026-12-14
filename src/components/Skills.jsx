import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useVelocity,
} from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const skillCategories = [
  {
    id: "frontend",
    name: "Frontend",
    title: "Interfaces with intention.",
    description:
      "Building responsive, accessible interfaces with a focus on clarity, performance, and detail.",
    skills: [
      { name: "React.js", logo: "react" },
      { name: "Next.js", logo: "nextjs" },
      { name: "JavaScript", logo: "javascript" },
      { name: "TypeScript", logo: "typescript" },
      { name: "HTML5", logo: "html5" },
      { name: "CSS3", logo: "css3" },
      { name: "Tailwind CSS", logo: "tailwindcss" },
      { name: "Bootstrap", logo: "bootstrap" },
      { name: "Vite", logo: "vite" },
    ],
  },
  {
    id: "backend",
    name: "Backend & APIs",
    title: "Reliable systems, end to end.",
    description:
      "Connecting polished products to dependable services, APIs, and real-time application logic.",
    skills: [
      { name: "Node.js", logo: "nodejs" },
      { name: "Express.js", logo: "express" },
      { name: "Python", logo: "python" },
      { name: "FastAPI", logo: "fastapi" },
      { name: "REST APIs" },
      { name: "Socket.IO", logo: "socketio" },
    ],
  },
  {
    id: "ai",
    name: "AI & Machine Learning",
    title: "Practical intelligence, thoughtfully applied.",
    description:
      "Exploring modern machine-learning tools and using them to build useful, human-centered experiences.",
    skills: [
      { name: "TensorFlow", logo: "tensorflow" },
      { name: "PyTorch", logo: "pytorch" },
      { name: "Hugging Face", logo: "huggingface" },
      { name: "LangChain" },
      { name: "NumPy", logo: "numpy" },
      { name: "Pandas", logo: "pandas" },
    ],
  },
  {
    id: "data",
    name: "Data & Storage",
    title: "Structured data. Useful outcomes.",
    description:
      "Working with relational, document, and managed data services to keep application information useful and dependable.",
    skills: [
      { name: "MongoDB", logo: "mongodb" },
      { name: "PostgreSQL", logo: "postgresql" },
      { name: "Supabase", logo: "supabase" },
      { name: "SQL" },
      { name: "Amazon S3" },
    ],
  },
  {
    id: "realtime",
    name: "Real-time Systems",
    title: "Experiences that move together.",
    description:
      "Exploring low-latency communication and collaborative state for responsive multi-user applications.",
    skills: [{ name: "WebRTC" }, { name: "Yjs" }],
  },
  {
    id: "cloud",
    name: "Cloud & Deployment",
    title: "From local build to live product.",
    description:
      "Shipping and operating applications with cloud infrastructure, containers, and modern deployment platforms.",
    skills: [
      { name: "Amazon Web Services", logo: "amazonwebservices" },
      { name: "Amazon S3" },
      { name: "Docker", logo: "docker" },
      { name: "Vercel", logo: "vercel" },
    ],
  },
  {
    id: "tools",
    name: "Developer Tools",
    title: "A considered engineering workflow.",
    description:
      "Using proven tools for version control, testing, interface design, and everyday problem solving.",
    skills: [
      { name: "Git", logo: "git" },
      { name: "GitHub", logo: "github" },
      { name: "pytest", logo: "pytest" },
      { name: "Figma", logo: "figma" },
      { name: "Data Structures & Algorithms" },
    ],
  },
];

const marqueeLogos = Array.from(
  new Map(
    skillCategories
      .flatMap((category) => category.skills)
      .filter((skill) => skill.logo)
      .map((skill) => [skill.logo, skill]),
  ).values(),
);

const drawPath = (reducedMotion, delay = 0) =>
  reducedMotion
    ? {}
    : {
        initial: { opacity: 0, pathLength: 0 },
        animate: { opacity: 1, pathLength: 1 },
        transition: { duration: 0.8, delay, ease: "easeOut" },
      };

function CategoryIllustration({ category, reducedMotion }) {
  const nodeAnimation = (delay = 0) =>
    reducedMotion
      ? {}
      : {
          initial: { opacity: 0, scale: 0.65 },
          animate: { opacity: 1, scale: 1 },
          transition: { duration: 0.45, delay, ease: "easeOut" },
        };

  return (
    <svg
      className="engineering-illustration"
      viewBox="0 0 320 220"
      role="img"
      aria-label={`${category.name} illustration`}
      fill="none"
    >
      <rect
        x="16"
        y="16"
        width="288"
        height="188"
        rx="18"
        fill="#E8EEE8"
      />
      {category.id === "frontend" && (
        <g>
          <rect
            x="65"
            y="43"
            width="190"
            height="134"
            rx="12"
            fill="#FFFFFF"
            stroke="#D5D8D1"
            strokeWidth="2"
          />
          <path
            d="M66 70H254"
            stroke="#D5D8D1"
            strokeWidth="2"
          />
          <circle cx="82" cy="57" r="4" fill="#3E8C70" />
          <circle cx="96" cy="57" r="4" fill="#DAE3DB" />
          <circle cx="110" cy="57" r="4" fill="#DAE3DB" />
          <motion.rect
            x="84"
            y="89"
            width="72"
            height="69"
            rx="8"
            fill="#DAE3DB"
            {...nodeAnimation(0.1)}
          />
          <motion.path
            d="M171 92H231M171 106H222M171 120H232"
            stroke="#173C37"
            strokeWidth="5"
            strokeLinecap="round"
            {...drawPath(reducedMotion, 0.2)}
          />
          <motion.path
            d="M171 145H209"
            stroke="#3E8C70"
            strokeWidth="8"
            strokeLinecap="round"
            {...drawPath(reducedMotion, 0.35)}
          />
        </g>
      )}
      {category.id === "backend" && (
        <g>
          {[0, 1, 2].map((index) => (
            <motion.g
              key={index}
              {...nodeAnimation(index * 0.12)}
            >
              <rect
                x="78"
                y={51 + index * 45}
                width="164"
                height="34"
                rx="8"
                fill="#FFFFFF"
                stroke="#D5D8D1"
                strokeWidth="2"
              />
              <circle
                cx="99"
                cy={68 + index * 45}
                r="5"
                fill="#3E8C70"
              />
              <path
                d={`M116 ${68 + index * 45}H203`}
                stroke="#173C37"
                strokeWidth="5"
                strokeLinecap="round"
              />
              <circle
                cx="222"
                cy={68 + index * 45}
                r="4"
                fill="#DAE3DB"
              />
            </motion.g>
          ))}
          <motion.path
            d="M160 35V50M160 170V185"
            stroke="#3E8C70"
            strokeWidth="3"
            strokeLinecap="round"
            {...drawPath(reducedMotion, 0.2)}
          />
        </g>
      )}
      {category.id === "ai" && (
        <g>
          <motion.path
            d="M91 76L146 111L218 68M91 76L112 151L185 153L218 68M146 111L185 153"
            stroke="#9CB3A5"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            {...drawPath(reducedMotion, 0.1)}
          />
          {[
            [91, 76],
            [146, 111],
            [218, 68],
            [112, 151],
            [185, 153],
          ].map(([cx, cy], index) => (
            <motion.circle
              key={`${cx}-${cy}`}
              cx={cx}
              cy={cy}
              r={index === 1 ? 14 : 11}
              fill={index === 1 ? "#173C37" : "#3E8C70"}
              stroke="#FFFFFF"
              strokeWidth="4"
              {...nodeAnimation(index * 0.1)}
            />
          ))}
          <motion.circle
            cx="146"
            cy="111"
            r="4"
            fill="#FFFFFF"
            {...nodeAnimation(0.25)}
          />
        </g>
      )}
      {category.id === "data" && (
        <g>
          {[0, 1, 2].map((index) => (
            <motion.g
              key={index}
              {...nodeAnimation(index * 0.13)}
            >
              <path
                d={`M${89 + index * 70} ${75 - index * 8}C${89 + index * 70} ${65 - index * 8} ${139 + index * 70} ${65 - index * 8} ${139 + index * 70} ${75 - index * 8}V${137 - index * 8}C${139 + index * 70} ${147 - index * 8} ${89 + index * 70} ${147 - index * 8} ${89 + index * 70} ${137 - index * 8}V${75 - index * 8}Z`}
                fill={index === 1 ? "#173C37" : "#FFFFFF"}
                stroke={index === 1 ? "#173C37" : "#3E8C70"}
                strokeWidth="3"
              />
              <ellipse
                cx={114 + index * 70}
                cy={75 - index * 8}
                rx="25"
                ry="8"
                fill={index === 1 ? "#3E8C70" : "#DAE3DB"}
                stroke={index === 1 ? "#173C37" : "#3E8C70"}
                strokeWidth="3"
              />
            </motion.g>
          ))}
        </g>
      )}
      {category.id === "realtime" && (
        <g>
          <motion.path
            d="M81 111H115L130 82L151 145L171 99L185 111H239"
            stroke="#173C37"
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
            {...drawPath(reducedMotion, 0.1)}
          />
          <motion.path
            d="M89 64L147 111L222 63M89 159L147 111L222 160"
            stroke="#9CB3A5"
            strokeWidth="2"
            strokeDasharray="5 7"
            {...drawPath(reducedMotion, 0.25)}
          />
          {[
            [89, 64],
            [222, 63],
            [89, 159],
            [222, 160],
          ].map(([cx, cy], index) => (
            <motion.circle
              key={`${cx}-${cy}`}
              cx={cx}
              cy={cy}
              r="9"
              fill="#3E8C70"
              stroke="#FFFFFF"
              strokeWidth="4"
              {...nodeAnimation(index * 0.08)}
            />
          ))}
          <motion.circle
            cx="147"
            cy="111"
            r="13"
            fill="#173C37"
            stroke="#FFFFFF"
            strokeWidth="4"
            {...nodeAnimation(0.18)}
          />
        </g>
      )}
      {category.id === "cloud" && (
        <g>
          <motion.path
            d="M112 140H211C229 140 241 128 241 113C241 98 229 87 213 87C210 65 192 50 170 50C150 50 134 63 129 82C112 78 97 91 97 108C97 126 102 140 112 140Z"
            fill="#FFFFFF"
            stroke="#173C37"
            strokeWidth="4"
            strokeLinejoin="round"
            {...drawPath(reducedMotion, 0.1)}
          />
          <motion.path
            d="M160 94V146M141 127L160 146L179 127"
            stroke="#3E8C70"
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
            {...drawPath(reducedMotion, 0.28)}
          />
          <motion.path
            d="M122 163H198"
            stroke="#9CB3A5"
            strokeWidth="5"
            strokeLinecap="round"
            {...drawPath(reducedMotion, 0.4)}
          />
        </g>
      )}
      {category.id === "tools" && (
        <g>
          <motion.path
            d="M105 67L160 111L217 67M105 153L160 111L217 153"
            stroke="#9CB3A5"
            strokeWidth="3"
            strokeLinecap="round"
            {...drawPath(reducedMotion, 0.1)}
          />
          {[
            [105, 67],
            [217, 67],
            [105, 153],
            [217, 153],
          ].map(([cx, cy], index) => (
            <motion.rect
              key={`${cx}-${cy}`}
              x={cx - 14}
              y={cy - 14}
              width="28"
              height="28"
              rx="8"
              fill={index === 1 ? "#173C37" : "#FFFFFF"}
              stroke="#3E8C70"
              strokeWidth="3"
              {...nodeAnimation(index * 0.1)}
            />
          ))}
          <motion.circle
            cx="160"
            cy="111"
            r="22"
            fill="#3E8C70"
            stroke="#FFFFFF"
            strokeWidth="5"
            {...nodeAnimation(0.18)}
          />
          <motion.path
            d="M151 111L157 117L169 104"
            stroke="#FFFFFF"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
            {...drawPath(reducedMotion, 0.4)}
          />
        </g>
      )}
    </svg>
  );
}

function Skills() {
  const [activeCategory, setActiveCategory] = useState(
    skillCategories[0].id,
  );
  const tabRefs = useRef([]);
  const marqueeRef = useRef(null);
  const trackRef = useRef(null);
  const loopWidth = useRef(0);
  const pointerInsideMarquee = useRef(false);
  const marqueeX = useMotionValue(0);
  const reducedMotion = useReducedMotion();
  const isInView = useInView(marqueeRef, { margin: "80px 0px" });
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const category =
    skillCategories.find((item) => item.id === activeCategory) ??
    skillCategories[0];
  const shouldAnimate = !reducedMotion && isInView;

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return undefined;

    const measure = () => {
      const firstSet = track.firstElementChild;
      if (firstSet) {
        loopWidth.current = firstSet.getBoundingClientRect().width;
      }
    };

    measure();
    const resizeObserver = new ResizeObserver(measure);
    resizeObserver.observe(track);

    return () => resizeObserver.disconnect();
  }, []);

  useAnimationFrame((_, delta) => {
    if (
      !shouldAnimate ||
      pointerInsideMarquee.current ||
      loopWidth.current === 0
    ) {
      return;
    }

    const velocityBoost = Math.min(
      Math.abs(scrollVelocity.getVelocity()) * 0.06,
      120,
    );
    const nextX =
      marqueeX.get() - ((42 + velocityBoost) * delta) / 1000;
    marqueeX.set(nextX <= -loopWidth.current ? nextX + loopWidth.current : nextX);
  });

  const handleTabKeyDown = (event, index) => {
    let nextIndex;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      nextIndex = (index + 1) % skillCategories.length;
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      nextIndex =
        (index - 1 + skillCategories.length) % skillCategories.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = skillCategories.length - 1;
    } else {
      return;
    }

    event.preventDefault();
    setActiveCategory(skillCategories[nextIndex].id);
    tabRefs.current[nextIndex]?.focus();
  };

  return (
    <section
      className="engineering-gallery"
      id="skills"
      aria-labelledby="engineering-gallery-title"
    >
      <div className="engineering-container">
        <header className="engineering-heading">
          <p className="engineering-eyebrow">
            <span aria-hidden="true" />
            Skills / Engineering Gallery
          </p>
          <div className="engineering-heading-row">
            <h2 id="engineering-gallery-title">
              A considered
              <br />
              <span>technology stack.</span>
            </h2>
            <p className="engineering-intro">
              A growing toolkit for designing, building, and shipping
              thoughtful digital products.
            </p>
          </div>
        </header>

        <div
          className="engineering-marquee"
          ref={marqueeRef}
          aria-label="Technology brand logos"
          onMouseEnter={() => {
            pointerInsideMarquee.current = true;
          }}
          onMouseLeave={() => {
            pointerInsideMarquee.current = false;
          }}
        >
          <div className="engineering-marquee-window">
            <motion.div
              className="engineering-marquee-track"
              ref={trackRef}
              style={{ x: marqueeX }}
            >
              {[0, 1].map((copy) => (
                <ul
                  className="engineering-marquee-set"
                  key={copy}
                  aria-hidden={copy === 1 ? "true" : undefined}
                >
                  {marqueeLogos.map((skill) => (
                    <li
                      className="engineering-marquee-logo"
                      key={skill.logo}
                    >
                      <img
                        src={`/skills/${skill.logo}.svg`}
                        alt=""
                        width="44"
                        height="44"
                        draggable="false"
                      />
                    </li>
                  ))}
                </ul>
              ))}
            </motion.div>
          </div>
        </div>

        <div className="engineering-gallery-layout">
          <div
            className="engineering-category-list"
            role="tablist"
            aria-label="Technology categories"
            aria-orientation="vertical"
          >
            {skillCategories.map((item, index) => {
              const isSelected = item.id === activeCategory;
              return (
                <button
                  className={`engineering-category-tab${isSelected ? " is-active" : ""}`}
                  id={`skill-tab-${item.id}`}
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls="skill-panel"
                  tabIndex={isSelected ? 0 : -1}
                  ref={(element) => {
                    tabRefs.current[index] = element;
                  }}
                  onClick={() => setActiveCategory(item.id)}
                  onKeyDown={(event) => handleTabKeyDown(event, index)}
                  onPointerMove={(event) => {
                    const rect = event.currentTarget.getBoundingClientRect();
                    const shiftX = (event.clientX - rect.left - rect.width / 2) * 0.035;
                    const shiftY = (event.clientY - rect.top - rect.height / 2) * 0.035;
                    event.currentTarget.style.setProperty(
                      "--arrow-shift-x",
                      `${shiftX}px`,
                    );
                    event.currentTarget.style.setProperty(
                      "--arrow-shift-y",
                      `${shiftY}px`,
                    );
                  }}
                  onPointerLeave={(event) => {
                    event.currentTarget.style.setProperty("--arrow-shift-x", "0px");
                    event.currentTarget.style.setProperty("--arrow-shift-y", "0px");
                  }}
                >
                  <span className="engineering-tab-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="engineering-tab-name">{item.name}</span>
                  <ArrowUpRight
                    className="engineering-tab-arrow"
                    aria-hidden="true"
                    size={17}
                  />
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait" initial={false}>
            <motion.article
              className="engineering-panel"
              id="skill-panel"
              key={category.id}
              role="tabpanel"
              aria-labelledby={`skill-tab-${category.id}`}
              tabIndex={0}
              initial={
                reducedMotion
                  ? false
                  : { opacity: 0, y: 14, clipPath: "inset(5% 0 0 0)" }
              }
              animate={{
                opacity: 1,
                y: 0,
                clipPath: "inset(0% 0 0 0)",
              }}
              exit={
                reducedMotion
                  ? { opacity: 1 }
                  : { opacity: 0, y: -8, clipPath: "inset(0 0 5% 0)" }
              }
              transition={{
                duration: reducedMotion ? 0 : 0.42,
                ease: [0.22, 1, 0.36, 1],
              }}
              onPointerMove={(event) => {
                const rect = event.currentTarget.getBoundingClientRect();
                event.currentTarget.style.setProperty(
                  "--spotlight-x",
                  `${event.clientX - rect.left}px`,
                );
                event.currentTarget.style.setProperty(
                  "--spotlight-y",
                  `${event.clientY - rect.top}px`,
                );
              }}
            >
              <div className="engineering-panel-top">
                <div className="engineering-panel-copy">
                  <p className="engineering-panel-kicker">
                    Capability / {String(skillCategories.indexOf(category) + 1).padStart(2, "0")}
                  </p>
                  <h3>{category.title}</h3>
                  <p className="engineering-panel-description">
                    {category.description}
                  </p>
                </div>
                <div className="engineering-illustration-wrap" aria-hidden="true">
                  <CategoryIllustration
                    category={category}
                    reducedMotion={Boolean(reducedMotion)}
                  />
                </div>
              </div>

              <div className="engineering-panel-bottom">
                <div className="engineering-skill-heading">
                  <span>Selected technologies</span>
                  <span>{String(category.skills.length).padStart(2, "0")}</span>
                </div>
                <ul className="engineering-skill-grid">
                  {category.skills.map((skill, index) => (
                    <motion.li
                      className="engineering-skill-item"
                      key={skill.name}
                      initial={
                        reducedMotion ? false : { opacity: 0, y: 8 }
                      }
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: reducedMotion ? 0 : 0.32,
                        delay: reducedMotion ? 0 : index * 0.045,
                      }}
                    >
                      {skill.logo && (
                        <img
                          className="engineering-skill-logo"
                          src={`/skills/${skill.logo}.svg`}
                          alt=""
                          width="28"
                          height="28"
                          loading="lazy"
                        />
                      )}
                      <span>{skill.name}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </motion.article>
          </AnimatePresence>
        </div>

        <p className="engineering-footnote">
          I continuously learn and experiment with new technologies to build
          AI-powered and full-stack applications.
        </p>
      </div>

      <style>{`
        .engineering-gallery {
          --gallery-paper: var(--portfolio-background, #F5F5F0);
          --gallery-surface: var(--portfolio-surface, #FFFFFF);
          --gallery-accent: var(--portfolio-accent, #173C37);
          --gallery-ink: var(--portfolio-text-primary, #171C22);
          --gallery-secondary: var(--portfolio-text-secondary, #53625C);
          --gallery-border: var(--portfolio-border, #D5D8D1);
          --gallery-status: var(--portfolio-status, #3E8C70);
          --gallery-sage: var(--portfolio-background-secondary, #DAE3DB);
          --gallery-subtle: var(--portfolio-accent-subtle, #E8EEE8);
          width: 100%;
          overflow: hidden;
          padding: clamp(76px, 9vw, 124px) clamp(20px, 4vw, 56px) clamp(88px, 10vw, 132px);
          background: var(--gallery-paper);
          color: var(--gallery-ink);
        }

        .engineering-container {
          width: 100%;
          max-width: 1240px;
          margin: 0 auto;
        }

        .engineering-heading {
          margin-bottom: clamp(34px, 5vw, 58px);
        }

        .engineering-eyebrow {
          display: flex;
          align-items: center;
          gap: 12px;
          margin: 0 0 17px;
          color: var(--gallery-secondary);
          font-size: 12px;
          font-weight: 500;
          letter-spacing: 0.2em;
          line-height: 1.5;
          text-transform: uppercase;
        }

        .engineering-eyebrow span {
          width: 30px;
          height: 1px;
          background: var(--gallery-status);
        }

        .engineering-heading-row {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 32px;
        }

        .engineering-heading h2 {
          margin: 0;
          color: var(--gallery-ink);
          font-size: clamp(42px, 6vw, 76px);
          font-weight: 700;
          letter-spacing: -0.065em;
          line-height: 0.98;
        }

        .engineering-heading h2 span {
          color: var(--gallery-accent);
        }

        .engineering-intro {
          max-width: 310px;
          margin: 0 0 7px;
          color: var(--gallery-secondary);
          font-size: 15px;
          line-height: 1.75;
        }

        .engineering-marquee {
          width: 100%;
          margin: 0 0 clamp(35px, 5vw, 58px);
          padding: 8px 0;
          overflow: hidden;
          background: transparent;
        }

        .engineering-marquee-window {
          width: 100%;
          min-width: 0;
          overflow: hidden;
          background: transparent;
        }

        .engineering-marquee-track {
          display: flex;
          width: max-content;
          will-change: transform;
        }

        .engineering-marquee-set {
          display: flex;
          flex: 0 0 auto;
          align-items: center;
          gap: clamp(28px, 4vw, 52px);
          margin: 0;
          padding: 12px clamp(26px, 4vw, 54px) 12px 20px;
          list-style: none;
        }

        .engineering-marquee-logo {
          display: grid;
          flex: 0 0 44px;
          width: 44px;
          height: 44px;
          place-items: center;
        }

        .engineering-marquee-logo img {
          display: block;
          width: 42px;
          height: 42px;
          object-fit: contain;
          user-select: none;
        }

        .engineering-category-tab:focus-visible,
        .engineering-panel:focus-visible {
          outline: 3px solid var(--gallery-status);
          outline-offset: 3px;
        }

        .engineering-gallery-layout {
          display: grid;
          grid-template-columns: minmax(220px, 0.72fr) minmax(0, 1.8fr);
          align-items: stretch;
          gap: 20px;
        }

        .engineering-category-list {
          display: flex;
          flex-direction: column;
          align-items: stretch;
          gap: 4px;
          padding: 7px 0;
        }

        .engineering-category-tab {
          position: relative;
          display: grid;
          grid-template-columns: 35px minmax(0, 1fr) 22px;
          align-items: center;
          gap: 10px;
          min-height: 56px;
          padding: 0 15px;
          border: 0;
          border-bottom: 1px solid var(--gallery-border);
          background: transparent;
          color: var(--gallery-secondary);
          text-align: left;
          cursor: pointer;
          transition: color 180ms ease, background-color 180ms ease;
        }

        .engineering-category-tab:hover,
        .engineering-category-tab.is-active {
          color: var(--gallery-accent);
        }

        .engineering-category-tab.is-active {
          background: rgba(232, 238, 232, 0.7);
        }

        .engineering-tab-number {
          color: var(--gallery-status);
          font-size: 11px;
          font-variant-numeric: tabular-nums;
          letter-spacing: 0.08em;
        }

        .engineering-tab-name {
          font-size: 14px;
          font-weight: 500;
          line-height: 1.35;
        }

        .engineering-tab-arrow {
          justify-self: end;
          transform: translate(var(--arrow-shift-x, 0), var(--arrow-shift-y, 0));
          transition: transform 160ms ease;
        }

        .engineering-category-tab.is-active .engineering-tab-arrow {
          color: var(--gallery-status);
        }

        .engineering-panel {
          position: relative;
          min-width: 0;
          padding: clamp(24px, 3.2vw, 42px);
          overflow: hidden;
          border: 1px solid var(--gallery-border);
          border-radius: 16px;
          background:
            radial-gradient(
              360px circle at var(--spotlight-x, 100%) var(--spotlight-y, 0%),
              rgba(62, 140, 112, 0.08),
              transparent 72%
            ),
            var(--gallery-surface);
          box-shadow: 0 18px 50px rgba(23, 60, 55, 0.055);
        }

        .engineering-panel-top {
          display: grid;
          grid-template-columns: minmax(0, 1fr) minmax(200px, 0.82fr);
          align-items: center;
          gap: 16px;
          padding-bottom: 27px;
        }

        .engineering-panel-kicker {
          margin: 0 0 15px;
          color: var(--gallery-status);
          font-size: 11px;
          font-weight: 500;
          letter-spacing: 0.16em;
          text-transform: uppercase;
        }

        .engineering-panel-copy h3 {
          max-width: 440px;
          margin: 0;
          color: var(--gallery-ink);
          font-size: clamp(27px, 3vw, 38px);
          font-weight: 600;
          letter-spacing: -0.05em;
          line-height: 1.12;
        }

        .engineering-panel-description {
          max-width: 430px;
          margin: 14px 0 0;
          color: var(--gallery-secondary);
          font-size: 14px;
          line-height: 1.7;
        }

        .engineering-illustration-wrap {
          display: grid;
          min-width: 0;
          place-items: center;
        }

        .engineering-illustration {
          display: block;
          width: min(100%, 300px);
          height: auto;
        }

        .engineering-panel-bottom {
          padding-top: 21px;
          border-top: 1px solid var(--gallery-border);
        }

        .engineering-skill-heading {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
          margin-bottom: 14px;
          color: var(--gallery-secondary);
          font-size: 11px;
          font-weight: 500;
          letter-spacing: 0.12em;
          text-transform: uppercase;
        }

        .engineering-skill-heading span:last-child {
          color: var(--gallery-status);
          font-variant-numeric: tabular-nums;
        }

        .engineering-skill-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 9px;
          margin: 0;
          padding: 0;
          list-style: none;
        }

        .engineering-skill-item {
          display: flex;
          align-items: center;
          gap: 10px;
          min-width: 0;
          min-height: 48px;
          padding: 9px 11px;
          border: 1px solid rgba(213, 216, 209, 0.85);
          border-radius: 8px;
          background: rgba(245, 245, 240, 0.62);
          color: var(--gallery-ink);
          font-size: 12px;
          font-weight: 500;
          line-height: 1.35;
        }

        .engineering-skill-logo {
          display: block;
          flex: 0 0 28px;
          width: 28px;
          height: 28px;
          object-fit: contain;
        }

        .engineering-skill-item span {
          min-width: 0;
          overflow-wrap: anywhere;
        }

        .engineering-footnote {
          max-width: 600px;
          margin: 30px 0 0 auto;
          color: var(--gallery-secondary);
          font-size: 13px;
          line-height: 1.7;
          text-align: right;
        }

        @media (max-width: 900px) {
          .engineering-gallery-layout {
            grid-template-columns: 1fr;
            gap: 18px;
          }

          .engineering-category-list {
            display: grid;
            grid-template-columns: repeat(4, minmax(0, 1fr));
            gap: 5px;
          }

          .engineering-category-tab {
            grid-template-columns: 25px minmax(0, 1fr);
            min-height: 54px;
            padding: 7px 9px;
          }

          .engineering-tab-arrow {
            display: none;
          }
        }

        @media (max-width: 640px) {
          .engineering-heading-row {
            display: block;
          }

          .engineering-intro {
            max-width: 420px;
            margin-top: 20px;
          }

          .engineering-marquee {
            padding: 6px 0;
          }

          .engineering-marquee-set {
            gap: 27px;
            padding: 9px 30px 9px 16px;
          }

          .engineering-marquee-logo {
            flex-basis: 38px;
            width: 38px;
            height: 38px;
          }

          .engineering-marquee-logo img {
            width: 36px;
            height: 36px;
          }

          .engineering-category-list {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .engineering-category-tab {
            grid-template-columns: 24px minmax(0, 1fr);
            min-height: 50px;
            gap: 6px;
            padding: 6px 8px;
          }

          .engineering-tab-name {
            font-size: 12px;
          }

          .engineering-panel-top {
            grid-template-columns: 1fr;
            gap: 22px;
          }

          .engineering-illustration-wrap {
            justify-content: start;
          }

          .engineering-illustration {
            width: min(100%, 270px);
          }

          .engineering-skill-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .engineering-skill-item {
            gap: 8px;
            padding: 8px;
            font-size: 11px;
          }

          .engineering-footnote {
            margin-left: 0;
            text-align: left;
          }
        }

        @media (max-width: 360px) {
          .engineering-gallery {
            padding-right: 16px;
            padding-left: 16px;
          }

          .engineering-category-tab {
            grid-template-columns: 20px minmax(0, 1fr);
            padding-right: 6px;
            padding-left: 6px;
          }

          .engineering-panel {
            padding: 20px 16px;
          }
        }
      `}</style>
    </section>
  );
}

export default Skills;
