"use client";

import { useEffect, useRef, useState } from "react";

interface VhsProject {
  id: string;
  title: string;
  subtitle: string;
  year: string;
  category: "WEB & 3D" | "AI & FULLSTACK" | "SYSTEMS";
  stack: string;
  durationOrScope: string;
  synopsis: string;
  liveUrl: string;
  githubUrl: string;
  coverSrc: string;
  spineSrc: string;
}

const PROJECTS: VhsProject[] = [
  {
    id: "portfolio-v2",
    title: "Personal Portfolio Website v2",
    subtitle: "GSAP SCROLLYTELLING · THREE.JS · GEMINI AI",
    year: "2025 – Present",
    category: "WEB & 3D",
    stack: "NEXT.JS · TAILWIND CSS · GSAP · THREE.JS · VITEST · PLAYWRIGHT",
    durationOrScope: "GITHUB ACTIONS CI",
    synopsis:
      "Built a Next.js portfolio with GSAP scrollytelling, a Three.js particle field, and a Gemini-powered AI chat interface, backed by a Vitest and Playwright test suite wired into GitHub Actions CI.",
    liveUrl: "https://github.com/Chan-nie",
    githubUrl: "https://github.com/Chan-nie",
    coverSrc: "/assets/live-portfolio-cover.png",
    spineSrc: "/assets/live-portfolio-spine-v1.png",
  },
  {
    id: "portfolio-v1",
    title: "Portfolio Website v1",
    subtitle: "HAND-CRAFTED STATIC ARCHIVE",
    year: "2025",
    category: "WEB & 3D",
    stack: "HTML · CSS",
    durationOrScope: "PERSONAL ARCHIVE",
    synopsis:
      "A personal portfolio website designed and built from scratch using HTML and CSS to showcase early projects, achievements, and skills.",
    liveUrl: "https://github.com/Chan-nie",
    githubUrl: "https://github.com/Chan-nie",
    coverSrc: "/assets/live-portfolio-cover-v1.png",
    spineSrc: "/assets/live-portfolio-spine-v1.png",
  },
  {
    id: "connectify",
    title: "Connectify",
    subtitle: "BFS GRAPH MATCHING · DUAL SCORING MODES",
    year: "Mar 2026 – May 2026",
    category: "AI & FULLSTACK",
    stack: "NODE.JS · EXPRESS · CUSTOM DESIGN SYSTEM",
    durationOrScope: "SIMILARITY & DIVERSITY SCORING",
    synopsis:
      "Friendship-matching app with dual scoring modes for similarity and diversity, using BFS graph traversal to map connections with custom scoring formulas, a Node.js/Express backend, and a custom design system built from scratch.",
    liveUrl: "https://github.com/Chan-nie",
    githubUrl: "https://github.com/Chan-nie",
    coverSrc: "/assets/connectify-cover.png",
    spineSrc: "/assets/connectify-spine.png",
  },
  {
    id: "safecart",
    title: "SafeCart",
    subtitle: "OCR INGREDIENT & DANGER SCORING SCANNER",
    year: "Feb 2026 – May 2026",
    category: "AI & FULLSTACK",
    stack: "REACT · FIREBASE · ANTHROPIC VISION API · TESSERACT.JS",
    durationOrScope: "FOOD SAFETY SCANNER",
    synopsis:
      "Food safety scanner that scans ingredient labels and flags danger levels using the Anthropic Vision API for ingredient recognition, OCR via Tesseract.js for label reading, and a custom danger scoring system built with React and Firebase.",
    liveUrl: "https://github.com/Chan-nie",
    githubUrl: "https://github.com/Chan-nie",
    coverSrc: "/assets/safecart-cover.png",
    spineSrc: "/assets/connectify-spine.png",
  },
  {
    id: "eye-recognition",
    title: "Eye Recognition Access System",
    subtitle: "ESP32-CAM · ARDUINO UNO · OLED ACCESS CONTROL",
    year: "May 2025",
    category: "SYSTEMS",
    stack: "ESP32-CAM · ARDUINO UNO · OLED · SOFTWARESERIAL",
    durationOrScope: "SEMESTER 2 ELECTRONICS PROJECT",
    synopsis:
      "Team-based access control system where ESP32-CAM captures a live eye image, encodes Base64, runs fuzzy matching, sends MATCHED or UNMATCHED to Arduino Uno over SoftwareSerial, and displays access status on an OLED screen.",
    liveUrl: "https://github.com/Chan-nie",
    githubUrl: "https://github.com/Chan-nie",
    coverSrc: "/assets/hardware-setup-cover.png",
    spineSrc: "/assets/hardware-setup-spine.png",
  },
  {
    id: "space-mission-cli",
    title: "Space Mission Analysis Tool",
    subtitle: "30-MISSION DATASET EXPLORER & VISUALIZER",
    year: "Sep 2023 – Dec 2023",
    category: "SYSTEMS",
    stack: "PYTHON · PANDAS · MATPLOTLIB · JUPYTER NOTEBOOK · GIT",
    durationOrScope: "CLI DATA & LAUNCH ANALYTICS",
    synopsis:
      "Python command-line tool for exploring and visualizing a 30-mission dataset with Pandas filtering and Matplotlib charts, revisited with version control and software documentation.",
    liveUrl: "https://github.com/Chan-nie",
    githubUrl: "https://github.com/Chan-nie",
    coverSrc: "/assets/space-mission-cover.png",
    spineSrc: "/assets/space-mission-spine.png",
  },
  {
    id: "khan-academy-projects",
    title: "Khan Academy Projects",
    subtitle: "EARLY HTML · CSS · JS MINI-EXPERIMENTS",
    year: "2020",
    category: "WEB & 3D",
    stack: "HTML · CSS · JAVASCRIPT",
    durationOrScope: "FOUNDATIONAL SKETCHES",
    synopsis:
      "Early interactive mini-projects and coding sketches created while learning HTML, CSS, and JavaScript fundamentals.",
    liveUrl: "https://github.com/Chan-nie",
    githubUrl: "https://github.com/Chan-nie",
    coverSrc: "/assets/creative-coding-cover.png",
    spineSrc: "/assets/creative-coding-spine.png",
  },
];

const CATEGORIES = [
  { key: "ALL", label: "ALL" },
  { key: "WEB & 3D", label: "WEB & 3D" },
  { key: "AI & FULLSTACK", label: "AI & FULLSTACK" },
  { key: "SYSTEMS", label: "SYSTEMS" },
] as const;

const INK_BLOBS = [
  { cx: 150, cy: 330, delay: 0 },
  { cx: 340, cy: 600, delay: 120 },
  { cx: 250, cy: 120, delay: 220 },
  { cx: 90, cy: 760, delay: 300 },
  { cx: 400, cy: 250, delay: 360 },
  { cx: 260, cy: 860, delay: 420 },
  { cx: 230, cy: 470, delay: 180 },
];

const N = PROJECTS.length;
const TOTAL_TAPES = N * 3;
const EASE_OUT = "cubic-bezier(.2,.8,.2,1)";
const EASE_SHEET = "cubic-bezier(.76,0,.18,1)";

function smoothstep(x: number) {
  return x * x * (3 - 2 * x);
}

function stepB(r: number) {
  if (Math.abs(r) < 1) {
    return (r + Math.sin(Math.PI * r) / Math.PI) / 2;
  }
  return r > 0 ? 0.5 : -0.5;
}

export default function VhsProjectsArchive() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const tapeRefs = useRef<(HTMLDivElement | null)[]>([]);
  const spineShadeRefs = useRef<(HTMLDivElement | null)[]>([]);
  const coverShadeRefs = useRef<(HTMLDivElement | null)[]>([]);
  const coverFaceRefs = useRef<(HTMLDivElement | null)[]>([]);

  const titleMaskRef = useRef<HTMLDivElement | null>(null);
  const subMaskRef = useRef<HTMLDivElement | null>(null);
  const yearMaskRef = useRef<HTMLDivElement | null>(null);
  const playRingRef = useRef<HTMLButtonElement | null>(null);

  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const indicatorRef = useRef<HTMLDivElement | null>(null);

  const cursorRef = useRef<HTMLDivElement | null>(null);
  const detailRef = useRef<HTMLDivElement | null>(null);
  const blobRefs = useRef<(SVGCircleElement | null)[]>([]);

  const [activeIdx, setActiveIdx] = useState(3);
  const [detailProject, setDetailProject] = useState<VhsProject>(PROJECTS[3]);
  const [isDetailOpen, setIsDetailOpen] = useState(false);

  const stateRef = useRef({
    s: 3 + N,
    T: 3 + N,
    hover: -1,
    active: 3,
    lifts: new Float32Array(TOTAL_TAPES),
    mx: -999,
    my: -999,
    cx: -999,
    cy: -999,
    pointerInsideSection: false,
    tiltX: 0,
    tiltY: 0,
    onCover: false,
    overBtn: false,
    isOpen: false,
    dragging: false,
    dragMoved: false,
    dragStartX: 0,
    dragStartT: 3 + N,
    wheelTimer: 0 as number | undefined,
    H: 360,
    ws: 61,
    d: 190,
    gap: 11,
  });

  useEffect(() => {
    const uniqueAssets = new Set<string>();
    PROJECTS.forEach((p) => {
      uniqueAssets.add(p.coverSrc);
      uniqueAssets.add(p.spineSrc);
    });
    uniqueAssets.forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, []);

  const syncTabIndicator = (projectIndex: number) => {
    const cat = PROJECTS[projectIndex].category;
    const tabIndex = CATEGORIES.findIndex((c) => c.key === cat);
    const btn = tabRefs.current[tabIndex];
    const ind = indicatorRef.current;
    if (btn && ind) {
      ind.style.width = `${btn.offsetWidth}px`;
      ind.style.transform = `translateX(${btn.offsetLeft}px)`;
    }
  };

  useEffect(() => {
    syncTabIndicator(activeIdx);
    const onResize = () => syncTabIndicator(stateRef.current.active);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [activeIdx]);

  const swapCaptionLine = (
    container: HTMLDivElement | null,
    text: string,
    dir: number,
    className: string
  ) => {
    if (!container) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const existing = Array.from(container.children) as HTMLElement[];

    const incoming = document.createElement("span");
    incoming.textContent = text;
    incoming.className = className;
    container.appendChild(incoming);

    if (reduced) {
      existing.forEach((el) => el.remove());
      return;
    }

    const d = dir >= 0 ? 1 : -1;
    incoming.animate(
      [
        { transform: `translateY(${d * 105}%)` },
        { transform: "translateY(0%)" },
      ],
      { duration: 650, easing: EASE_OUT, fill: "both" }
    );

    existing.forEach((oldEl) => {
      if (oldEl.dataset.leaving === "1") return;
      oldEl.dataset.leaving = "1";
      oldEl.style.position = "absolute";
      oldEl.style.inset = "0";
      const anim = oldEl.animate(
        [
          { transform: "translateY(0%)" },
          { transform: `translateY(${-d * 105}%)` },
        ],
        { duration: 650, easing: EASE_OUT, fill: "both" }
      );
      anim.onfinish = () => oldEl.remove();
    });
  };

  const triggerCaptionUpdate = (nextIdx: number, dir: number) => {
    const p = PROJECTS[nextIdx];
    setActiveIdx(nextIdx);
    syncTabIndicator(nextIdx);
    swapCaptionLine(
      titleMaskRef.current,
      p.title,
      dir,
      "block font-serif text-[24px] leading-[1.12] tracking-[-0.01em] text-[#1E1B3A] md:text-[31px]"
    );
    swapCaptionLine(
      subMaskRef.current,
      p.subtitle,
      dir,
      "block text-[9px] font-medium uppercase leading-none tracking-[0.09em] text-[#A8C7FA] md:text-[10.5px]"
    );
    swapCaptionLine(
      yearMaskRef.current,
      `${p.year} · ${p.stack}`,
      dir,
      "block text-[9px] font-medium uppercase leading-none tracking-[0.08em] text-[#E8B4B8] md:text-[11px]"
    );
  };

  useEffect(() => {
    const p = PROJECTS[stateRef.current.active];
    if (titleMaskRef.current) {
      titleMaskRef.current.innerHTML = `<span class="block font-serif text-[24px] leading-[1.12] tracking-[-0.01em] text-[#1E1B3A] md:text-[31px]">${p.title}</span>`;
    }
    if (subMaskRef.current) {
      subMaskRef.current.innerHTML = `<span class="block text-[9px] font-medium uppercase leading-none tracking-[0.09em] text-[#A8C7FA] md:text-[10.5px]">${p.subtitle}</span>`;
    }
    if (yearMaskRef.current) {
      yearMaskRef.current.innerHTML = `<span class="block text-[9px] font-medium uppercase leading-none tracking-[0.08em] text-[#E8B4B8] md:text-[11px]">${p.year} · ${p.stack}</span>`;
    }
  }, []);

  useEffect(() => {
    const measure = () => {
      const mobile = window.innerWidth <= 767;
      const H = mobile
        ? Math.min(window.innerWidth * 0.56, window.innerHeight * 0.38)
        : Math.min(window.innerHeight * 0.42, window.innerWidth * 0.22);
      const ws = (H * 142) / 840;
      const d = (H * 474) / 900;
      const gap = H * 0.035;

      const st = stateRef.current;
      st.H = H;
      st.ws = ws;
      st.d = d;
      st.gap = gap;

      if (stageRef.current) {
        stageRef.current.style.setProperty("--H", `${H}px`);
        stageRef.current.style.setProperty("--ws", `${ws}px`);
        stageRef.current.style.setProperty("--d", `${d}px`);
      }
      if (sectionRef.current) {
        sectionRef.current.style.setProperty("--H", `${H}px`);
        sectionRef.current.style.setProperty("--d", `${d}px`);
      }
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  useEffect(() => {
    let raf = 0;
    let prev = performance.now();

    const tick = (now: number) => {
      const dt = Math.min((now - prev) / 1000, 0.05);
      prev = now;
      const st = stateRef.current;
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      const k = reduced ? 60 : st.dragging ? 18 : 5.2;
      const diff = st.T - st.s;
      if (Math.abs(diff) < 1e-4) {
        st.s = st.T;
      } else {
        st.s += diff * (1 - Math.exp(-k * dt));
      }

      if (st.s > N * 4 || st.s < -N * 2) {
        const shift = Math.round((st.s - N) / N) * N;
        st.s -= shift;
        st.T -= shift;
        st.dragStartT -= shift;
      }

      const nearestIdx = ((Math.round(st.s) % N) + N) % N;
      if (nearestIdx !== st.active) {
        const dir = st.T - st.s >= 0 ? 1 : -1;
        st.active = nearestIdx;
        triggerCaptionUpdate(nearestIdx, dir);
      }

      const secRect = sectionRef.current?.getBoundingClientRect();
      const W = secRect?.width || window.innerWidth;
      const cy = secRect ? secRect.top + secRect.height / 2 : window.innerHeight / 2;

      const overCoverZone =
        st.pointerInsideSection &&
        !st.isOpen &&
        Math.abs(st.T - st.s) < 0.3 &&
        Math.abs(st.mx - W / 2) < 0.55 * st.d &&
        Math.abs(st.my - cy) < 0.55 * st.H;

      st.onCover = overCoverZone;

      const targetTiltY = overCoverZone
        ? ((st.mx - W / 2) / (0.55 * st.d)) * 9
        : st.pointerInsideSection
        ? ((st.mx - W / 2) / W) * 5
        : 0;
      const targetTiltX = overCoverZone ? -((st.my - cy) / (st.H / 2)) * 6 : 0;

      const tiltEase = reduced ? 1 : 1 - Math.exp(-7 * dt);
      st.tiltY += (targetTiltY - st.tiltY) * tiltEase;
      st.tiltX += (targetTiltX - st.tiltX) * tiltEase;

      const maxVisibleOffset = 3.65 * (st.ws + st.gap) + 0.6 * st.d;
      const liftEase = reduced ? 1 : 1 - Math.exp(-12 * dt);

      for (let v = 0; v < TOTAL_TAPES; v++) {
        const el = tapeRefs.current[v];
        if (!el) continue;

        let r = (v - st.s) % TOTAL_TAPES;
        if (r > TOTAL_TAPES / 2) r -= TOTAL_TAPES;
        if (r < -TOTAL_TAPES / 2) r += TOTAL_TAPES;

        const x = r * (st.ws + st.gap) + (st.d - st.ws + 1.6 * st.gap) * stepB(r);

        if (Math.abs(x) > maxVisibleOffset || Math.abs(x) > W / 2 + 1.5 * st.d) {
          el.style.visibility = "hidden";
          continue;
        }
        el.style.visibility = "visible";

        const o = smoothstep(Math.max(0, 1 - Math.abs(r)));
        const liftTarget = st.hover === v && Math.abs(r) > 0.5 ? 1 : 0;
        st.lifts[v] += (liftTarget - st.lifts[v]) * liftEase;
        const lift = st.lifts[v];

        const rotY = -90 * o + st.tiltY * o;
        const rotX = st.tiltX * o;
        const rotZ = -4.5 * o;
        const tz = o * 0.2 * st.H;
        const ty = -o * 0.025 * st.H - lift * 0.045 * st.H;

        el.style.transform = `translate3d(${x.toFixed(2)}px, ${ty.toFixed(
          2
        )}px, ${tz.toFixed(2)}px) rotateZ(${rotZ.toFixed(2)}deg) rotateX(${rotX.toFixed(
          2
        )}deg) rotateY(${rotY.toFixed(2)}deg)`;
        el.style.zIndex = String(Math.round(100 - Math.abs(r) * 4));

        const spShade = spineShadeRefs.current[v];
        if (spShade) spShade.style.opacity = (o * 0.55).toFixed(3);
        const cvShade = coverShadeRefs.current[v];
        if (cvShade) cvShade.style.opacity = ((1 - o) * 0.5).toFixed(3);
      }

      if (playRingRef.current) {
        const ringScale = st.isOpen
          ? 0
          : smoothstep(Math.max(0, 1 - Math.abs(st.T - st.s) * 3));
        playRingRef.current.style.transform = `translate(-50%, -50%) scale(${ringScale.toFixed(
          3
        )})`;
      }

      const cur = cursorRef.current;
      if (cur) {
        if (!st.pointerInsideSection) {
          cur.style.opacity = "0";
        } else {
          cur.style.opacity = "1";
          const curEase = reduced ? 1 : 1 - Math.exp(-16 * dt);
          if (st.cx < -500) {
            st.cx = st.mx;
            st.cy = st.my;
          } else {
            st.cx += (st.mx - st.cx) * curEase;
            st.cy += (st.my - st.cy) * curEase;
          }
          cur.style.transform = `translate3d(${st.cx.toFixed(1)}px, ${st.cy.toFixed(
            1
          )}px, 0)`;

          const isSpineHover = !st.isOpen && !st.onCover && st.hover !== -1;
          cur.dataset.state =
            !st.isOpen && st.onCover
              ? "open"
              : isSpineHover
              ? "spine"
              : st.overBtn
              ? "btn"
              : "default";
        }
      }

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const openDetail = () => {
    const st = stateRef.current;
    if (st.isOpen) return;
    st.T = Math.round(st.T);
    st.s = st.T;
    st.isOpen = true;
    setIsDetailOpen(true);

    const proj = PROJECTS[st.active];
    setDetailProject(proj);

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dialog = detailRef.current;
    if (!dialog) return;

    let activeV = st.active + N;
    let bestDist = Infinity;
    for (let v = 0; v < TOTAL_TAPES; v++) {
      const dist = Math.abs(v - st.s);
      if (dist < bestDist) {
        bestDist = dist;
        activeV = v;
      }
    }

    const rect = coverFaceRefs.current[activeV]?.getBoundingClientRect();

    blobRefs.current.forEach((b) => b?.setAttribute("r", reduced ? "720" : "0"));

    dialog.style.visibility = "visible";

    if (rect && !reduced) {
      const top = Math.max(0, rect.top);
      const left = Math.max(0, rect.left);
      const right = Math.max(0, window.innerWidth - rect.right);
      const bottom = Math.max(0, window.innerHeight - rect.bottom);

      dialog.style.transformOrigin = `${rect.left + rect.width / 2}px ${
        rect.top + rect.height / 2
      }px`;

      dialog.animate(
        [
          {
            clipPath: `inset(${top}px ${right}px ${bottom}px ${left}px round 3px)`,
            transform: "rotate(-4.5deg)",
          },
          {
            clipPath: "inset(0px 0px 0px 0px round 0px)",
            transform: "rotate(0deg)",
          },
        ],
        { duration: 1050, easing: EASE_SHEET, fill: "both" }
      );
    } else {
      dialog.style.clipPath = "inset(0px 0px 0px 0px round 0px)";
      dialog.style.transform = "rotate(0deg)";
    }

    const lines = dialog.querySelectorAll<HTMLElement>("[data-detail-line]");
    lines.forEach((line, idx) => {
      if (reduced) {
        line.style.transform = "translateY(0%)";
        return;
      }
      line.animate(
        [{ transform: "translateY(110%)" }, { transform: "translateY(0%)" }],
        {
          duration: 900,
          delay: 620 + idx * 75,
          easing: EASE_OUT,
          fill: "both",
        }
      );
    });

    if (!reduced) {
      const start = performance.now() + 520;
      const animateBlobs = (now: number) => {
        if (!stateRef.current.isOpen) return;
        const elapsed = now - start;
        INK_BLOBS.forEach((blob, idx) => {
          const circle = blobRefs.current[idx];
          if (!circle) return;
          const p = Math.max(0, Math.min(1, (elapsed - blob.delay) / 1250));
          const eased = 1 - Math.pow(1 - p, 3);
          circle.setAttribute("r", (eased * 720).toFixed(1));
        });
        if (elapsed < 2400) {
          requestAnimationFrame(animateBlobs);
        }
      };
      requestAnimationFrame(animateBlobs);
    }
  };

  const closeDetail = () => {
    const st = stateRef.current;
    if (!st.isOpen) return;
    const dialog = detailRef.current;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let activeV = st.active + N;
    let bestDist = Infinity;
    for (let v = 0; v < TOTAL_TAPES; v++) {
      const dist = Math.abs(v - st.s);
      if (dist < bestDist) {
        bestDist = dist;
        activeV = v;
      }
    }

    const rect = coverFaceRefs.current[activeV]?.getBoundingClientRect();

    if (dialog && rect && !reduced) {
      const top = Math.max(0, rect.top);
      const left = Math.max(0, rect.left);
      const right = Math.max(0, window.innerWidth - rect.right);
      const bottom = Math.max(0, window.innerHeight - rect.bottom);

      const anim = dialog.animate(
        [
          {
            clipPath: "inset(0px 0px 0px 0px round 0px)",
            transform: "rotate(0deg)",
          },
          {
            clipPath: `inset(${top}px ${right}px ${bottom}px ${left}px round 3px)`,
            transform: "rotate(-4.5deg)",
          },
        ],
        { duration: 850, easing: EASE_SHEET, fill: "both" }
      );
      anim.onfinish = () => {
        dialog.style.visibility = "hidden";
        dialog.getAnimations().forEach((a) => a.cancel());
        st.isOpen = false;
        setIsDetailOpen(false);
      };
    } else if (dialog) {
      dialog.style.visibility = "hidden";
      st.isOpen = false;
      setIsDetailOpen(false);
    }
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const rect = sectionRef.current?.getBoundingClientRect();
      const inView =
        rect && rect.top < window.innerHeight * 0.6 && rect.bottom > window.innerHeight * 0.4;
      if (!inView && !stateRef.current.isOpen) return;

      if (e.key === "Escape" && stateRef.current.isOpen) {
        closeDetail();
        return;
      }
      if (stateRef.current.isOpen) return;

      if (e.key === "ArrowRight") {
        stateRef.current.T = Math.round(stateRef.current.T) + 1;
      } else if (e.key === "ArrowLeft") {
        stateRef.current.T = Math.round(stateRef.current.T) - 1;
      } else if (e.key === "Enter" && document.activeElement === document.body) {
        openDetail();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  const jumpToCategory = (catKey: string) => {
    const st = stateRef.current;
    const targetFilmIdx =
      catKey === "ALL" ? 0 : PROJECTS.findIndex((p) => p.category === catKey);
    if (targetFilmIdx < 0) return;

    const currentMod = ((Math.round(st.T) % N) + N) % N;
    let delta = targetFilmIdx - currentMod;
    if (delta > N / 2) delta -= N;
    if (delta < -N / 2) delta += N;
    st.T = Math.round(st.T) + delta;
  };

  return (
    <section
      id="projects"
      ref={sectionRef}
      aria-label="Project archive shelf"
      onPointerMove={(e) => {
        stateRef.current.mx = e.clientX;
        stateRef.current.my = e.clientY;
        stateRef.current.pointerInsideSection = true;
      }}
      onPointerLeave={() => {
        stateRef.current.pointerInsideSection = false;
      }}
      className="relative h-screen w-full overflow-hidden bg-[#FBF5FF] text-[#1E1B3A] select-none antialiased md:cursor-none"
      style={{ fontFamily: '"Inter Tight", system-ui, sans-serif' }}
    >
      {/* Subtle printed paper grain overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-40 opacity-50 mix-blend-multiply"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='220'%3E%3Cfilter id='g'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 .45 0 0 0 0 .42 0 0 0 0 .38 0 0 0 .22 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23g)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Top Bar */}
      <header className="absolute inset-x-0 top-0 z-30 grid h-[64px] grid-cols-[1fr_auto_1fr] items-center px-4 md:h-[84px] md:px-8">
        <a
          href="#about"
          onPointerEnter={() => (stateRef.current.overBtn = true)}
          onPointerLeave={() => (stateRef.current.overBtn = false)}
          className="inline-flex h-[21px] w-fit items-center border border-[#1E1B3A]/90 px-2 text-[9px] font-semibold uppercase leading-none tracking-[0.09em] text-[#1E1B3A] md:text-[10.5px]"
        >
          ABOUT
        </a>

        <div className="flex flex-col items-center gap-[5px]">
          <span className="font-serif text-[17px] font-bold leading-none tracking-[0.04em] text-[#1E1B3A] md:text-[22px]">
            SINCHAN ARCHIVE
          </span>
          <span className="pl-[0.34em] text-[7.5px] font-semibold uppercase leading-none tracking-[0.34em] text-[#E8B4B8] md:text-[9px]">
            PROJECT TAPE SHELF
          </span>
        </div>

        <span className="hidden justify-self-end text-[10.5px] font-semibold uppercase leading-none tracking-[0.09em] text-[#1E1B3A] md:inline-block">
          BUILDS 2020 – PRESENT
        </span>
      </header>

      {/* Category Tabs */}
      <nav
        aria-label="Project categories"
        className="absolute left-1/2 z-30 -translate-x-1/2"
        style={{ top: "calc(50% - var(--H, 360px) / 2 - 78px)" }}
      >
        <div className="relative flex items-center">
          <div
            ref={indicatorRef}
            aria-hidden="true"
            className="pointer-events-none absolute left-0 top-0 h-[23px] bg-[#A8C7FA]"
            style={{ transition: `transform .6s ${EASE_OUT}, width .6s ${EASE_OUT}` }}
          />
          {CATEGORIES.map((cat, idx) => {
            const isActive =
              cat.key !== "ALL" && PROJECTS[activeIdx].category === cat.key;
            return (
              <button
                key={cat.key}
                ref={(el) => {
                  tabRefs.current[idx] = el;
                }}
                type="button"
                onClick={() => jumpToCategory(cat.key)}
                onPointerEnter={() => (stateRef.current.overBtn = true)}
                onPointerLeave={() => (stateRef.current.overBtn = false)}
                className={`relative z-10 -ml-px inline-flex h-[23px] items-center whitespace-nowrap border border-[#1E1B3A]/90 px-[7px] text-[9px] font-semibold uppercase leading-none tracking-[0.09em] transition-colors duration-[450ms] first:ml-0 md:px-[11px] md:text-[10.5px] ${
                  isActive ? "text-[#1E1B3A]" : "text-[#1E1B3A]"
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      </nav>

      {/* 3D VHS Shelf Stage */}
      <div
        aria-label="VHS project shelf"
        onWheel={(e) => {
          if (stateRef.current.isOpen) return;
          const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
          if (Math.abs(delta) < 2) return;
          e.preventDefault();
          const st = stateRef.current;
          st.T += (delta / (st.ws + st.gap)) * 0.5;
          window.clearTimeout(st.wheelTimer);
          st.wheelTimer = window.setTimeout(() => {
            st.T = Math.round(st.T);
          }, 160);
        }}
        onPointerDown={(e) => {
          if (stateRef.current.isOpen) return;
          const st = stateRef.current;
          st.dragging = true;
          st.dragMoved = false;
          st.dragStartX = e.clientX;
          st.dragStartT = st.T;
        }}
        onPointerMove={(e) => {
          const st = stateRef.current;
          if (!st.dragging || st.isOpen) return;
          const dx = e.clientX - st.dragStartX;
          if (Math.abs(dx) > 5) {
            st.dragMoved = true;
            st.T = st.dragStartT - dx / (st.ws + st.gap);
          }
        }}
        onPointerUp={() => {
          const st = stateRef.current;
          if (!st.dragging) return;
          st.dragging = false;
          if (st.dragMoved) {
            st.T = Math.round(st.T);
          }
        }}
        className="absolute inset-x-0 z-20"
        style={{
          top: "calc(50% - var(--H, 360px) / 2 - 40px)",
          height: "calc(var(--H, 360px) + 80px)",
          perspective: "2200px",
          perspectiveOrigin: "50% 50%",
          touchAction: "pan-y",
        }}
      >
        <div
          ref={stageRef}
          className="absolute left-1/2 top-1/2"
          style={{ transformStyle: "preserve-3d" }}
        >
          {Array.from({ length: TOTAL_TAPES }).map((_, v) => {
            const p = PROJECTS[v % N];
            return (
              <div
                key={v}
                ref={(el) => {
                  tapeRefs.current[v] = el;
                }}
                onPointerEnter={() => {
                  stateRef.current.hover = v;
                }}
                onPointerLeave={() => {
                  if (stateRef.current.hover === v) stateRef.current.hover = -1;
                }}
                onClick={() => {
                  const st = stateRef.current;
                  if (st.dragMoved) return;
                  let r = (v - st.s) % TOTAL_TAPES;
                  if (r > TOTAL_TAPES / 2) r -= TOTAL_TAPES;
                  if (r < -TOTAL_TAPES / 2) r += TOTAL_TAPES;
                  if (Math.abs(r) < 0.5) {
                    openDetail();
                  } else {
                    st.T = Math.round(st.T + r);
                  }
                }}
                className="absolute left-0 top-0 will-change-transform"
                style={{ transformStyle: "preserve-3d" }}
              >
                {/* Spine Face */}
                <div
                  className="absolute overflow-hidden rounded-[2px] border border-[#E8B4B8] bg-[#FBF5FF]"
                  style={{
                    height: "var(--H)",
                    width: "var(--ws)",
                    top: "calc(var(--H) / -2)",
                    left: "calc(var(--ws) / -2)",
                    backfaceVisibility: "hidden",
                    transform: "translateZ(calc(var(--d) / 2))",
                    backgroundImage: `url("${p.spineSrc}")`,
                    backgroundSize: "100% 100%",
                  }}
                >
                  <div
                    ref={(el) => {
                      spineShadeRefs.current[v] = el;
                    }}
                    className="pointer-events-none absolute inset-0 bg-[#1E1B3A] opacity-0"
                  />
                </div>

                {/* Front Cover Face */}
                <div
                  ref={(el) => {
                    coverFaceRefs.current[v] = el;
                  }}
                  className="absolute overflow-hidden rounded-[2px] border border-[#A8C7FA] bg-[#FBF5FF]"
                  style={{
                    height: "var(--H)",
                    width: "var(--d)",
                    top: "calc(var(--H) / -2)",
                    left: "calc(var(--d) / -2)",
                    backfaceVisibility: "hidden",
                    transform: "rotateY(90deg) translateZ(calc(var(--ws) / 2))",
                    boxShadow: "0 30px 60px -28px rgba(30, 27, 58, 0.55)",
                    backgroundImage: `url("${p.coverSrc}")`,
                    backgroundSize: "100% 100%",
                  }}
                >
                  <div
                    ref={(el) => {
                      coverShadeRefs.current[v] = el;
                    }}
                    className="pointer-events-none absolute inset-0 bg-[#1E1B3A] opacity-50"
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Centered Play / Open Ring directly over the active cover */}
        <button
          ref={playRingRef}
          type="button"
          aria-label="Open project"
          onClick={openDetail}
          onPointerEnter={() => (stateRef.current.overBtn = true)}
          onPointerLeave={() => (stateRef.current.overBtn = false)}
          className="absolute left-1/2 top-1/2 z-30 flex h-[42px] w-[42px] items-center justify-center rounded-full border border-[#1E1B3A] bg-[#A8C7FA]/90 text-[#1E1B3A] shadow-sm backdrop-blur-sm"
        >
          <svg width="12" height="12" viewBox="0 0 12 12" className="translate-x-[1.5px] fill-current">
            <polygon points="2,1 11,6 2,11" />
          </svg>
        </button>
      </div>

      {/* Masked Caption Stack */}
      <div
        aria-live="polite"
        className="pointer-events-none absolute left-1/2 z-30 flex -translate-x-1/2 flex-col items-center gap-[9px]"
        style={{ top: "calc(50% + var(--H, 360px) / 2 + 30px)" }}
      >
        <div
          ref={titleMaskRef}
          className="relative w-[min(92vw,760px)] overflow-hidden text-center"
        />
        <div
          ref={subMaskRef}
          className="relative w-[min(92vw,760px)] overflow-hidden text-center"
        />
        <div
          ref={yearMaskRef}
          className="relative w-[min(92vw,760px)] overflow-hidden text-center"
        />
      </div>

      {/* Left / Right Navigation Arrows */}
      <button
        type="button"
        aria-label="Previous project"
        onClick={() => (stateRef.current.T = Math.round(stateRef.current.T) - 1)}
        onPointerEnter={() => (stateRef.current.overBtn = true)}
        onPointerLeave={() => (stateRef.current.overBtn = false)}
        className="absolute left-[6px] z-30 flex h-[44px] w-[44px] items-center justify-center text-[#1E1B3A] md:left-[20px]"
        style={{ top: "calc(50% + var(--H, 360px) / 2 + 34px)" }}
      >
        <svg width="18" height="10" viewBox="0 0 18 10" fill="none">
          <path d="M5 1L1 5L5 9M1 5H17" stroke="currentColor" strokeWidth="1.2" />
        </svg>
      </button>

      <button
        type="button"
        aria-label="Next project"
        onClick={() => (stateRef.current.T = Math.round(stateRef.current.T) + 1)}
        onPointerEnter={() => (stateRef.current.overBtn = true)}
        onPointerLeave={() => (stateRef.current.overBtn = false)}
        className="absolute right-[6px] z-30 flex h-[44px] w-[44px] items-center justify-center text-[#1E1B3A] md:right-[20px]"
        style={{ top: "calc(50% + var(--H, 360px) / 2 + 34px)" }}
      >
        <svg width="18" height="10" viewBox="0 0 18 10" fill="none">
          <path d="M13 1L17 5L13 9M17 5H1" stroke="currentColor" strokeWidth="1.2" />
        </svg>
      </button>

      {/* Footer */}
      <footer className="absolute inset-x-4 bottom-[18px] z-30 flex items-center justify-between text-[9px] font-semibold uppercase leading-none tracking-[0.09em] text-[#1E1B3A] md:inset-x-8 md:bottom-[26px] md:text-[10.5px]">
        <span>© SINCHAN SUVARNA. ALL RIGHTS RESERVED.</span>
        <div className="flex items-center gap-1.5">
          <a
            href="https://github.com/Chan-nie"
            target="_blank"
            rel="noreferrer"
            onPointerEnter={() => (stateRef.current.overBtn = true)}
            onPointerLeave={() => (stateRef.current.overBtn = false)}
            className="text-[#1E1B3A] no-underline hover:text-[#E8B4B8]"
          >
            GH
          </a>
          <span>/</span>
          <a
            href="#top"
            onPointerEnter={() => (stateRef.current.overBtn = true)}
            onPointerLeave={() => (stateRef.current.overBtn = false)}
            className="text-[#1E1B3A] no-underline hover:text-[#E8B4B8]"
          >
            TOP
          </a>
        </div>
      </footer>

      {/* Custom Ring Cursor */}
      <div
        ref={cursorRef}
        aria-hidden="true"
        data-state="default"
        className="group pointer-events-none fixed left-0 top-0 z-[100] -ml-[29px] -mt-[29px] hidden h-[58px] w-[58px] items-center justify-center opacity-0 md:flex"
      >
        <div
          className="absolute inset-0 rounded-full border-[1.5px] border-[#1E1B3A] bg-transparent group-data-[state=btn]:scale-[0.55] group-data-[state=open]:scale-[1.75] group-data-[state=open]:border-[#A8C7FA] group-data-[state=open]:bg-[#A8C7FA] group-data-[state=spine]:scale-[0.72]"
          style={{
            transition: `transform .5s ${EASE_OUT}, background-color .4s ${EASE_OUT}, border-color .4s ${EASE_OUT}`,
          }}
        />
        <div
          className="h-[6px] w-[6px] rounded-full bg-[#1E1B3A] group-data-[state=btn]:scale-0 group-data-[state=open]:scale-0"
          style={{ transition: `transform .4s ${EASE_OUT}` }}
        />
        <div
          className="absolute flex scale-0 flex-col items-center text-center text-[10px] font-semibold uppercase leading-[1.25] tracking-[0.1em] text-[#1E1B3A] group-data-[state=open]:scale-100"
          style={{ transition: `transform .45s ${EASE_OUT}` }}
        >
          <span>OPEN</span>
        </div>
      </div>

      {/* Expanding Paper Detail Sheet with Ink-Blot Poster Reveal */}
      <div
        ref={detailRef}
        role="dialog"
        aria-modal="true"
        aria-hidden={!isDetailOpen}
        className="fixed inset-0 z-[60] overflow-y-auto bg-[#FBF5FF] text-[#1E1B3A]"
        style={{ visibility: "hidden" }}
      >
        <div className="flex h-[64px] items-center justify-between px-4 md:h-[84px] md:px-8">
          <button
            type="button"
            onClick={closeDetail}
            className="inline-flex h-[21px] items-center border border-[#1E1B3A]/90 px-2 text-[9px] font-semibold uppercase leading-none tracking-[0.09em] text-[#1E1B3A] md:text-[10.5px]"
          >
            CLOSE
          </button>

          <div className="flex flex-col items-center gap-[5px]">
            <span className="font-serif text-[17px] font-bold leading-none tracking-[0.04em] text-[#1E1B3A] md:text-[22px]">
              SINCHAN ARCHIVE
            </span>
            <span className="pl-[0.34em] text-[7.5px] font-semibold uppercase leading-none tracking-[0.34em] text-[#E8B4B8] md:text-[9px]">
              PROJECT CASE FILE
            </span>
          </div>

          <div className="w-[56px]" />
        </div>

        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-6 px-[22px] pb-10 pt-5 md:min-h-[calc(100vh-84px)] md:grid-cols-2 md:gap-[4vw] md:px-[7vw] md:pb-[56px] md:pt-[26px]">
          <div className="order-1 flex justify-center md:order-2">
            <svg
              aria-hidden="true"
              viewBox="0 0 474 900"
              className="h-[46svh] w-auto max-w-full border border-[#E8B4B8] shadow-[0_24px_60px_-24px_rgba(30,27,58,0.28)] md:h-[min(100%,76vh)]"
            >
              <defs>
                <filter id="vhs-ink-bleed">
                  <feTurbulence
                    type="fractalNoise"
                    baseFrequency="0.011"
                    numOctaves="3"
                    seed="7"
                    result="noise"
                  />
                  <feDisplacementMap
                    in="SourceGraphic"
                    in2="noise"
                    scale="120"
                    xChannelSelector="R"
                    yChannelSelector="G"
                  />
                </filter>
                <mask
                  id="vhs-ink-mask"
                  maskUnits="userSpaceOnUse"
                  x="-200"
                  y="-200"
                  width="874"
                  height="1300"
                >
                  <g filter="url(#vhs-ink-bleed)">
                    {INK_BLOBS.map((b, idx) => (
                      <circle
                        key={idx}
                        ref={(el) => {
                          blobRefs.current[idx] = el;
                        }}
                        cx={b.cx}
                        cy={b.cy}
                        r="0"
                        fill="white"
                      />
                    ))}
                  </g>
                </mask>
              </defs>
              <image
                href={detailProject.coverSrc}
                x="0"
                y="0"
                width="474"
                height="900"
                preserveAspectRatio="none"
                mask="url(#vhs-ink-mask)"
              />
            </svg>
          </div>

          <div className="order-2 flex max-w-[520px] flex-col gap-[18px] md:order-1">
            <div className="overflow-hidden">
              <div
                data-detail-line
                className="text-[10.5px] font-semibold uppercase leading-none tracking-[0.09em] text-[#A8C7FA]"
              >
                {detailProject.subtitle}
              </div>
            </div>

            <div className="overflow-hidden">
              <h2
                data-detail-line
                className="font-serif text-[42px] font-normal leading-none tracking-[-0.025em] text-[#1E1B3A] md:text-[clamp(44px,5.4vw,84px)]"
              >
                {detailProject.title}
              </h2>
            </div>

            <div className="overflow-hidden">
              <div
                data-detail-line
                className="text-[10.5px] font-semibold uppercase leading-none tracking-[0.09em] text-[#E8B4B8]"
              >
                {detailProject.year} / {detailProject.durationOrScope}
              </div>
            </div>

            <div className="overflow-hidden">
              <p
                data-detail-line
                className="max-w-[42ch] font-serif text-[16px] leading-[1.5] text-[#1E1B3A] md:text-[17px]"
              >
                {detailProject.synopsis}
              </p>
            </div>

            <div className="overflow-hidden">
              <p
                data-detail-line
                className="font-serif text-[15px] italic text-[#1E1B3A]/70"
              >
                Built by Sinchan Suvarna · {detailProject.stack}
              </p>
            </div>

            <div className="overflow-hidden pt-[10px]">
              <div data-detail-line className="flex flex-wrap gap-3">
                <a
                  href={detailProject.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-[44px] items-center border border-[#1E1B3A] bg-[#A8C7FA] px-[20px] text-[10.5px] font-semibold uppercase leading-none tracking-[0.09em] text-[#1E1B3A] transition-colors hover:bg-[#E8B4B8]"
                >
                  OPEN PROJECT
                </a>
                <a
                  href={detailProject.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-[44px] items-center border border-[#1E1B3A]/90 px-[20px] text-[10.5px] font-semibold uppercase leading-none tracking-[0.09em] text-[#1E1B3A] transition-colors hover:bg-[#1E1B3A] hover:text-[#FBF5FF]"
                >
                  GITHUB REPO
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}