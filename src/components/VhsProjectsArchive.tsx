"use client";

import { useEffect, useRef, useState } from "react";

interface ProjectCase {
  id: string;
  title: string;
  subtitle: string;
  yearPos: number;
  yearLabel: string;
  genre: string;
  cta: string;
  url: string;
  coverSrc: string;
  spineSrc: string;
  problem: string;
  whatIDid: string;
  outcome: string;
}

const FILMS: ProjectCase[] = [
  {
    id: "creativecoding",
    title: "Creative Coding",
    subtitle: "KA PROJ · KHAN ACADEMY · ARCHIVAL CASE 06",
    yearPos: 2022.4,
    yearLabel: "2022",
    genre: "CREATIVE CODING",
    cta: "VIEW ARCHIVE",
    url: "https://github.com/Chan-nie",
    coverSrc: "./assets/creative-coding-cover.png",
    spineSrc: "./assets/creative-coding-spine.png",
    problem:
      "Writeup coming soon — outline the visual/interactive experiment and the problem or aesthetic goal you set out to explore.",
    whatIDid:
      "Writeup coming soon — document the rendering/animation approach, shaders/canvas/motion logic, and iterations.",
    outcome:
      "Writeup coming soon — summarize what shipped and what you learned.",
  },
  {
    id: "spacemission",
    title: "Space Mission Analysis Tool",
    subtitle: "TEAM OF 3 · PYTHON + PANDAS · HAND-CODED, NO AI",
    yearPos: 2023.6,
    yearLabel: "2023",
    genre: "PYTHON DATA CLI",
    cta: "VIEW ON GITHUB",
    url: "https://github.com/Chan-nie",
    coverSrc: "./assets/space-mission-cover.png",
    spineSrc: "./assets/space-mission-spine.png",
    problem:
      "Raw mission data is messy. We wanted a way to organize and filter it into clean, usable output without someone manually digging through it each time.",
    whatIDid:
      "Team of 3, built in Jupyter Notebook using Python. We split the work evenly where each person owned 10 numbered analysis tools, so a user could type in a number and get the corresponding clean output. I wrote analysis tools 1–10, plus the user login code, all hand-coded myself.",
    outcome:
      "A working tool where messy data goes in and structured output comes out on command. It's real evidence of my Python and data-handling skills and of working as part of an equal three-way split on a team.",
  },
  {
    id: "hardwaresetup",
    title: "Hardware Setup",
    subtitle: "EYE RECOGNITION ACCESS SYSTEM · ARCHIVAL CASE 05",
    yearPos: 2025.2,
    yearLabel: "2025",
    genre: "HARDWARE & SYSTEMS",
    cta: "VIEW ARCHIVE",
    url: "https://github.com/Chan-nie",
    coverSrc: "./assets/hardware-setup-cover.png",
    spineSrc: "./assets/hardware-setup-spine.png",
    problem:
      "Writeup coming soon — outline the hardware environment, wiring/setup constraints, and what problem this setup solved.",
    whatIDid:
      "Writeup coming soon — document your hands-on build steps, components, and configuration details.",
    outcome:
      "Writeup coming soon — summarize the resulting setup and what it enabled.",
  },
  {
    id: "portfolio",
    title: "Personal Portfolio Build",
    subtitle: "CAPSTONE PORTFOLIO · EVIDENCE-FIRST ARCHITECTURE",
    yearPos: 2025.8,
    yearLabel: "2025",
    genre: "FRONTEND & CAPSTONE",
    cta: "OPEN PORTFOLIO SITE",
    url: "https://github.com/Chan-nie/Sinchan-Portfolio",
    coverSrc: "./assets/live-portfolio-cover.png",
    spineSrc: "./assets/live-portfolio-spine.png",
    problem:
      'My old portfolio worked, but the writing was vague. Lines like "20+ certifications in Azure, GitHub, and web technologies" sounded impressive but proved nothing because no source, no way to check. So as a part of the capstone project, I wanted to show what, why and how did I do it. I needed to show my front-end claim.',
    whatIDid:
      'I went through the site line by line and cut anything that could describe anyone\'s project. Where I claimed a skill or cert, I named the actual source instead of just asserting it—for example, swapping the vague certifications line for the specific LinkedIn Learning path ("Explore a Career in Front-End Web Development"), which covers creating and deploying web pages, matching what the site itself demonstrates.',
    outcome:
      "The site now backs its own claims instead of just stating them. Next up is adding an AI assistant to help recruiters evaluate role fit, plus certification filtering.",
  },
  {
    id: "safecart",
    title: "SafeCart",
    subtitle: "TEAM OF 3 · REACT, FIREBASE, ANTHROPIC VISION API",
    yearPos: 2026.3,
    yearLabel: "2026",
    genre: "REACT + FIREBASE + AI",
    cta: "OPEN SAFECART",
    url: "https://github.com/Chan-nie",
    coverSrc: "./assets/safecart-cover.png",
    spineSrc: "./assets/safecart-spine.png",
    problem:
      "People with health conditions or food allergies often have to spend time checking ingredient lists and nutrition labels before buying a product. The information is there, but it is not always easy to understand quickly, especially while shopping.",
    whatIDid:
      "Team of 3, built as a web application using React, Firebase, and AI-powered analysis. We worked together on the overall product, with each person contributing to different parts of the app. I was involved in the design, frontend development, Firebase integration, and implementing features that provide personalized recommendations based on a user's health conditions and allergies. Users can select conditions like Diabetes, High Cholesterol, and Hypertension, along with allergies such as Dairy, Gluten, and Nuts, and receive tailored product insights.",
    outcome:
      "A working prototype that turns product information into clear, personalized guidance. Instead of manually checking every ingredient and nutrition label, users receive simple recommendations and warnings based on their profile. The project gave me experience working in a team while combining frontend development, databases, AI integration, and user-centered design to solve a real-world problem.",
  },
  {
    id: "connectify",
    title: "Connectify",
    subtitle: "SEMESTER TEAM PROJECT (3 PEOPLE) · BUILT VIA LOVABLE AI",
    yearPos: 2026.7,
    yearLabel: "2026",
    genre: "PRODUCT & PROMPTING",
    cta: "OPEN CONNECTIFY",
    url: "https://github.com/Chan-nie",
    coverSrc: "./assets/connectify-cover.png",
    spineSrc: "./assets/connectify-spine.png",
    problem:
      "Most matching apps connect people who are already sharing the same interests and with same background. That keeps people in the same social bubble with no real exposure to difference. As a part of my semester project, my team (2 others) and I wanted to build something that pushed against matching people across different interests and backgrounds, not just similar ones.",
    whatIDid:
      "This was a last-minute team project. My role was frontend but built through Lovable AI rather than hand coded. I built through prompting and iteration and prompted it to fix bugs. I didn't write or edit the underlying code directly.",
    outcome:
      "Connectify is a web app that helps users track how varied their connections are, instead of optimizing for sameness. It sits in my portfolio as secondary work, framed honestly as product-and-prompting work rather than hand-coded frontend, since that's what happened.",
  },
];

const TOTAL_TAPES = FILMS.length; // 6 tapes (0..5)
const MIN_YEAR = 2022;
const MAX_YEAR = 2026;

const INK_SPECS: [number, number, number][] = [
  [150, 330, 0],
  [340, 600, 120],
  [250, 120, 220],
  [90, 760, 300],
  [400, 250, 360],
  [260, 860, 420],
  [230, 470, 180],
];

function clampTarget(val: number) {
  return Math.max(0, Math.min(TOTAL_TAPES - 1, val));
}

function smoothstep(t: number) {
  const c = Math.max(0, Math.min(1, t));
  return c * c * (3 - 2 * c);
}

export default function VhsProjectsArchive() {
  const probeRef = useRef<HTMLDivElement | null>(null);
  const tapeRefs = useRef<(HTMLDivElement | null)[]>([]);
  const spRefs = useRef<(HTMLDivElement | null)[]>([]);
  const cvRefs = useRef<(HTMLDivElement | null)[]>([]);
  const playRingRef = useRef<HTMLButtonElement | null>(null);
  const timelineRef = useRef<HTMLDivElement | null>(null);
  const timelineDotRef = useRef<HTMLDivElement | null>(null);
  const cursorRef = useRef<HTMLDivElement | null>(null);
  const detailRef = useRef<HTMLDivElement | null>(null);
  const circleRefs = useRef<(SVGCircleElement | null)[]>([]);

  const capTitleRef = useRef<HTMLDivElement | null>(null);
  const capSubRef = useRef<HTMLDivElement | null>(null);
  const capMetaRef = useRef<HTMLDivElement | null>(null);

  const [activeIdx, setActiveIdx] = useState(1);
  const [detailFilm, setDetailFilm] = useState<ProjectCase | null>(null);
  const [detailVisible, setDetailVisible] = useState(false);

  const stateRef = useRef({
    s: 1,
    T: 1,
    activeFilmIndex: 1,
    dotYear: FILMS[1].yearPos,
    dragging: false,
    dragMoved: false,
    dragStartX: 0,
    dragStartT: 1,
    hoveredTape: -1,
    lifts: new Float32Array(TOTAL_TAPES),
    mx: typeof window !== "undefined" ? window.innerWidth * 0.5 : 640,
    my: typeof window !== "undefined" ? window.innerHeight * 0.35 : 300,
    curX: typeof window !== "undefined" ? window.innerWidth * 0.5 : 640,
    curY: typeof window !== "undefined" ? window.innerHeight * 0.35 : 300,
    tiltX: 0,
    tiltY: 0,
    detailOpen: false,
    wheelTimer: undefined as number | undefined,
  });

  useEffect(() => {
    FILMS.forEach((f) => {
      const cImg = new Image();
      cImg.src = f.coverSrc;
      const sImg = new Image();
      sImg.src = f.spineSrc;
    });
  }, []);

  // Smooth vertical roll transition while sliding horizontally
  const swapCaptionLine = (
    maskEl: HTMLDivElement | null,
    text: string,
    dir: number,
    className: string
  ) => {
    if (!maskEl) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const prevSpans = Array.from(maskEl.querySelectorAll<HTMLElement>("[data-cap]"));
    const nextSpan = document.createElement("span");
    nextSpan.dataset.cap = "1";
    nextSpan.className = className;
    nextSpan.textContent = text;
    maskEl.appendChild(nextSpan);

    if (reduced) {
      prevSpans.forEach((el) => el.remove());
      return;
    }

    const enterFrom = dir >= 0 ? "108%" : "-108%";
    const exitTo = dir >= 0 ? "-108%" : "108%";

    nextSpan.animate(
      [{ transform: `translateY(${enterFrom})` }, { transform: "translateY(0%)" }],
      { duration: 680, easing: "cubic-bezier(0.2, 0.8, 0.2, 1)", fill: "both" }
    );

    prevSpans.forEach((el) => {
      const anim = el.animate(
        [{ transform: "translateY(0%)" }, { transform: `translateY(${exitTo})` }],
        { duration: 680, easing: "cubic-bezier(0.2, 0.8, 0.2, 1)", fill: "both" }
      );
      anim.onfinish = () => el.remove();
    });
  };

  useEffect(() => {
    swapCaptionLine(capTitleRef.current, FILMS[1].title, 1, "vh-cap-title");
    swapCaptionLine(capSubRef.current, FILMS[1].subtitle, 1, "vh-lbl vh-cap-sub");
    swapCaptionLine(
      capMetaRef.current,
      `${FILMS[1].yearLabel} — ${FILMS[1].genre}`,
      1,
      "vh-cap-meta"
    );
  }, []);

  useEffect(() => {
    let rafId = 0;
    let lastTime = performance.now();
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      const st = stateRef.current;

      const H = probeRef.current?.offsetHeight || 280;
      const isMobile = window.innerWidth <= 767;
      const ws = (H * 142) / 840;
      const d = (H * 474) / 900;
      const gap = H * 0.04;
      const U = isMobile ? H * 1.15 : H * 1.45;
      const P = 1400;

      document.documentElement.style.setProperty("--vh-ws", `${ws.toFixed(2)}px`);
      document.documentElement.style.setProperty("--vh-d", `${d.toFixed(2)}px`);

      if (!st.dragging) {
        st.T = clampTarget(st.T);
      }

      if (reduced) {
        st.s = st.T;
      } else {
        const k = st.dragging ? 18 : 5.2;
        st.s += (st.T - st.s) * (1 - Math.exp(-k * dt));
      }

      const nextIdx = clampTarget(Math.round(st.s));
      if (nextIdx !== st.activeFilmIndex) {
        const dir = nextIdx > st.activeFilmIndex ? 1 : -1;
        st.activeFilmIndex = nextIdx;
        setActiveIdx(nextIdx);
        swapCaptionLine(capTitleRef.current, FILMS[nextIdx].title, dir, "vh-cap-title");
        swapCaptionLine(capSubRef.current, FILMS[nextIdx].subtitle, dir, "vh-lbl vh-cap-sub");
        swapCaptionLine(
          capMetaRef.current,
          `${FILMS[nextIdx].yearLabel} — ${FILMS[nextIdx].genre}`,
          dir,
          "vh-cap-meta"
        );
      }

      const maxU = 3 * U;
      const steps = Math.ceil(maxU / 2) + 1;
      const XS = new Float32Array(steps);
      let acc = 0;
      for (let i = 1; i < steps; i++) {
        const uVal = i * 2;
        acc += 2 / (1 + Math.pow(uVal / U, 1.6));
        XS[i] = acc;
      }
      const xsc = (uVal: number) => {
        const idx = Math.min(steps - 1, Math.floor(Math.abs(uVal) / 2));
        return Math.sign(uVal) * XS[idx];
      };

      const W = window.innerWidth;
      const cy = window.innerHeight * (isMobile ? 0.36 : 0.35);
      const settled = Math.abs(st.T - st.s) < 0.3 && !st.detailOpen;
      const onCover =
        settled &&
        Math.abs(st.mx - W / 2) < 0.55 * d &&
        Math.abs(st.my - cy) < 0.55 * H;

      let targetTiltY = ((st.mx - W / 2) / W) * 4;
      let targetTiltX = 0;
      if (onCover) {
        targetTiltY = ((st.mx - W / 2) / (0.55 * d)) * 7;
        targetTiltX = -((st.my - cy) / (H / 2)) * 4;
      }
      const tiltEase = reduced ? 1 : 1 - Math.exp(-7 * dt);
      st.tiltY += (targetTiltY - st.tiltY) * tiltEase;
      st.tiltX += (targetTiltX - st.tiltX) * tiltEase;

      let settledOnCenter = false;
      let hoveringSpine = false;

      for (let v = 0; v < TOTAL_TAPES; v++) {
        const tapeEl = tapeRefs.current[v];
        if (!tapeEl) continue;

        const r = v - st.s;
        const o = smoothstep(Math.max(0, 1 - Math.abs(r)));
        const B =
          Math.abs(r) < 1
            ? (r + Math.sin(Math.PI * r) / Math.PI) / 2
            : Math.sign(r) * 0.5;
        const u = r * (ws + gap) + (d - ws + 1.4 * gap) * B;

        tapeEl.style.display = "";

        const wantLift = st.hoveredTape === v && Math.abs(r) > 0.5 ? 1 : 0;
        st.lifts[v] +=
          (wantLift - st.lifts[v]) * (reduced ? 1 : 1 - Math.exp(-12 * dt));
        if (wantLift && !st.detailOpen) hoveringSpine = true;

        const sc = 1 / (1 + Math.pow(Math.abs(u) / U, 1.6));
        const k = 1 / sc;
        const z = P * (1 - k) + o * H * 0.08;
        const x = xsc(u) * k;
        const y =
          (H * 0.5 * (1 - sc) * 0.38 + o * H * 0.01 - st.lifts[v] * H * 0.045) * k;

        const rotY =
          Math.sign(u) * Math.min(1, Math.abs(u) / U) * 24 * (1 - o) -
          90 * o +
          st.tiltY * o;
        const rotX = st.tiltX * o;

        tapeEl.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(
          2
        )}px, ${z.toFixed(2)}px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(
          2
        )}deg)`;
        tapeEl.style.zIndex = String(Math.round(3000 + z));

        const spEl = spRefs.current[v];
        const cvEl = cvRefs.current[v];
        if (spEl) {
          spEl.style.setProperty(
            "--shade",
            Math.min(0.52, o * 0.45 + (1 - sc) * 0.28).toFixed(3)
          );
        }
        if (cvEl) {
          cvEl.style.setProperty("--shade", ((1 - o) * 0.78).toFixed(3));
        }

        if (Math.abs(r) < 0.25 && settled) settledOnCenter = true;
      }

      if (playRingRef.current) {
        const ringScale = st.detailOpen
          ? 0
          : smoothstep(Math.max(0, 1 - Math.abs(st.T - st.s) * 3));
        const ringLeft = W / 2;
        const ringTop = cy;
        playRingRef.current.style.transform = `translate3d(${ringLeft.toFixed(
          1
        )}px, ${ringTop.toFixed(1)}px, 0) scale(${ringScale.toFixed(3)})`;
        playRingRef.current.style.opacity = ringScale > 0.02 ? "1" : "0";
        playRingRef.current.style.pointerEvents =
          ringScale > 0.5 && !st.detailOpen ? "auto" : "none";
      }

      if (timelineDotRef.current) {
        const floorIdx = clampTarget(Math.floor(st.s));
        const ceilIdx = clampTarget(floorIdx + 1);
        const frac = Math.max(0, Math.min(1, st.s - floorIdx));
        const yA = FILMS[floorIdx].yearPos;
        const yB = FILMS[ceilIdx].yearPos;
        const targetYear = yA + (yB - yA) * frac;

        if (Math.abs(targetYear - st.dotYear) > 6 || reduced) {
          st.dotYear = targetYear;
        } else {
          st.dotYear += (targetYear - st.dotYear) * (1 - Math.exp(-14 * dt));
        }
        const pct =
          Math.max(0, Math.min(1, (st.dotYear - MIN_YEAR) / (MAX_YEAR - MIN_YEAR))) *
          100;
        timelineDotRef.current.style.left = `${pct.toFixed(2)}%`;
      }

      if (cursorRef.current) {
        const curEase = reduced ? 1 : 1 - Math.exp(-16 * dt);
        st.curX += (st.mx - st.curX) * curEase;
        st.curY += (st.my - st.curY) * curEase;
        cursorRef.current.style.transform = `translate3d(${st.curX.toFixed(
          1
        )}px, ${st.curY.toFixed(1)}px, 0)`;

        const hitEl = document.elementFromPoint(st.mx, st.my);
        const overBtn = Boolean(
          hitEl?.closest('[data-vh-cursor="btn"], a, button')
        );
        const overCover = Boolean(hitEl?.closest(".vh-cv"));

        cursorRef.current.classList.toggle(
          "is-open",
          !st.detailOpen && (onCover || (settledOnCenter && overCover))
        );
        cursorRef.current.classList.toggle(
          "is-spine",
          !st.detailOpen && !onCover && hoveringSpine
        );
        cursorRef.current.classList.toggle(
          "is-btn",
          !st.detailOpen && !onCover && overBtn
        );
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const openDetail = (film: ProjectCase, tapeIdx?: number) => {
    const st = stateRef.current;
    if (st.detailOpen) return;
    st.detailOpen = true;
    const targetIdx =
      typeof tapeIdx === "number"
        ? clampTarget(tapeIdx)
        : clampTarget(Math.round(st.T));
    st.T = targetIdx;
    st.s = targetIdx;
    setActiveIdx(targetIdx);
    setDetailFilm(film);
    setDetailVisible(true);

    requestAnimationFrame(() => {
      const sheet = detailRef.current;
      if (!sheet) return;
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      const cvRect = cvRefs.current[targetIdx]?.getBoundingClientRect();
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const topInset = cvRect ? Math.max(0, cvRect.top) : 120;
      const rightInset = cvRect ? Math.max(0, vw - cvRect.right) : 400;
      const bottomInset = cvRect ? Math.max(0, vh - cvRect.bottom) : 120;
      const leftInset = cvRect ? Math.max(0, cvRect.left) : 400;

      sheet.animate(
        [
          {
            clipPath: `inset(${topInset}px ${rightInset}px ${bottomInset}px ${leftInset}px round 3px)`,
          },
          { clipPath: "inset(0px 0px 0px 0px round 0px)" },
        ],
        {
          duration: reduced ? 1 : 1050,
          easing: "cubic-bezier(0.76, 0, 0.18, 1)",
          fill: "both",
        }
      );

      sheet.querySelectorAll<HTMLElement>(".vh-line-inner").forEach((line, i) => {
        line.animate(
          [{ transform: "translateY(110%)" }, { transform: "translateY(0%)" }],
          {
            duration: reduced ? 1 : 900,
            delay: reduced ? 0 : 620 + i * 75,
            easing: "cubic-bezier(0.2, 0.8, 0.2, 1)",
            fill: "both",
          }
        );
      });

      circleRefs.current.forEach((circle, i) => {
        if (!circle) return;
        const delayMs = INK_SPECS[i][2];
        const anim = circle.animate([{ r: "0" }, { r: "720" }], {
          duration: reduced ? 1 : 1250,
          delay: reduced ? 0 : 520 + delayMs,
          easing: "cubic-bezier(0.22, 1, 0.36, 1)",
          fill: "both",
        });
        if (reduced) anim.currentTime = 5000;
      });
    });
  };

  const closeDetail = () => {
    const st = stateRef.current;
    const sheet = detailRef.current;
    if (!st.detailOpen || !sheet) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const targetIdx = clampTarget(Math.round(st.s));
    const cvRect = cvRefs.current[targetIdx]?.getBoundingClientRect();
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const topInset = cvRect ? Math.max(0, cvRect.top) : 120;
    const rightInset = cvRect ? Math.max(0, vw - cvRect.right) : 400;
    const bottomInset = cvRect ? Math.max(0, vh - cvRect.bottom) : 120;
    const leftInset = cvRect ? Math.max(0, cvRect.left) : 400;

    const anim = sheet.animate(
      [
        { clipPath: "inset(0px 0px 0px 0px round 0px)" },
        {
          clipPath: `inset(${topInset}px ${rightInset}px ${bottomInset}px ${leftInset}px round 3px)`,
        },
      ],
      {
        duration: reduced ? 1 : 850,
        easing: "cubic-bezier(0.76, 0, 0.18, 1)",
        fill: "both",
      }
    );

    anim.onfinish = () => {
      sheet.getAnimations().forEach((a) => a.cancel());
      setDetailVisible(false);
      st.detailOpen = false;
    };
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (stateRef.current.detailOpen) {
        if (e.key === "Escape") closeDetail();
        return;
      }
      if (e.key === "ArrowLeft") {
        stateRef.current.T = clampTarget(stateRef.current.T - 1);
      }
      if (e.key === "ArrowRight") {
        stateRef.current.T = clampTarget(stateRef.current.T + 1);
      }
      if (e.key === "Enter") {
        const idx = clampTarget(stateRef.current.activeFilmIndex);
        openDetail(FILMS[idx], idx);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const handleTimelineClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (stateRef.current.detailOpen || !timelineRef.current) return;
    const rect = timelineRef.current.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const targetYear = MIN_YEAR + ratio * (MAX_YEAR - MIN_YEAR);

    let bestIdx = 0;
    let bestDist = Infinity;
    FILMS.forEach((f, idx) => {
      const dist = Math.abs(f.yearPos - targetYear);
      if (dist < bestDist) {
        bestDist = dist;
        bestIdx = idx;
      }
    });
    stateRef.current.T = bestIdx;
  };

  return (
    <div
      onPointerMove={(e) => {
        const st = stateRef.current;
        st.mx = e.clientX;
        st.my = e.clientY;
        if (!st.dragging || st.detailOpen) return;
        const dx = e.clientX - st.dragStartX;
        if (Math.abs(dx) > 5) st.dragMoved = true;
        const H = probeRef.current?.offsetHeight || 280;
        const ws = (H * 142) / 840;
        const gap = H * 0.04;
        st.T = clampTarget(st.dragStartT - dx / (ws + gap));
      }}
      onPointerDown={(e) => {
        const st = stateRef.current;
        if (st.detailOpen) return;
        const target = e.target as HTMLElement;
        if (target.closest("button, a, #vh-timeline")) return;
        st.dragging = true;
        st.dragMoved = false;
        st.dragStartX = e.clientX;
        st.dragStartT = st.T;
      }}
      onPointerUp={() => {
        const st = stateRef.current;
        if (!st.dragging) return;
        st.dragging = false;
        if (st.dragMoved) st.T = clampTarget(Math.round(st.T));
      }}
      onWheel={(e) => {
        const st = stateRef.current;
        if (st.detailOpen) return;
        const H = probeRef.current?.offsetHeight || 280;
        const ws = (H * 142) / 840;
        const gap = H * 0.04;
        const delta =
          Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
        st.T = clampTarget(st.T + (delta / (ws + gap)) * 0.5);
        window.clearTimeout(st.wheelTimer);
        st.wheelTimer = window.setTimeout(() => {
          st.T = clampTarget(Math.round(st.T));
        }, 160);
      }}
      className="vh-archive relative h-screen w-screen overflow-hidden bg-[#f3edec] text-[#171821] select-none"
      style={
        {
          "--vh-paper": "#f3edec",
          "--vh-raised": "#faf6f5",
          "--vh-ink": "#171821",
          "--vh-muted": "#5c5f70",
          "--vh-rose": "#e8b4b8",
          "--vh-rose-deep": "#b5676d",
          "--vh-serenity": "#8fa3c7",
          "--vh-serenity-deep": "#4a5f82",
          "--vh-rule": "rgba(23, 24, 33, 0.85)",
          "--vh-ease": "cubic-bezier(0.2, 0.8, 0.2, 1)",
          "--vh-H": "min(36vh, 26vw)",
          "--vh-cy": "35%",
        } as React.CSSProperties
      }
    >
      <style jsx>{`
        .vh-archive {
          font-family: "Inter Tight", system-ui, sans-serif;
          -webkit-font-smoothing: antialiased;
        }
        @media (pointer: fine) {
          .vh-archive,
          .vh-archive * {
            cursor: none;
          }
        }
        .vh-lbl {
          font-family: "Inter Tight", system-ui, sans-serif;
          font-weight: 600;
          font-size: 10.5px;
          line-height: 1.2;
          letter-spacing: 0.14em;
          text-transform: uppercase;
        }
        .vh-box {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          height: 21px;
          padding: 0 8px;
          border: 1px solid var(--vh-rule);
        }
        .vh-grain {
          position: fixed;
          inset: 0;
          z-index: 40;
          pointer-events: none;
          mix-blend-mode: multiply;
          opacity: 0.45;
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='220' viewBox='0 0 220 220'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix type='matrix' values='0 0 0 0 .25 0 0 0 0 .26 0 0 0 0 .33 0 0 0 .18 0'/%3E%3C/filter%3E%3Crect width='220' height='220' filter='url(%23n)'/%3E%3C/svg%3E");
          background-size: 220px 220px;
        }
        .vh-sanskrit {
          position: fixed;
          z-index: 1;
          pointer-events: none;
          writing-mode: vertical-rl;
          font-family: "Noto Sans Devanagari", serif;
          font-weight: 800;
          font-size: min(24vh, 15.5vw);
          line-height: 1.02;
          letter-spacing: 0.02em;
          color: transparent;
          -webkit-text-fill-color: transparent;
          background-image: radial-gradient(
              circle at 50% 50%,
              rgba(74, 95, 130, 0.52) 0 36%,
              transparent 40%
            ),
            linear-gradient(rgba(143, 163, 199, 0.28), rgba(232, 180, 184, 0.24));
          background-size: 3px 3px, 100% 100%;
          -webkit-background-clip: text;
          background-clip: text;
        }
        .vh-face {
          position: absolute;
          top: calc(var(--vh-H) / -2);
          height: var(--vh-H);
          backface-visibility: hidden;
          border-radius: 2px;
          overflow: hidden;
          background-color: #faf6f5;
          background-repeat: no-repeat;
          background-position: center center;
          background-size: 114% 114%;
        }
        .vh-face::after {
          content: "";
          position: absolute;
          inset: 0;
          background: #171821;
          opacity: var(--shade, 0);
          pointer-events: none;
        }
        .vh-sp {
          width: var(--vh-ws, 56px);
          left: calc(var(--vh-ws, 56px) / -2);
          transform: translateZ(calc(var(--vh-d, 180px) / 2));
        }
        .vh-cv {
          width: var(--vh-d, 180px);
          left: calc(var(--vh-d, 180px) / -2);
          transform: rotateY(90deg) translateZ(calc(var(--vh-ws, 56px) / 2));
          box-shadow: 0 28px 50px -24px rgba(23, 24, 33, 0.45);
        }
        :global(.vh-cap-title) {
          font-family: "Inter Tight", system-ui, sans-serif;
          font-weight: 600;
          font-size: clamp(24px, 2.8vw, 38px);
          line-height: 1.22;
          letter-spacing: -0.015em;
          color: #4a5f82;
          white-space: nowrap;
        }
        :global(.vh-cap-sub) {
          color: #b5676d;
          font-size: 9.5px;
          letter-spacing: 0.2em;
        }
        :global(.vh-cap-meta) {
          font-family: "Inter Tight", system-ui, sans-serif;
          font-weight: 500;
          font-size: 10.5px;
          line-height: 1.25;
          letter-spacing: 0.08em;
          color: #171821;
          text-transform: uppercase;
        }
        .vh-cursor__ring {
          position: absolute;
          inset: 0;
          border-radius: 999px;
          border: 1.5px solid #171821;
          transition: transform 0.5s var(--vh-ease),
            background-color 0.4s var(--vh-ease),
            border-color 0.4s var(--vh-ease);
        }
        .vh-cursor__dot {
          width: 6px;
          height: 6px;
          border-radius: 999px;
          background: #171821;
          transition: transform 0.4s var(--vh-ease), opacity 0.4s var(--vh-ease);
        }
        .vh-cursor__label {
          position: relative;
          z-index: 2;
          font-family: "Inter Tight", system-ui, sans-serif;
          font-weight: 600;
          font-size: 10px;
          letter-spacing: 0.14em;
          color: #faf6f5;
          opacity: 0;
          transform: scale(0.7);
          transition: opacity 0.45s var(--vh-ease), transform 0.45s var(--vh-ease);
          text-align: center;
        }
        .vh-cursor.is-open .vh-cursor__ring {
          transform: scale(1.75);
          background: #4a5f82;
          border-color: #4a5f82;
        }
        .vh-cursor.is-open .vh-cursor__dot {
          opacity: 0;
          transform: scale(0);
        }
        .vh-cursor.is-open .vh-cursor__label {
          opacity: 1;
          transform: scale(1);
        }
        .vh-cursor.is-spine .vh-cursor__ring {
          transform: scale(0.72);
        }
        .vh-cursor.is-btn .vh-cursor__ring {
          transform: scale(0.55);
        }
        .vh-cursor.is-btn .vh-cursor__dot {
          opacity: 0;
        }
        @media (max-width: 767px) {
          .vh-archive {
            --vh-H: min(44vw, 28svh);
            --vh-cy: 36%;
          }
          .vh-sanskrit {
            font-size: 24vw;
            opacity: 0.8;
          }
          :global(.vh-cap-title) {
            font-size: 23px;
          }
        }
      `}</style>

      <div
        ref={probeRef}
        className="pointer-events-none fixed invisible"
        style={{ height: "var(--vh-H)" }}
      />
      <div className="vh-grain" aria-hidden="true" />

      {/* Top bar */}
      <header className="fixed inset-x-0 top-0 z-30 flex h-[60px] items-center justify-between px-4 text-[#4a5f82] md:h-[72px] md:px-9">
        <div className="flex items-center gap-4">
          <a href="#top" className="vh-lbl" data-vh-cursor="btn">
            SINCHAN SUVARNA
          </a>
          <span className="h-[1px] w-[22px] bg-[#b5676d] md:w-[40px]" aria-hidden="true" />
          <span className="vh-lbl text-[#b5676d]">PROJECT ARCHIVE</span>
        </div>

        <div className="flex items-center gap-4">
          <nav className="hidden items-center gap-4 xl:flex" aria-label="Projects">
            {FILMS.map((film, idx) => (
              <button
                key={film.id}
                type="button"
                onClick={() => {
                  stateRef.current.T = idx;
                }}
                className="vh-lbl transition-opacity hover:opacity-65"
                data-vh-cursor="btn"
              >
                {film.title}
              </button>
            ))}
          </nav>
          <button
            type="button"
            onClick={() => openDetail(FILMS[activeIdx], activeIdx)}
            aria-label="Inspect active project"
            className="flex h-[12px] w-[26px] flex-col justify-between"
            data-vh-cursor="btn"
          >
            <span className="block h-[1.5px] w-full bg-[#4a5f82]" />
            <span className="block h-[1.5px] w-full bg-[#4a5f82]" />
          </button>
        </div>
      </header>

      {/* Halftone Sanskrit Columns — shifted lower & larger */}
      <div className="vh-sanskrit left-[2.2vw] top-[22vh]" aria-hidden="true">
        शिव
      </div>
      <div className="vh-sanskrit right-[2.2vw] top-[19vh]" aria-hidden="true">
        शक्ति
      </div>

      {/* Floor shadow */}
      <div
        className="pointer-events-none fixed left-1/2 z-[2] -translate-x-1/2"
        style={{
          top: "calc(var(--vh-cy) + var(--vh-H) * 0.48)",
          width: "min(92vw, calc(var(--vh-H) * 3.4))",
          height: "calc(var(--vh-H) * 0.24)",
          background:
            "radial-gradient(50% 50% at 50% 40%, rgba(23,24,33,0.22), rgba(232,180,184,0.14) 55%, transparent 72%)",
        }}
        aria-hidden="true"
      />

      {/* 3D Curved VHS Shelf — 6 Projects */}
      <section
        aria-label="Curved VHS Project Shelf"
        className="fixed inset-x-0 z-10"
        style={{
          top: "calc(var(--vh-cy) - var(--vh-H) / 2 - 40px)",
          height: "calc(var(--vh-H) + 80px)",
          perspective: "1400px",
          perspectiveOrigin: "50% 50%",
          touchAction: "pan-y",
        }}
      >
        <div
          className="absolute left-1/2 top-1/2 h-0 w-0"
          style={{ transformStyle: "preserve-3d" }}
        >
          {FILMS.map((film, v) => (
            <div
              key={film.id}
              ref={(el) => {
                tapeRefs.current[v] = el;
              }}
              onPointerEnter={() => {
                stateRef.current.hoveredTape = v;
              }}
              onPointerLeave={() => {
                if (stateRef.current.hoveredTape === v) {
                  stateRef.current.hoveredTape = -1;
                }
              }}
              onClick={() => {
                const st = stateRef.current;
                if (st.dragMoved || st.detailOpen) return;
                const r = v - st.s;
                if (Math.abs(r) < 0.45) {
                  openDetail(film, v);
                } else {
                  st.T = v;
                }
              }}
              className="absolute left-0 top-0 h-0 w-0"
              style={{ transformStyle: "preserve-3d" }}
            >
              <div
                ref={(el) => {
                  spRefs.current[v] = el;
                }}
                className="vh-face vh-sp"
                style={{ backgroundImage: `url("${film.spineSrc}")` }}
              />
              <div
                ref={(el) => {
                  cvRefs.current[v] = el;
                }}
                className="vh-face vh-cv"
                style={{ backgroundImage: `url("${film.coverSrc}")` }}
              />
            </div>
          ))}
        </div>
      </section>

      {/* Play / Open Ring centered over active cover */}
      <button
        ref={playRingRef}
        type="button"
        onClick={() => openDetail(FILMS[activeIdx], activeIdx)}
        aria-label="Open project details"
        data-vh-cursor="btn"
        className="fixed left-0 top-0 z-[22] -ml-[21px] -mt-[21px] flex h-[42px] w-[42px] items-center justify-center rounded-full border border-[#4a5f82] bg-[#faf6f5]/95 shadow-md"
      >
        <svg viewBox="0 0 12 12" className="ml-[2px] h-3 w-3 fill-[#4a5f82]" aria-hidden="true">
          <path d="M2 1L11 6 2 11Z" />
        </svg>
      </button>

      {/* Caption with smooth vertical scroll roll and space above timeline */}
      <div
        aria-live="polite"
        className="pointer-events-none fixed left-1/2 z-20 grid -translate-x-1/2 justify-items-center gap-[7px] text-center"
        style={{ top: "calc(var(--vh-cy) + var(--vh-H) / 2 + 2.8vh)" }}
      >
        <div
          ref={capTitleRef}
          className="relative flex min-h-[34px] w-[min(82vw,640px)] items-center justify-center overflow-hidden md:min-h-[48px]"
        />
        <div
          ref={capSubRef}
          className="relative flex min-h-[16px] w-[min(82vw,640px)] items-center justify-center overflow-hidden"
        />
        <span className="h-[1px] w-[18px] bg-[#b5676d]" aria-hidden="true" />
        <div
          ref={capMetaRef}
          className="relative flex min-h-[16px] w-[min(82vw,640px)] items-center justify-center overflow-hidden"
        />
      </div>

      {/* Arrows */}
      <button
        type="button"
        onClick={() => {
          if (!stateRef.current.detailOpen) {
            stateRef.current.T = clampTarget(stateRef.current.T - 1);
          }
        }}
        aria-label="Previous project"
        data-vh-cursor="btn"
        className="fixed bottom-[132px] left-4 z-[25] flex h-[42px] w-[42px] items-center justify-center text-[#4a5f82] transition-transform duration-200 hover:scale-105 md:bottom-auto md:left-[calc(50%-min(20vw,260px)-21px)] md:top-[calc(var(--vh-cy)+var(--vh-H)/2+2.8vh+clamp(17px,1.6vw,24px)-21px)]"
      >
        <svg viewBox="0 0 24 12" className="h-3 w-6 fill-none stroke-current" strokeWidth="1.3">
          <path d="M6 1L1 6l5 5M1 6h23" />
        </svg>
      </button>

      <button
        type="button"
        onClick={() => {
          if (!stateRef.current.detailOpen) {
            stateRef.current.T = clampTarget(stateRef.current.T + 1);
          }
        }}
        aria-label="Next project"
        data-vh-cursor="btn"
        className="fixed bottom-[132px] right-4 z-[25] flex h-[42px] w-[42px] items-center justify-center text-[#4a5f82] transition-transform duration-200 hover:scale-105 md:bottom-auto md:left-[calc(50%+min(20vw,260px)-21px)] md:right-auto md:top-[calc(var(--vh-cy)+var(--vh-H)/2+2.8vh+clamp(17px,1.6vw,24px)-21px)]"
      >
        <svg viewBox="0 0 24 12" className="h-3 w-6 fill-none stroke-current" strokeWidth="1.3">
          <path d="M18 1l5 5-5 5M23 6H1" />
        </svg>
      </button>

      {/* Timeline Ruler 2022 - 2026 */}
      <div
        id="vh-timeline"
        ref={timelineRef}
        onClick={handleTimelineClick}
        role="slider"
        aria-label="Project timeline 2022 to 2026"
        aria-valuemin={2022}
        aria-valuemax={2026}
        aria-valuenow={Math.round(FILMS[activeIdx].yearPos)}
        tabIndex={0}
        data-vh-cursor="btn"
        className="fixed inset-x-4 bottom-[52px] z-[25] h-[40px] md:inset-x-9 md:bottom-[58px]"
      >
        <div className="absolute inset-x-0 top-[12px] h-[1px] bg-[#4a5f82]/70" />
        {Array.from({ length: 17 }).map((_, i) => {
          const y = MIN_YEAR + i * 0.25;
          const pct = ((y - MIN_YEAR) / (MAX_YEAR - MIN_YEAR)) * 100;
          const isMajor = Number.isInteger(y);
          return (
            <div key={y}>
              <div
                style={{ left: `${pct}%` }}
                className={`absolute top-[12px] w-[1px] -translate-x-[0.5px] bg-[#4a5f82] ${
                  isMajor ? "h-[13px] opacity-75" : "h-[7px] opacity-35"
                }`}
              />
              {isMajor && (
                <span
                  style={{ left: `${pct}%` }}
                  className={`absolute top-[28px] text-[9.5px] font-medium text-[#4a5f82] ${
                    y === MIN_YEAR
                      ? "translate-x-0"
                      : y === MAX_YEAR
                      ? "-translate-x-full"
                      : "-translate-x-1/2"
                  }`}
                >
                  {y}
                </span>
              )}
            </div>
          );
        })}
        <div
          ref={timelineDotRef}
          className="pointer-events-none absolute top-[12px] left-0 -ml-[4.5px] -mt-[4.5px] h-[9px] w-[9px] rounded-full bg-[#b5676d]"
        />
      </div>

      {/* Footer */}
      <footer className="fixed inset-x-4 bottom-[18px] z-[25] flex items-center justify-between text-[#4a5f82] md:inset-x-9 md:bottom-[22px]">
        <span className="vh-lbl">© SINCHAN SUVARNA. ALL RIGHTS RESERVED.</span>
        <div className="flex items-center gap-1.5">
          <a
            href="https://github.com/Chan-nie"
            target="_blank"
            rel="noreferrer"
            className="vh-lbl"
            data-vh-cursor="btn"
          >
            GH
          </a>
          <span className="vh-lbl">/</span>
          <a href="#top" className="vh-lbl" data-vh-cursor="btn">
            IN
          </a>
        </div>
      </footer>

      {/* Custom Cursor — OPEN only */}
      <div
        ref={cursorRef}
        aria-hidden="true"
        className="vh-cursor pointer-events-none fixed left-0 top-0 z-[100] -ml-[29px] -mt-[29px] hidden h-[58px] w-[58px] items-center justify-center [@media(pointer:fine)]:flex"
      >
        <div className="vh-cursor__ring" />
        <div className="vh-cursor__dot" />
        <div className="vh-cursor__label">OPEN</div>
      </div>

      {/* Detail Sheet */}
      {detailVisible && detailFilm && (
        <div
          ref={detailRef}
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[60] overflow-y-auto bg-[#faf6f5]"
        >
          <button
            type="button"
            onClick={closeDetail}
            data-vh-cursor="btn"
            className="vh-box vh-lbl fixed left-4 top-[18px] z-[65] text-[#171821] md:left-9 md:top-[28px]"
          >
            CLOSE
          </button>
          <div className="vh-lbl fixed right-9 top-[28px] z-[65] hidden text-[#4a5f82] md:block">
            SINCHAN SUVARNA —— PROJECT ARCHIVE
          </div>

          <div className="grid min-h-full grid-cols-1 items-center gap-6 px-5 pb-10 pt-[68px] md:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] md:gap-[4vw] md:px-[6vw] md:pb-[56px] md:pl-[7vw] md:pt-[110px]">
            <div className="flex max-w-[560px] flex-col gap-4">
              <div className="overflow-hidden">
                <span className="vh-line-inner vh-lbl block text-[9.5px] tracking-[0.22em] text-[#b5676d]">
                  {detailFilm.subtitle}
                </span>
              </div>

              <div className="overflow-hidden">
                <h1 className="vh-line-inner text-[42px] font-semibold leading-[0.98] tracking-[-0.03em] text-[#4a5f82] md:text-[clamp(44px,5.2vw,80px)]">
                  {detailFilm.title}
                </h1>
              </div>

              <div className="overflow-hidden">
                <div className="vh-line-inner text-[11px] font-medium uppercase tracking-[0.12em] text-[#5c5f70]">
                  {detailFilm.yearLabel} / {detailFilm.genre}
                </div>
              </div>

              <div className="overflow-hidden">
                <div
                  className="vh-line-inner max-w-[46ch] text-[17px] leading-[1.5] text-[#171821]"
                  style={{ fontFamily: '"Newsreader", Georgia, serif' }}
                >
                  <strong className="mt-0 block font-sans text-[11px] uppercase tracking-[0.12em] text-[#4a5f82]">
                    Problem
                  </strong>
                  <p className="mb-3 mt-1">{detailFilm.problem}</p>

                  <strong className="mt-3 block font-sans text-[11px] uppercase tracking-[0.12em] text-[#4a5f82]">
                    What I Did
                  </strong>
                  <p className="mb-3 mt-1">{detailFilm.whatIDid}</p>

                  <strong className="mt-3 block font-sans text-[11px] uppercase tracking-[0.12em] text-[#4a5f82]">
                    Outcome
                  </strong>
                  <p className="mt-1">{detailFilm.outcome}</p>
                </div>
              </div>

              <div className="overflow-hidden">
                <div
                  className="vh-line-inner text-[14px] italic text-[#5c5f70]"
                  style={{ fontFamily: '"Newsreader", Georgia, serif' }}
                >
                  Built and documented by Sinchan Suvarna.
                </div>
              </div>

              <div className="overflow-hidden">
                <div className="vh-line-inner">
                  <a
                    href={detailFilm.url}
                    target="_blank"
                    rel="noreferrer"
                    data-vh-cursor="btn"
                    className="vh-lbl inline-flex h-[44px] items-center justify-center border border-[#4a5f82] px-6 text-[#4a5f82] transition-colors duration-200 hover:bg-[#4a5f82] hover:text-[#faf6f5]"
                  >
                    {detailFilm.cta}
                  </a>
                </div>
              </div>
            </div>

            <div className="order-first flex h-[46svh] items-center justify-center md:order-none md:h-full">
              <svg
                viewBox="0 0 474 900"
                className="h-[46svh] w-auto max-w-full md:h-[min(100%,78vh)]"
                aria-hidden="true"
              >
                <defs>
                  <filter id="vhInkBleed">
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
                  <mask id="vhPosterInkMask">
                    <rect width="474" height="900" fill="#000000" />
                    <g filter="url(#vhInkBleed)">
                      {INK_SPECS.map(([cx, cy], idx) => (
                        <circle
                          key={idx}
                          ref={(el) => {
                            circleRefs.current[idx] = el;
                          }}
                          cx={cx}
                          cy={cy}
                          r="0"
                          fill="#ffffff"
                        />
                      ))}
                    </g>
                  </mask>
                </defs>
                <image
                  href={detailFilm.coverSrc}
                  x="0"
                  y="0"
                  width="474"
                  height="900"
                  preserveAspectRatio="xMidYMid meet"
                  mask="url(#vhPosterInkMask)"
                />
              </svg>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}